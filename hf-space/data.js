const evidence = {
  "comparison": {
    "status": "partially reproduced",
    "comparisons": [
      {
        "name": "accuracy",
        "paper_value": 87.2,
        "reproduced_value": 84.9,
        "gap": -2.3,
        "status": "partially reproduced",
        "reason": "partially reproduced; gap=-2.3, tolerance=0.5, metric direction: higher is better.",
        "evidence": ""
      },
      {
        "name": "loss",
        "paper_value": 0.31,
        "reproduced_value": 0.35,
        "gap": -0.04,
        "status": "reproduced",
        "reason": "reproduced; gap=-0.04, tolerance=0.5, metric direction: lower is better.",
        "evidence": ""
      },
      {
        "name": "f1",
        "paper_value": 0.84,
        "reproduced_value": 0.82,
        "gap": -0.02,
        "status": "reproduced",
        "reason": "reproduced; gap=-0.02, tolerance=0.5, metric direction: higher is better.",
        "evidence": ""
      }
    ],
    "notes": []
  },
  "paper": {
    "task": "classification",
    "datasets": [
      "toy-cifar"
    ],
    "metrics": [
      {
        "name": "accuracy",
        "value": 87.2,
        "dataset": "toy-cifar",
        "evidence": "## Experimental Results | Method | Dataset | Accuracy | Loss | F1 | | --- | --- | ---: | ---: | ---: | | Baseline CNN | toy-cifar | 87.2 | 0.31 | 0.84 | The reported accuracy of the baseline model is 87.2 on toy-cifar.",
        "page": 1,
        "confidence": "medium"
      },
      {
        "name": "loss",
        "value": 0.31,
        "dataset": "toy-cifar",
        "evidence": "The reported loss is 0.31, and the reported F1 score is 0.84.",
        "page": 1,
        "confidence": "medium"
      },
      {
        "name": "f1",
        "value": 0.84,
        "dataset": "toy-cifar",
        "evidence": "The reported loss is 0.31, and the reported F1 score is 0.84.",
        "page": 1,
        "confidence": "medium"
      }
    ],
    "evidence_pages": [
      1
    ],
    "status": "ok",
    "notes": [
      "requires manual check: extracted metrics should be verified against the original PDF tables."
    ]
  },
  "verification": {
    "passed": true,
    "checks": [
      {
        "claim": "Paper reports accuracy=87.2.",
        "source_type": "paper",
        "evidence": "Page 1: ## Experimental Results | Method | Dataset | Accuracy | Loss | F1 | | --- | --- | ---: | ---: | ---: | | Baseline CNN | toy-cifar | 87.2 | 0.31 | 0.84 | The reported accuracy of...",
        "confidence": "medium",
        "needs_manual_check": true
      },
      {
        "claim": "Paper reports loss=0.31.",
        "source_type": "paper",
        "evidence": "Page 1: The reported loss is 0.31, and the reported F1 score is 0.84.",
        "confidence": "medium",
        "needs_manual_check": true
      },
      {
        "claim": "Paper reports f1=0.84.",
        "source_type": "paper",
        "evidence": "Page 1: The reported loss is 0.31, and the reported F1 score is 0.84.",
        "confidence": "medium",
        "needs_manual_check": true
      },
      {
        "claim": "Command has config or dependency file: pip install -r requirements.txt",
        "source_type": "code",
        "evidence": "`requirements.txt` exists in workspace.",
        "confidence": "high",
        "needs_manual_check": false
      },
      {
        "claim": "Command has entry file: python train.py --help",
        "source_type": "code",
        "evidence": "`train.py` exists in workspace.",
        "confidence": "high",
        "needs_manual_check": false
      },
      {
        "claim": "Command has entry file: python train.py --config configs/default.yaml",
        "source_type": "code",
        "evidence": "`train.py` exists in workspace.",
        "confidence": "high",
        "needs_manual_check": true
      },
      {
        "claim": "Command has config or dependency file: python train.py --config configs/default.yaml",
        "source_type": "code",
        "evidence": "`configs/default.yaml` exists in workspace.",
        "confidence": "high",
        "needs_manual_check": false
      },
      {
        "claim": "Command has entry file: python evaluate.py --help",
        "source_type": "code",
        "evidence": "`evaluate.py` exists in workspace.",
        "confidence": "high",
        "needs_manual_check": false
      },
      {
        "claim": "Command has entry file: python evaluate.py --dry-run --config configs/default.yaml",
        "source_type": "code",
        "evidence": "`evaluate.py` exists in workspace.",
        "confidence": "high",
        "needs_manual_check": false
      },
      {
        "claim": "Command has config or dependency file: python evaluate.py --dry-run --config configs/default.yaml",
        "source_type": "code",
        "evidence": "`configs/default.yaml` exists in workspace.",
        "confidence": "high",
        "needs_manual_check": false
      },
      {
        "claim": "Command has entry file: python evaluate.py --config configs/default.yaml",
        "source_type": "code",
        "evidence": "`evaluate.py` exists in workspace.",
        "confidence": "high",
        "needs_manual_check": true
      },
      {
        "claim": "Command has config or dependency file: python evaluate.py --config configs/default.yaml",
        "source_type": "code",
        "evidence": "`configs/default.yaml` exists in workspace.",
        "confidence": "high",
        "needs_manual_check": false
      },
      {
        "claim": "Command produced a run log: python evaluate.py --dry-run --config configs/default.yaml",
        "source_type": "log",
        "evidence": "returncode=0; output=recorded run artifact (local path omitted)",
        "confidence": "medium",
        "needs_manual_check": false
      },
      {
        "claim": "Metrics were parsed from logs.",
        "source_type": "log",
        "evidence": "accuracy=84.9, loss=0.35, f1=0.82",
        "confidence": "medium",
        "needs_manual_check": true
      },
      {
        "claim": "Metric comparison has data sources.",
        "source_type": "inference",
        "evidence": "3 comparison row(s); status=partially reproduced.",
        "confidence": "medium",
        "needs_manual_check": true
      }
    ]
  },
  "run": {
    "command": "python evaluate.py --dry-run --config configs/default.yaml",
    "executed": true,
    "returncode": 0,
    "stdout": "mode: dry-run\nconfig: configs/default.yaml\ndataset: toy-cifar\naccuracy: 84.9\nloss: 0.35\nf1: 0.82\n"
  }
};
