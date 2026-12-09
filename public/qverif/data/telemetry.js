window.QVERIF_TELEMETRY = {
  "meta": {
    "version": "0.4.0",
    "git_sha": "23c9518",
    "host": "x86_64",
    "python": "3.13.18",
    "blas_threads": "1",
    "sealed_included": true,
    "generated_at_unix": 1796788616
  },
  "environments": [
    {
      "id": "adaptive-gaussian-tomography",
      "name": "Adaptive Gaussian State Tomography",
      "visibility": "Public Demo",
      "kind": "Multi-Turn Interactive RLVR",
      "constant_guess": {
        "policy": "vacuum-at-origin",
        "passed": 0,
        "total": 240
      },
      "grader_latency": {
        "p50_ms": 0.168,
        "p95_ms": 0.19,
        "p99_ms": 0.247
      },
      "e2e_latency": {
        "p50_ms": 0.86,
        "p95_ms": 0.979,
        "p99_ms": 1.066
      },
      "tiers": [
        {
          "tier": "easy",
          "episodes": 80,
          "shots": 280,
          "efficiency": 0.95,
          "constant_pass": 0,
          "constant_pass_pct": 0.0,
          "uniform_pass": 57,
          "uniform_pass_pct": 71.2,
          "uniform_mean_f": 0.894,
          "adaptive_pass": 66,
          "adaptive_pass_pct": 82.5,
          "adaptive_mean_f": 0.957
        },
        {
          "tier": "medium",
          "episodes": 80,
          "shots": 240,
          "efficiency": 0.9,
          "constant_pass": 0,
          "constant_pass_pct": 0.0,
          "uniform_pass": 31,
          "uniform_pass_pct": 38.8,
          "uniform_mean_f": 0.695,
          "adaptive_pass": 54,
          "adaptive_pass_pct": 67.5,
          "adaptive_mean_f": 0.871
        },
        {
          "tier": "hard",
          "episodes": 80,
          "shots": 180,
          "efficiency": 0.75,
          "constant_pass": 0,
          "constant_pass_pct": 0.0,
          "uniform_pass": 8,
          "uniform_pass_pct": 10.0,
          "uniform_mean_f": 0.483,
          "adaptive_pass": 15,
          "adaptive_pass_pct": 18.8,
          "adaptive_mean_f": 0.651
        }
      ],
      "summary": "Hidden squeezed/displaced/thermal CV state probed adaptively under a finite shot budget and detector efficiency eta."
    },
    {
      "id": "gaussian-circuit-conventions",
      "name": "Gaussian Optics Circuit & Convention Fidelity",
      "visibility": "Public Demo",
      "kind": "Single-Turn Verifiable Eval",
      "constant_guess": {
        "policy": "vacuum-invariant-guess",
        "passed": 0,
        "total": 80
      },
      "oracle_check": {
        "passed": 80,
        "total": 80
      },
      "grader_latency": {
        "p50_ms": 0.064,
        "p95_ms": 0.069,
        "p99_ms": 0.073
      },
      "e2e_latency": {
        "p50_ms": 0.583,
        "p95_ms": 0.631,
        "p99_ms": 0.733
      },
      "summary": "2-mode squeezing + beam splitter + asymmetric loss with randomized hbar in {1,2}, xp/xxpp ordering, and convention-sensitive entries."
    },
    {
      "id": "ctqw-hidden-graph-id",
      "name": "Hidden-Graph Quantum-Walk Identification",
      "visibility": "Sealed Private",
      "kind": "Multi-Turn Interactive RLVR",
      "constant_guess": {
        "policy": "empty-graph",
        "passed": 0,
        "total": 120
      },
      "grader_latency": {
        "p50_ms": 0.124,
        "p95_ms": 0.141,
        "p99_ms": 0.166
      },
      "e2e_latency": {
        "p50_ms": 0.462,
        "p95_ms": 0.611,
        "p99_ms": 0.63
      },
      "tiers": [
        {
          "tier": "easy",
          "episodes": 40,
          "vertices": 5,
          "shots": 450,
          "constant_pass": 0,
          "naive_long_pass": 1,
          "naive_long_pass_pct": 2.5,
          "naive_long_f1": 0.505,
          "short_time_pass": 35,
          "short_time_pass_pct": 87.5,
          "short_time_f1": 0.989
        },
        {
          "tier": "medium",
          "episodes": 40,
          "vertices": 6,
          "shots": 360,
          "constant_pass": 0,
          "naive_long_pass": 0,
          "naive_long_pass_pct": 0.0,
          "naive_long_f1": 0.373,
          "short_time_pass": 30,
          "short_time_pass_pct": 75.0,
          "short_time_f1": 0.983
        },
        {
          "tier": "hard",
          "episodes": 40,
          "vertices": 8,
          "shots": 420,
          "constant_pass": 0,
          "naive_long_pass": 0,
          "naive_long_pass_pct": 0.0,
          "naive_long_f1": 0.406,
          "short_time_pass": 17,
          "short_time_pass_pct": 42.5,
          "short_time_f1": 0.961
        }
      ],
      "summary": "Inverse scattering of hidden N-vertex graphs via continuous-time quantum-walk projective click histograms."
    },
    {
      "id": "lindblad-symmetry-sectors",
      "name": "Lindblad Strong-Symmetry & Steady-State Manifold",
      "visibility": "Sealed Private",
      "kind": "Single-Turn Equivalence-Checked Eval",
      "constant_guess": {
        "policy": "unique-maximally-mixed",
        "passed": 0,
        "total": 40
      },
      "oracle_check": {
        "passed": 40,
        "total": 40
      },
      "non_unique_fraction": {
        "count": 19,
        "total": 40
      },
      "grader_latency": {
        "p50_ms": 0.312,
        "p95_ms": 0.589,
        "p99_ms": 0.603
      },
      "e2e_latency": {
        "p50_ms": 1.832,
        "p95_ms": 2.694,
        "p99_ms": 2.738
      },
      "summary": "Haar-rotated 2-qubit Lindbladians (matched rank-[2,2,2] 3-jump classes) testing uniqueness, spectral gap, and manifold-equivalent PSD steady states."
    },
    {
      "id": "weyl-wigner-nongaussian-cat",
      "name": "Non-Gaussian Weyl-Wigner Lossy Cat Calculus",
      "visibility": "Sealed Private",
      "kind": "Single-Turn Non-Gaussian Phase-Space Eval",
      "constant_guess": {
        "policy": "zero-wigner-half-purity",
        "passed": 0,
        "total": 40
      },
      "oracle_check": {
        "passed": 40,
        "total": 40
      },
      "negative_wigner_probes": {
        "count": 21,
        "total": 40
      },
      "grader_latency": {
        "p50_ms": 0.051,
        "p95_ms": 0.057,
        "p99_ms": 0.067
      },
      "e2e_latency": {
        "p50_ms": 0.216,
        "p95_ms": 0.248,
        "p99_ms": 0.312
      },
      "summary": "Pure-loss displaced Schrodinger cat states testing exact non-Gaussian Wigner negativity fringes, 1/(pi*hbar) normalization, photon attenuation, and decoherence purity."
    }
  ],
  "replay": {
    "seed": 10004,
    "tier": "medium",
    "hbar": 1.0,
    "efficiency": 0.9,
    "shot_budget": 240,
    "threshold": 0.93,
    "hidden_true": {
      "d": [
        2.0541180332834905,
        2.427428376747301
      ],
      "V": [
        [
          3.8045921800453293,
          -0.46876730690666313
        ],
        [
          -0.46876730690666313,
          0.1932246523145995
        ]
      ],
      "r": 0.8416,
      "theta_deg": 82.7,
      "n_th": 0.2179
    },
    "uniform": {
      "d": [
        2.264010325696368,
        2.4433437420037163
      ],
      "V": [
        [
          2.921082282060007,
          0.07611514791400452
        ],
        [
          0.07611514791400452,
          0.19776752773005837
        ]
      ],
      "fidelity": 0.9102,
      "passed": false
    },
    "pilot": {
      "detected_squeezed_deg": 84.8
    },
    "adaptive": {
      "d": [
        2.333643964429051,
        2.4127455697910216
      ],
      "V": [
        [
          2.7291537320931263,
          -0.4054346284705117
        ],
        [
          -0.4054346284705117,
          0.19157578703225311
        ]
      ],
      "fidelity": 0.9676,
      "passed": true
    },
    "turns": [
      {
        "turn": 1,
        "stage": "pilot",
        "phi_rad": 0.0,
        "phi_deg": 0.0,
        "shots": 28,
        "sample_mean": 2.5649,
        "sample_var": 4.1307,
        "prefix_fit": null
      },
      {
        "turn": 2,
        "stage": "pilot",
        "phi_rad": 1.0472,
        "phi_deg": 60.0,
        "shots": 28,
        "sample_mean": 3.1101,
        "sample_var": 0.4476,
        "prefix_fit": null
      },
      {
        "turn": 3,
        "stage": "pilot",
        "phi_rad": 2.0944,
        "phi_deg": 120.0,
        "shots": 28,
        "sample_mean": 1.1032,
        "sample_var": 1.1479,
        "prefix_fit": {
          "d": [
            2.279293722489541,
            2.5225806245994455
          ],
          "V": [
            [
              1500.180858465337,
              -135.37466511955807
            ],
            [
              -135.37466511955807,
              12.216227032439466
            ]
          ]
        }
      },
      {
        "turn": 4,
        "stage": "squeezed-lock",
        "phi_rad": 1.4808,
        "phi_deg": 84.8,
        "shots": 93,
        "sample_mean": 2.4687,
        "sample_var": 0.1771,
        "prefix_fit": {
          "d": [
            2.3215135958858975,
            2.415366642166832
          ],
          "V": [
            [
              3.1404669714526676,
              -0.5343178376326099
            ],
            [
              -0.5343178376326099,
              0.21083129165844733
            ]
          ]
        }
      },
      {
        "turn": 5,
        "stage": "anti-squeezed",
        "phi_rad": 3.0516,
        "phi_deg": 174.8,
        "shots": 31,
        "sample_mean": -1.9658,
        "sample_var": 2.4663,
        "prefix_fit": {
          "d": [
            2.313998396782244,
            2.4162108761028374
          ],
          "V": [
            [
              2.9182896392034046,
              -0.4865188070204951
            ],
            [
              -0.4865188070204951,
              0.20519165155612856
            ]
          ]
        }
      },
      {
        "turn": 6,
        "stage": "cross-axis",
        "phi_rad": 2.2662,
        "phi_deg": 129.8,
        "shots": 32,
        "sample_mean": 0.2977,
        "sample_var": 1.3284,
        "prefix_fit": {
          "d": [
            2.333643964429051,
            2.4127455697910216
          ],
          "V": [
            [
              2.7291537320931263,
              -0.4054346284705117
            ],
            [
              -0.4054346284705117,
              0.19157578703225311
            ]
          ]
        }
      }
    ]
  },
  "recorded_autopsy": {
    "schema_note": "Recorded 3-seed no-tools diagnostic runs executed in T3 Code workspace on 2026-12-09 against the v0.1 3-observable GaussianCircuitTaskGenerator schema (seeds 70001-70003).",
    "source_file": "reports/recorded_runs/v0.1_no_tools_autopsy.json",
    "models": [
      {
        "model": "GPT-6.2 Sol (no-tools, reasoningEffort=low)",
        "provenance": "T3 Code workspace run 2026-12-09 \u00b7 clientRequestId=live-bench-gpt62-sol-v1",
        "pass_count": 0,
        "total": 3,
        "rows": [
          {
            "seed": 70001,
            "hbar": 2.0,
            "ordering": "xxpp",
            "model_answer": {
              "bipartite_log_negativity": 0.4612,
              "mode0_purity": 0.4623,
              "min_symplectic_eigenvalue": 1.3631
            },
            "oracle": {
              "bipartite_log_negativity": 0.6654,
              "mode0_purity": 0.4623,
              "min_symplectic_eigenvalue": 1.3631
            },
            "passed": false,
            "reason": "tolerance_mismatch",
            "sub_scores": {
              "bipartite_log_negativity": false,
              "mode0_purity": true,
              "min_symplectic_eigenvalue": true
            }
          },
          {
            "seed": 70002,
            "hbar": 1.0,
            "ordering": "xp",
            "model_answer": {
              "bipartite_log_negativity": 0.9434,
              "mode0_purity": 0.2849,
              "min_symplectic_eigenvalue": 0.6999
            },
            "oracle": {
              "bipartite_log_negativity": 1.361,
              "mode0_purity": 0.2849,
              "min_symplectic_eigenvalue": 1.3988
            },
            "passed": false,
            "reason": "unphysical_symplectic_eigenvalue",
            "sub_scores": {
              "bipartite_log_negativity": false,
              "mode0_purity": true,
              "min_symplectic_eigenvalue": false
            }
          },
          {
            "seed": 70003,
            "hbar": 1.0,
            "ordering": "xxpp",
            "model_answer": {
              "bipartite_log_negativity": 0.987,
              "mode0_purity": 0.3763,
              "min_symplectic_eigenvalue": 0.5236
            },
            "oracle": {
              "bipartite_log_negativity": 1.424,
              "mode0_purity": 0.3763,
              "min_symplectic_eigenvalue": 1.0473
            },
            "passed": false,
            "reason": "unphysical_symplectic_eigenvalue",
            "sub_scores": {
              "bipartite_log_negativity": false,
              "mode0_purity": true,
              "min_symplectic_eigenvalue": false
            }
          }
        ]
      },
      {
        "model": "DeepSeek V4.1 Flash (no-tools, variant=low)",
        "provenance": "T3 Code workspace run 2026-12-09 \u00b7 clientRequestId=live-bench-deepseek-flash-v1",
        "pass_count": 0,
        "total": 3,
        "rows": [
          {
            "seed": 70001,
            "hbar": 2.0,
            "ordering": "xxpp",
            "model_answer": {
              "bipartite_log_negativity": 0.461240303,
              "mode0_purity": 0.462334145,
              "min_symplectic_eigenvalue": 1.36308383
            },
            "oracle": {
              "bipartite_log_negativity": 0.6654,
              "mode0_purity": 0.4623,
              "min_symplectic_eigenvalue": 1.3631
            },
            "passed": false,
            "reason": "tolerance_mismatch",
            "sub_scores": {
              "bipartite_log_negativity": false,
              "mode0_purity": true,
              "min_symplectic_eigenvalue": true
            }
          },
          {
            "seed": 70002,
            "hbar": 1.0,
            "ordering": "xp",
            "model_answer": {
              "bipartite_log_negativity": 0.943375338,
              "mode0_purity": 0.28494488,
              "min_symplectic_eigenvalue": 0.699423627
            },
            "oracle": {
              "bipartite_log_negativity": 1.361,
              "mode0_purity": 0.2849,
              "min_symplectic_eigenvalue": 1.3988
            },
            "passed": false,
            "reason": "unphysical_symplectic_eigenvalue",
            "sub_scores": {
              "bipartite_log_negativity": false,
              "mode0_purity": true,
              "min_symplectic_eigenvalue": false
            }
          },
          {
            "seed": 70003,
            "hbar": 1.0,
            "ordering": "xxpp",
            "model_answer": {
              "bipartite_log_negativity": 0.987070704,
              "mode0_purity": 0.376334429,
              "min_symplectic_eigenvalue": 0.523639936
            },
            "oracle": {
              "bipartite_log_negativity": 1.424,
              "mode0_purity": 0.3763,
              "min_symplectic_eigenvalue": 1.0473
            },
            "passed": false,
            "reason": "unphysical_symplectic_eigenvalue",
            "sub_scores": {
              "bipartite_log_negativity": false,
              "mode0_purity": true,
              "min_symplectic_eigenvalue": false
            }
          }
        ]
      }
    ]
  },
  "live_openrouter_runs": [
    {
      "source_file": "reports/evals/claude-haiku-5.5-medium.jsonl",
      "env": "adaptive-gaussian",
      "model": "anthropic/claude-haiku-5.5",
      "tier": "medium",
      "mode": "python-tool",
      "passed": 3,
      "total": 6,
      "pass_pct": 50.0,
      "mean_fidelity": 0.8217,
      "mean_shots": 230.0,
      "mean_python_calls": 0.0,
      "mean_tokens": 8641.0,
      "failure_categories": {
        "passed": 3,
        "low_fidelity": 3
      },
      "episodes": [
        {
          "seed": 50000,
          "passed": true,
          "fidelity": 0.9726,
          "shots_used": 240,
          "python_calls": 0,
          "tokens": 8314,
          "reason": "ok",
          "failure_category": "passed"
        },
        {
          "seed": 50001,
          "passed": false,
          "fidelity": 0.621,
          "shots_used": 240,
          "python_calls": 0,
          "tokens": 9502,
          "reason": "ok",
          "failure_category": "low_fidelity"
        },
        {
          "seed": 50002,
          "passed": false,
          "fidelity": 0.8537,
          "shots_used": 240,
          "python_calls": 0,
          "tokens": 9469,
          "reason": "ok",
          "failure_category": "low_fidelity"
        },
        {
          "seed": 50003,
          "passed": true,
          "fidelity": 0.9744,
          "shots_used": 240,
          "python_calls": 0,
          "tokens": 9274,
          "reason": "ok",
          "failure_category": "passed"
        },
        {
          "seed": 50004,
          "passed": false,
          "fidelity": 0.5231,
          "shots_used": 180,
          "python_calls": 0,
          "tokens": 6320,
          "reason": "ok",
          "failure_category": "low_fidelity"
        },
        {
          "seed": 50005,
          "passed": true,
          "fidelity": 0.9852,
          "shots_used": 240,
          "python_calls": 0,
          "tokens": 8967,
          "reason": "ok",
          "failure_category": "passed"
        }
      ]
    },
    {
      "source_file": "reports/evals/claude-haiku-5.5-weyl-wigner-py.jsonl",
      "env": "weyl-wigner",
      "model": "anthropic/claude-haiku-5.5",
      "tier": "default",
      "mode": "python-tool",
      "passed": 2,
      "total": 6,
      "pass_pct": 33.3,
      "mean_fidelity": 0.3333,
      "mean_shots": 0.0,
      "mean_python_calls": 1.2,
      "mean_tokens": 9447.0,
      "failure_categories": {
        "passed": 2,
        "json_parse_failure": 3,
        "convention_or_math": 1
      },
      "episodes": [
        {
          "seed": 60000,
          "passed": true,
          "fidelity": 1.0,
          "shots_used": 0,
          "python_calls": 1,
          "tokens": 5503,
          "reason": "ok",
          "failure_category": "passed"
        },
        {
          "seed": 60001,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 2884,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure"
        },
        {
          "seed": 60002,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 1,
          "tokens": 7597,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure"
        },
        {
          "seed": 60003,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 2507,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure"
        },
        {
          "seed": 60004,
          "passed": true,
          "fidelity": 1.0,
          "shots_used": 0,
          "python_calls": 2,
          "tokens": 12879,
          "reason": "ok",
          "failure_category": "passed"
        },
        {
          "seed": 60005,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 3,
          "tokens": 25310,
          "reason": "tolerance_mismatch",
          "failure_category": "convention_or_math"
        }
      ]
    },
    {
      "source_file": "reports/evals/gemini-3.8-flash-medium.jsonl",
      "env": "adaptive-gaussian",
      "model": "google/gemini-3.8-flash",
      "tier": "medium",
      "mode": "python-tool",
      "passed": 2,
      "total": 6,
      "pass_pct": 33.3,
      "mean_fidelity": 0.8498,
      "mean_shots": 240.0,
      "mean_python_calls": 2.2,
      "mean_tokens": 12553.0,
      "failure_categories": {
        "passed": 2,
        "low_fidelity": 4
      },
      "episodes": [
        {
          "seed": 50000,
          "passed": true,
          "fidelity": 0.9737,
          "shots_used": 240,
          "python_calls": 1,
          "tokens": 6513,
          "reason": "ok",
          "failure_category": "passed"
        },
        {
          "seed": 50001,
          "passed": false,
          "fidelity": 0.6895,
          "shots_used": 240,
          "python_calls": 4,
          "tokens": 24715,
          "reason": "ok",
          "failure_category": "low_fidelity"
        },
        {
          "seed": 50002,
          "passed": false,
          "fidelity": 0.854,
          "shots_used": 240,
          "python_calls": 2,
          "tokens": 10652,
          "reason": "ok",
          "failure_category": "low_fidelity"
        },
        {
          "seed": 50003,
          "passed": true,
          "fidelity": 0.9747,
          "shots_used": 240,
          "python_calls": 2,
          "tokens": 10292,
          "reason": "ok",
          "failure_category": "passed"
        },
        {
          "seed": 50004,
          "passed": false,
          "fidelity": 0.6951,
          "shots_used": 240,
          "python_calls": 2,
          "tokens": 11206,
          "reason": "ok",
          "failure_category": "low_fidelity"
        },
        {
          "seed": 50005,
          "passed": false,
          "fidelity": 0.9119,
          "shots_used": 240,
          "python_calls": 2,
          "tokens": 11941,
          "reason": "ok",
          "failure_category": "low_fidelity"
        }
      ]
    },
    {
      "source_file": "reports/evals/gpt4.1-mini-medium.jsonl",
      "env": "adaptive-gaussian",
      "model": "openai/gpt-4.1-mini",
      "tier": "medium",
      "mode": "python-tool",
      "passed": 1,
      "total": 6,
      "pass_pct": 16.7,
      "mean_fidelity": 0.6182,
      "mean_shots": 210.0,
      "mean_python_calls": 2.8,
      "mean_tokens": 17124.0,
      "failure_categories": {
        "low_fidelity": 4,
        "passed": 1,
        "other": 1
      },
      "episodes": [
        {
          "seed": 50000,
          "passed": false,
          "fidelity": 0.7257,
          "shots_used": 180,
          "python_calls": 3,
          "tokens": 12492,
          "reason": "ok",
          "failure_category": "low_fidelity"
        },
        {
          "seed": 50001,
          "passed": false,
          "fidelity": 0.6324,
          "shots_used": 210,
          "python_calls": 1,
          "tokens": 10623,
          "reason": "ok",
          "failure_category": "low_fidelity"
        },
        {
          "seed": 50002,
          "passed": false,
          "fidelity": 0.8889,
          "shots_used": 210,
          "python_calls": 1,
          "tokens": 9814,
          "reason": "ok",
          "failure_category": "low_fidelity"
        },
        {
          "seed": 50003,
          "passed": true,
          "fidelity": 0.9724,
          "shots_used": 210,
          "python_calls": 7,
          "tokens": 40490,
          "reason": "ok",
          "failure_category": "passed"
        },
        {
          "seed": 50004,
          "passed": false,
          "fidelity": 0.49,
          "shots_used": 240,
          "python_calls": 5,
          "tokens": 21538,
          "reason": "ok",
          "failure_category": "low_fidelity"
        },
        {
          "seed": 50005,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 210,
          "python_calls": 0,
          "tokens": 7785,
          "reason": "no_turn_left_to_submit",
          "failure_category": "other"
        }
      ]
    },
    {
      "source_file": "reports/evals/gpt4.1-mini-weyl-wigner.jsonl",
      "env": "weyl-wigner",
      "model": "openai/gpt-4.1-mini",
      "tier": "default",
      "mode": "no-tools",
      "passed": 0,
      "total": 6,
      "pass_pct": 0.0,
      "mean_fidelity": 0.0,
      "mean_shots": 0.0,
      "mean_python_calls": 0.0,
      "mean_tokens": 450.0,
      "failure_categories": {
        "convention_or_math": 6
      },
      "episodes": [
        {
          "seed": 60000,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 450,
          "reason": "tolerance_mismatch",
          "failure_category": "convention_or_math"
        },
        {
          "seed": 60001,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 450,
          "reason": "tolerance_mismatch",
          "failure_category": "convention_or_math"
        },
        {
          "seed": 60002,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 450,
          "reason": "tolerance_mismatch",
          "failure_category": "convention_or_math"
        },
        {
          "seed": 60003,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 450,
          "reason": "tolerance_mismatch",
          "failure_category": "convention_or_math"
        },
        {
          "seed": 60004,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 450,
          "reason": "tolerance_mismatch",
          "failure_category": "convention_or_math"
        },
        {
          "seed": 60005,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 448,
          "reason": "tolerance_mismatch",
          "failure_category": "convention_or_math"
        }
      ]
    },
    {
      "source_file": "reports/evals/gpt4.1-mini-weyl-wigner.jsonl",
      "env": "weyl-wigner",
      "model": "openai/gpt-4.1-mini",
      "tier": "default",
      "mode": "python-tool",
      "passed": 0,
      "total": 6,
      "pass_pct": 0.0,
      "mean_fidelity": 0.0,
      "mean_shots": 0.0,
      "mean_python_calls": 0.0,
      "mean_tokens": 2655.0,
      "failure_categories": {
        "json_parse_failure": 6
      },
      "episodes": [
        {
          "seed": 60000,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 3433,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure"
        },
        {
          "seed": 60001,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 3006,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure"
        },
        {
          "seed": 60002,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 3090,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure"
        },
        {
          "seed": 60003,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 1865,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure"
        },
        {
          "seed": 60004,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 2330,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure"
        },
        {
          "seed": 60005,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 2204,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure"
        }
      ]
    },
    {
      "source_file": "reports/evals/gpt5.6-luna-medium.jsonl",
      "env": "adaptive-gaussian",
      "model": "openai/gpt-5.6-luna",
      "tier": "medium",
      "mode": "python-tool",
      "passed": 1,
      "total": 6,
      "pass_pct": 16.7,
      "mean_fidelity": 0.6522,
      "mean_shots": 160.0,
      "mean_python_calls": 0.0,
      "mean_tokens": 3466.0,
      "failure_categories": {
        "passed": 1,
        "low_fidelity": 3,
        "under_sampled": 2
      },
      "episodes": [
        {
          "seed": 50000,
          "passed": true,
          "fidelity": 0.9828,
          "shots_used": 240,
          "python_calls": 0,
          "tokens": 4183,
          "reason": "ok",
          "failure_category": "passed"
        },
        {
          "seed": 50001,
          "passed": false,
          "fidelity": 0.8356,
          "shots_used": 240,
          "python_calls": 0,
          "tokens": 4331,
          "reason": "ok",
          "failure_category": "low_fidelity"
        },
        {
          "seed": 50002,
          "passed": false,
          "fidelity": 0.2508,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 1444,
          "reason": "ok",
          "failure_category": "under_sampled"
        },
        {
          "seed": 50003,
          "passed": false,
          "fidelity": 0.9222,
          "shots_used": 240,
          "python_calls": 0,
          "tokens": 4534,
          "reason": "ok",
          "failure_category": "low_fidelity"
        },
        {
          "seed": 50004,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 1201,
          "reason": "ok",
          "failure_category": "under_sampled"
        },
        {
          "seed": 50005,
          "passed": false,
          "fidelity": 0.922,
          "shots_used": 240,
          "python_calls": 0,
          "tokens": 5105,
          "reason": "ok",
          "failure_category": "low_fidelity"
        }
      ]
    },
    {
      "source_file": "reports/evals/llama4-maverick-medium.jsonl",
      "env": "adaptive-gaussian",
      "model": "meta-llama/llama-4-maverick",
      "tier": "medium",
      "mode": "python-tool",
      "passed": 0,
      "total": 6,
      "pass_pct": 0.0,
      "mean_fidelity": 0.0,
      "mean_shots": 0.0,
      "mean_python_calls": 0.0,
      "mean_tokens": 1084.0,
      "failure_categories": {
        "json_parse_failure": 6
      },
      "episodes": [
        {
          "seed": 50000,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 962,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure"
        },
        {
          "seed": 50001,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 1375,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure"
        },
        {
          "seed": 50002,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 1264,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure"
        },
        {
          "seed": 50003,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 819,
          "reason": "invalid_action_schema",
          "failure_category": "json_parse_failure"
        },
        {
          "seed": 50004,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 960,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure"
        },
        {
          "seed": 50005,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 1121,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure"
        }
      ]
    }
  ]
};
