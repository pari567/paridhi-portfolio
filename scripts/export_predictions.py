"""Export real numbers from our team's random forest for the Online Shoppers project.

Team project: https://github.com/UBC-DSCI-310-2025W2/dsci-310-group-09 (DSCI 310, group 9)

Writes:
  public/data/shoppers-chart.json  mean |SHAP| per feature on the test set, and buyer recall
  public/data/shopper-grid.json    predicted purchase probability for a grid of example shoppers

Run it with the team's conda environment (scikit-learn 1.7.2, pandas 2.3.3, shap 0.49.1):
  conda run -n online-shoppers python scripts/export_predictions.py "<path to the team repo>"

Which version of the data: the team report (recall 0.51) was written before the pipeline
started removing 125 duplicate sessions. The default matches the report. Pass --dedupe for the
later pipeline (recall 0.55). Nothing in the team repo is changed.
"""
import argparse
import json
from pathlib import Path

import numpy as np
import pandas as pd
import shap
from joblib import Parallel, delayed
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import recall_score, roc_auc_score
from sklearn.model_selection import train_test_split

OUT = Path(__file__).resolve().parent.parent / "public" / "data"
REPORT_RECALL = 0.51

# Grid points sit inside the range of real sessions (all below about the 99th percentile).
PAGE_VALUES = [0, 2, 5, 10, 15, 20, 30, 45, 60, 80]
EXIT_RATES = [0.005, 0.01, 0.015, 0.025, 0.05, 0.1, 0.15, 0.2]
BOUNCE_RATES = [0, 0.005, 0.01, 0.025, 0.05, 0.1, 0.15, 0.2]
CODES = ["OperatingSystems", "Browser", "Region", "TrafficType"]  # ids, so typical = most common


def shap_chunk(model, rows):
    values = shap.TreeExplainer(model).shap_values(rows)
    return values[1] if isinstance(values, list) else values[:, :, 1]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("repo", type=Path)
    parser.add_argument("--dedupe", action="store_true")
    args = parser.parse_args()

    # Same cleaning as source/02_data_cleaning.py
    raw = pd.read_csv(args.repo / "data" / "raw_online_shoppers.csv")
    if args.dedupe:
        raw = raw.drop_duplicates().reset_index(drop=True)
    raw[["Weekend", "Revenue"]] = raw[["Weekend", "Revenue"]].astype(int)
    data = pd.get_dummies(raw, columns=["Month", "VisitorType"], drop_first=True)

    # Same split and model as source/04_model_output.py
    X, y = data.drop("Revenue", axis=1), data["Revenue"]
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    model = RandomForestClassifier(n_estimators=100, random_state=42, class_weight="balanced")
    model.fit(X_train, y_train)

    predicted = model.predict(X_test)
    recall = recall_score(y_test, predicted)
    print(f"sessions {len(raw)}, buyer recall {recall:.4f}, "
          f"AUC {roc_auc_score(y_test, model.predict_proba(X_test)[:, 1]):.4f}")
    if not args.dedupe and round(recall, 2) != REPORT_RECALL:
        raise SystemExit(f"Recall {recall:.4f} does not match the report ({REPORT_RECALL}). Nothing saved.")

    # Each session's SHAP values are independent, so chunks give the same answer, sooner.
    chunks = np.array_split(np.arange(len(X_test)), 16)
    parts = Parallel(n_jobs=4)(delayed(shap_chunk)(model, X_test.iloc[c]) for c in chunks)
    importance = pd.Series(np.abs(np.vstack(parts)).mean(axis=0), index=X.columns)
    importance = importance.sort_values(ascending=False)
    print(importance.head(12).round(4).to_string())

    chart = {
        "source": "Team random forest, DSCI 310 group 9",
        "measure": "Mean absolute SHAP value on the test set, for the purchase class",
        "sessions": len(raw),
        "testSessions": len(X_test),
        "testBuyers": int(y_test.sum()),
        "buyersCaught": int(((predicted == 1) & (y_test == 1)).sum()),
        "buyerRecall": round(float(recall), 4),
        "features": [{"name": n, "value": round(float(v), 4)} for n, v in importance.head(8).items()],
    }

    # A typical session: medians for amounts, the most common value for ids and month.
    typical = X.median()
    for col in CODES:
        typical[col] = X[col].mode()[0]
    typical["Weekend"] = 0
    typical[[c for c in X.columns if c.startswith(("Month_", "VisitorType_"))]] = 0
    usual_month = raw.loc[raw["Month"] != "Nov", "Month"].mode()[0]

    rows, keys = [], []
    for returning in (0, 1):
        for november in (0, 1):
            for pv in PAGE_VALUES:
                for er in EXIT_RATES:
                    for br in BOUNCE_RATES:
                        row = typical.copy()
                        row["PageValues"], row["ExitRates"], row["BounceRates"] = pv, er, br
                        row["VisitorType_Returning_Visitor"] = returning
                        row["Month_Nov" if november else f"Month_{usual_month}"] = 1
                        rows.append(row)
                        keys.append(br <= er)
    chance = model.predict_proba(pd.DataFrame(rows)[X.columns])[:, 1]
    # Real sessions almost never have a bounce rate above their exit rate, so those are left empty.
    values = [round(float(p), 2) if ok else None for p, ok in zip(chance, keys)]

    grid = {
        "source": chart["source"],
        "order": ["returning", "november", "pageValue", "exitRate", "bounceRate"],
        "returning": [0, 1],
        "november": [0, 1],
        "pageValue": PAGE_VALUES,
        "exitRate": EXIT_RATES,
        "bounceRate": BOUNCE_RATES,
        "otherMonth": usual_month,
        "typical": {c: float(typical[c]) for c in X.columns[:14] if c not in ("PageValues", "ExitRates", "BounceRates")},
        "chance": values,
    }
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "shoppers-chart.json").write_text(json.dumps(chart, indent=2) + "\n")
    (OUT / "shopper-grid.json").write_text(json.dumps(grid) + "\n")
    print("grid points", len(values), "min/max", np.nanmin(chance), np.nanmax(chance), grid["typical"], usual_month)


if __name__ == "__main__":
    main()
