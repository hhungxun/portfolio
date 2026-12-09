window.QVERIF_TELEMETRY = {
  "meta": {
    "version": "0.6.2",
    "git_sha": "88ec159",
    "host": "x86_64",
    "python": "3.13.18",
    "blas_threads": "1",
    "sealed_included": true,
    "generated_at_unix": 1796801762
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
        "p50_ms": 0.145,
        "p95_ms": 0.154,
        "p99_ms": 0.211
      },
      "e2e_latency": {
        "p50_ms": 0.765,
        "p95_ms": 0.783,
        "p99_ms": 0.884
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
        "p50_ms": 0.056,
        "p95_ms": 0.064,
        "p99_ms": 0.065
      },
      "e2e_latency": {
        "p50_ms": 0.498,
        "p95_ms": 0.518,
        "p99_ms": 0.619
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
        "p50_ms": 0.104,
        "p95_ms": 0.118,
        "p99_ms": 0.123
      },
      "e2e_latency": {
        "p50_ms": 0.389,
        "p95_ms": 0.501,
        "p99_ms": 0.517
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
        "p50_ms": 0.234,
        "p95_ms": 0.458,
        "p99_ms": 0.462
      },
      "e2e_latency": {
        "p50_ms": 1.467,
        "p95_ms": 2.146,
        "p99_ms": 2.269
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
        "p50_ms": 0.044,
        "p95_ms": 0.051,
        "p99_ms": 0.056
      },
      "e2e_latency": {
        "p50_ms": 0.186,
        "p95_ms": 0.198,
        "p99_ms": 0.246
      },
      "summary": "Pure-loss displaced Schrodinger cat states testing exact non-Gaussian Wigner negativity fringes, 1/(pi*hbar) normalization, photon attenuation, and decoherence purity."
    },
    {
      "id": "stabilizer-qec-clifford-codes",
      "name": "Clifford-Scrambled Stabilizer QEC Diagnosis",
      "visibility": "Sealed Private",
      "kind": "Single-Turn Exact Algebraic QEC Eval",
      "constant_guess": {
        "policy": "zero-syndrome-identity",
        "passed": 0,
        "total": 40
      },
      "oracle_check": {
        "passed": 40,
        "total": 40
      },
      "logical_error_fraction": {
        "count": 17,
        "total": 40
      },
      "grader_latency": {
        "p50_ms": 0.042,
        "p95_ms": 0.046,
        "p99_ms": 0.056
      },
      "e2e_latency": {
        "p50_ms": 0.492,
        "p95_ms": 1.431,
        "p99_ms": 1.731
      },
      "summary": "Clifford-conjugated [[5,1,3]], [[7,1,3]], and degenerate [[9,1,3]] codes with F2-scrambled generators verifying exact syndrome, minimum-weight recovery equivalence, and logical Pauli effect."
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
      "python_executed_episodes": 0,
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
          "failure_category": "passed",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=60",
              "output": "mean=-0.7834527374239116, var=3.380732340580838"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=60",
              "output": "mean=0.7388189811982345, var=0.4918859823952795"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=60",
              "output": "mean=-0.2443995794499971, var=2.7781607001705373"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=2.356 rad, shots=60",
              "output": "mean=0.9441197295324933, var=1.1782968091800596"
            },
            {
              "step": 4,
              "kind": "submit",
              "summary": "submit -> PASS (F=0.9726)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50001,
          "passed": false,
          "fidelity": 0.621,
          "shots_used": 240,
          "python_calls": 0,
          "tokens": 9502,
          "reason": "ok",
          "failure_category": "low_fidelity",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=60",
              "output": "mean=1.1079239635802893, var=0.2613385707621458"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=60",
              "output": "mean=0.42634055371468754, var=26.94701380837133"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=60",
              "output": "mean=0.7678109435979324, var=9.184689699969178"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=2.356 rad, shots=60",
              "output": "mean=-1.563683573661005, var=11.888307287565338"
            },
            {
              "step": 4,
              "kind": "submit",
              "summary": "submit -> FAIL (F=0.6210)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50002,
          "passed": false,
          "fidelity": 0.8537,
          "shots_used": 240,
          "python_calls": 0,
          "tokens": 9469,
          "reason": "ok",
          "failure_category": "low_fidelity",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=60",
              "output": "mean=2.376993347733861, var=4.805200662352909"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=60",
              "output": "mean=-0.7818429399433116, var=0.7806034961219025"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=60",
              "output": "mean=0.9927835389241898, var=5.026027500654165"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=2.356 rad, shots=60",
              "output": "mean=-1.6832102132415019, var=1.9239036592883576"
            },
            {
              "step": 4,
              "kind": "submit",
              "summary": "submit -> FAIL (F=0.8537)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50003,
          "passed": true,
          "fidelity": 0.9744,
          "shots_used": 240,
          "python_calls": 0,
          "tokens": 9274,
          "reason": "ok",
          "failure_category": "passed",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=60",
              "output": "mean=1.0030969839104804, var=6.558914699298713"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=60",
              "output": "mean=-2.3573571400282933, var=2.4899702446685734"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=60",
              "output": "mean=-0.9539568669627232, var=0.9837317803231382"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=2.356 rad, shots=60",
              "output": "mean=-2.3745665772191336, var=6.7121258317195105"
            },
            {
              "step": 4,
              "kind": "submit",
              "summary": "submit -> PASS (F=0.9744)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50004,
          "passed": false,
          "fidelity": 0.5231,
          "shots_used": 180,
          "python_calls": 0,
          "tokens": 6320,
          "reason": "ok",
          "failure_category": "low_fidelity",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=60",
              "output": "mean=-2.785609674542555, var=1.8741650103995477"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=60",
              "output": "mean=-1.373508393638995, var=6.292720760180303"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=60",
              "output": "mean=-3.3926265809766476, var=0.5659399172524632"
            },
            {
              "step": 3,
              "kind": "submit",
              "summary": "submit -> FAIL (F=0.5231)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50005,
          "passed": true,
          "fidelity": 0.9852,
          "shots_used": 240,
          "python_calls": 0,
          "tokens": 8967,
          "reason": "ok",
          "failure_category": "passed",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=60",
              "output": "mean=-2.298048200198976, var=0.564910501061245"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=60",
              "output": "mean=-0.5831658982493036, var=4.660067460715348"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=60",
              "output": "mean=-1.9717216991335493, var=1.0650836426043955"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=2.356 rad, shots=60",
              "output": "mean=1.8326782214569526, var=4.6400315763227065"
            },
            {
              "step": 4,
              "kind": "submit",
              "summary": "submit -> PASS (F=0.9852)",
              "output": "ok"
            }
          ]
        }
      ]
    },
    {
      "source_file": "reports/evals/claude-haiku-5.5-stabilizer-qec-py.jsonl",
      "env": "stabilizer-qec",
      "model": "anthropic/claude-haiku-5.5",
      "tier": "default",
      "mode": "python-tool",
      "passed": 5,
      "total": 6,
      "pass_pct": 83.3,
      "mean_fidelity": 0.8333,
      "mean_shots": 0.0,
      "mean_python_calls": 0.0,
      "python_executed_episodes": 0,
      "mean_tokens": 2538.0,
      "failure_categories": {
        "passed": 5,
        "other": 1
      },
      "episodes": [
        {
          "seed": 70000,
          "passed": true,
          "fidelity": 1.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 2087,
          "reason": "ok",
          "failure_category": "passed",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> PASS (ok)",
              "detail": "{\"syndrome\": [0, 0, 1, 1, 0, 0], \"is_detectable\": true, \"minimum_weight_recovery\": \"IIIIXII\", \"logical_effect\": \"I\"}"
            }
          ]
        },
        {
          "seed": 70001,
          "passed": true,
          "fidelity": 1.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 2438,
          "reason": "ok",
          "failure_category": "passed",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> PASS (ok)",
              "detail": "{\"syndrome\": [0, 0, 0, 0, 1, 1, 1, 0], \"is_detectable\": true, \"minimum_weight_recovery\": \"IIIIIZIII\", \"logical_effect\": \"I\"}"
            }
          ]
        },
        {
          "seed": 70002,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 4404,
          "reason": "wrong_syndrome",
          "failure_category": "other",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> FAIL (wrong_syndrome)",
              "detail": "{\"syndrome\": [0, 1, 1, 0, 0, 0], \"is_detectable\": true, \"minimum_weight_recovery\": \"IXXIIII\", \"logical_effect\": \"Z\"}"
            }
          ]
        },
        {
          "seed": 70003,
          "passed": true,
          "fidelity": 1.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 2301,
          "reason": "ok",
          "failure_category": "passed",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> PASS (ok)",
              "detail": "{\"syndrome\": [1, 1, 0, 1, 0, 0], \"is_detectable\": true, \"minimum_weight_recovery\": \"ZIIIIII\", \"logical_effect\": \"Y\"}"
            }
          ]
        },
        {
          "seed": 70004,
          "passed": true,
          "fidelity": 1.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 2609,
          "reason": "ok",
          "failure_category": "passed",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> PASS (ok)",
              "detail": "{\"syndrome\": [0, 1, 1, 0], \"is_detectable\": true, \"minimum_weight_recovery\": \"IIIIZ\", \"logical_effect\": \"Y\"}"
            }
          ]
        },
        {
          "seed": 70005,
          "passed": true,
          "fidelity": 1.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 1391,
          "reason": "ok",
          "failure_category": "passed",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> PASS (ok)",
              "detail": "{\"syndrome\": [0, 1, 0, 0], \"is_detectable\": true, \"minimum_weight_recovery\": \"YIIII\", \"logical_effect\": \"I\"}"
            }
          ]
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
      "python_executed_episodes": 4,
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
          "failure_category": "passed",
          "trajectory": [
            {
              "step": 0,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\nfrom scipy.linalg import expm\nfrom scipy.special import gammaln\nhbar=2.0\nN=160\na1=-1.5284+2.2553j; a2=0.8168-0.7767j; th=4.7129; eta=0.9442\nxp,pp=-0.1442,1.8600\ndef coh(al):\n    n=np.arange(N)\n    logc=-abs(al)**2/2+n*np.log(al+0j)-0.5*gamma",
              "output": "0.00757794287858907 0.023532707751448792 4.106283091889061 0.720025239080111 1.0"
            },
            {
              "step": 1,
              "kind": "answer",
              "summary": "answer -> PASS (ok)",
              "detail": "{\"wigner_at_probe\": 0.00757794287858907, \"wigner_at_origin\": 0.023532707751448792, \"mean_photon_number\": 4.106283091889061, \"purity\": 0.720025239080111}"
            }
          ]
        },
        {
          "seed": 60001,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 2884,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "\n<invoke_call_placeholder>\n{'type': 'python', 'code': 'import numpy as np, scipy.linalg as la\\nfrom scipy.special import gammaln\\nN=120\\nhb=2.0\\neta=0.8257\\na1=0.8644+1.5508j; a2=-0.2320-2.2238j; th=3.4971\\nn=np.arange(N"
            }
          ]
        },
        {
          "seed": 60002,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 1,
          "tokens": 7597,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "python",
              "summary": "bwrap Python (err)",
              "detail": "import numpy as np, scipy.linalg as sl\nfrom math import comb\nN=120\nhbar=2.0\na1=-1.2026+0.3349j; a2=1.7030-0.0173j; th=0.17; eta=0.7310\ndef coh(a):\n    v=np.zeros(N,complex); v[0]=1\n    for n in range(1,N): v[n]=v[n-1]*a/np.sqrt(n)\n    return v*np.exp(-abs(a)**",
              "output": "AttributeError: 'int' object has no attribute 'sqrt'\n\nThe above exception was the direct cause of the following exception:\n\nTraceback (most recent call last):\n "
            },
            {
              "step": 1,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "The previous run failed because `np.sqrt` was applied to a Python int from `comb`. I'll switch to `math.sqrt` and rerun.\n\n{'type': 'python', 'code': 'import numpy as np, scipy.linalg as sl\\nfrom math import comb, sqrt\\nN"
            }
          ]
        },
        {
          "seed": 60003,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 2507,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "\n<invoke_tool_call_placeholder>\n</invoke_tool_call_placeholder>\n\n\n<invoke_tool_call_placeholder>\n</invoke_tool_call_placeholder>\n\n\n<invoke_tool_call_placeholder>\n</invoke_tool_call_placeholder>\n\n\n<invoke_tool_call_placeh"
            }
          ]
        },
        {
          "seed": 60004,
          "passed": true,
          "fidelity": 1.0,
          "shots_used": 0,
          "python_calls": 2,
          "tokens": 12879,
          "reason": "ok",
          "failure_category": "passed",
          "trajectory": [
            {
              "step": 0,
              "kind": "python",
              "summary": "bwrap Python (err)",
              "detail": "import numpy as np\nfrom scipy.linalg import expm\nfrom math import factorial\nhb=2.0\na1=-1.2526+0.9554j\na2=0.7838-1.5486j\nth=4.2426\neta=0.8134\nN=160\ndef coh(al):\n    c=np.zeros(N,complex)\n    for n in range(N):\n        c[n]=np.exp(-abs(al)**2/2)*al**n/np.sqrt(fl",
              "output": "AttributeError: 'int' object has no attribute 'sqrt'\n\nThe above exception was the direct cause of the following exception:\n\nTraceback (most recent call last):\n "
            },
            {
              "step": 1,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\nfrom scipy.linalg import expm\nfrom math import factorial, lgamma, comb, sqrt, exp, log, pi\nhb=2.0\na1=complex(-1.2526,0.9554)\na2=complex(0.7838,-1.5486)\nth=4.2426\neta=0.8134\nN=120\ndef coh(al):\n    c=np.zeros(N,complex)\n    for n in range(N):\n",
              "output": "-0.007573304503897815 -0.04260818403204034 2.2232517483293543 0.5747461224133544 1.0"
            },
            {
              "step": 2,
              "kind": "answer",
              "summary": "answer -> PASS (ok)",
              "detail": "{\"wigner_at_probe\": -0.007573, \"wigner_at_origin\": -0.042608, \"mean_photon_number\": 2.22325, \"purity\": 0.574746}"
            }
          ]
        },
        {
          "seed": 60005,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 3,
          "tokens": 25310,
          "reason": "tolerance_mismatch",
          "failure_category": "convention_or_math",
          "trajectory": [
            {
              "step": 0,
              "kind": "python",
              "summary": "bwrap Python (err)",
              "detail": "import numpy as np\nfrom math import factorial, comb\nfrom scipy.special import eval_hermite\nhbar=2.0\na1=-0.0733+0.4571j; a2=0.3893-2.1369j; th=3.8256; eta=0.9084\nxp,pp=0.2581,-1.6087\nN=70\ndef coh(a):\n    n=np.arange(N)\n    v=np.array([np.exp(-abs(a)**2/2)*a**k/",
              "output": "AttributeError: 'int' object has no attribute 'sqrt'\n\nThe above exception was the direct cause of the following exception:\n\nTraceback (most recent call last):\n "
            },
            {
              "step": 1,
              "kind": "python",
              "summary": "bwrap Python (err)",
              "detail": "import numpy as np\nimport math\nfrom math import factorial, comb\nfrom scipy.special import eval_hermite\n\nhbar = 2.0\na1 = -0.0733 + 0.4571j\na2 = 0.3893 - 2.1369j\nth = 3.8256\neta = 0.9084\nxp, pp = 0.2581, -1.6087\nN = 70\n\ndef coh(a):\n    return np.array([np.exp(-a",
              "output": "Traceback (most recent call last):\n  File \"<string>\", line 60, in <module>\n    w_probe = W(xp, pp)\n  File \"<string>\", line 58, in W\n    return float((np.trapz(v"
            },
            {
              "step": 2,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\nimport math\nfrom math import factorial, comb\nfrom scipy.special import eval_hermite\n\nhbar = 2.0\na1 = -0.0733 + 0.4571j\na2 = 0.3893 - 2.1369j\nth = 3.8256\neta = 0.9084\nxp, pp = 0.2581, -1.6087\nN = 70\n\ndef coh(a):\n    return np.array([np.exp(-a",
              "output": "{'wigner_at_probe': 0.0568797695409584, 'wigner_at_origin': 0.031224822547766668, 'mean_photon_number': 2.3190163674728748, 'purity': 0.7531984200182285, 'trace"
            },
            {
              "step": 3,
              "kind": "answer",
              "summary": "answer -> FAIL (tolerance_mismatch)",
              "detail": "{\"wigner_at_probe\": 0.05688, \"wigner_at_origin\": 0.03122, \"mean_photon_number\": 2.31902, \"purity\": 0.7532}"
            }
          ]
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
      "python_executed_episodes": 6,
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
          "failure_category": "passed",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=60",
              "output": "mean=-0.7834527374239116, var=3.380732340580838"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=60",
              "output": "mean=0.7388189811982345, var=0.4918859823952795"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=60",
              "output": "mean=-0.2443995794499971, var=2.7781607001705373"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=2.356 rad, shots=60",
              "output": "mean=0.9441197295324933, var=1.1782968091800596"
            },
            {
              "step": 4,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\neta = 0.9\nhbar = 1.0\nvac_var = 0.5\n\nphis = np.array([0.0, np.pi/2, np.pi/4, 3*np.pi/4])\nmeans = np.array([-0.7834527374239116, 0.7388189811982345, -0.2443995794499971, 0.9441197295324933])\nvars_ = np.array([3.380732340580838, 0.491885982395",
              "output": "Raw d: [-0.85585084  0.6501621 ]\nRaw V:\n [[3.72410237 0.88881327]\n [0.88881327 0.51427309]]\ndet(V): 1.1252165935033138\nEigs of V: [0.2845924  3.95378307]"
            },
            {
              "step": 5,
              "kind": "submit",
              "summary": "submit -> PASS (F=0.9737)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50001,
          "passed": false,
          "fidelity": 0.6895,
          "shots_used": 240,
          "python_calls": 4,
          "tokens": 24715,
          "reason": "ok",
          "failure_category": "low_fidelity",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=60",
              "output": "mean=1.1079239635802893, var=0.2613385707621458"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=60",
              "output": "mean=0.42634055371468754, var=26.94701380837133"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=60",
              "output": "mean=0.7678109435979324, var=9.184689699969178"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=2.356 rad, shots=60",
              "output": "mean=-1.563683573661005, var=11.888307287565338"
            },
            {
              "step": 4,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\neta = 0.9\nhbar = 2.0\n# Var(x_vac) = hbar/2 = 1.0\n# Measured quadrature:\n# x_phi = sqrt(eta)*(x*cos(phi) + p*sin(phi)) + sqrt(1-eta)*x_vac\n# Mean: E[x_phi] = sqrt(eta)*(dx*cos(phi) + dp*sin(phi))\n# Var: Var(x_phi) = eta * Var(phi) + (1-eta)*",
              "output": "d_est: [ 1.4528239  -0.07190302]\ny_var: [0.17926507862460644, 29.83001534263481, 10.09409966663242, 13.098119208405931]\nV raw: Vxx=-1.5250003079306576, Vpp=28.1"
            },
            {
              "step": 5,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\n# Notice that y_var for phi=0 is 0.179, but for phi=pi/4 and 3pi/4:\n# (y_var(pi/4) + y_var(3pi/4)) = (Vxx + Vpp)\n# 10.094 + 13.098 = 23.192\n# But y_var(0) + y_var(pi/2) = 0.179 + 29.830 = 30.009\n# The measurements have statistical fluctuati",
              "output": "V_opt: [[ 0.17868476 -1.82710368]\n [-1.82710368 25.35063098]]\ndet(V_opt): 1.1914635867834875\neigvals: [ 0.04675604 25.48255971]\nvars_obs: [ 0.26133857 26.947013"
            },
            {
              "step": 6,
              "kind": "python",
              "summary": "bwrap Python (err)",
              "detail": "import numpy as np\n\n# Let's verify d estimation as well\n# We have measured means:\nphis = np.array([0.0, np.pi/2, np.pi/4, 3*np.pi/4])\nmeans = np.array([1.1079239635802893, 0.42634055371468754, 0.7678109435979324, -1.563683573661005])\nvars_ = np.array([0.261338",
              "output": "d_wls: [ 1.18079694 -0.25200534]"
            },
            {
              "step": 7,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\nfrom scipy.optimize import minimize\n\nphis = np.array([0.0, np.pi/2, np.pi/4, 3*np.pi/4])\nmeans = np.array([1.1079239635802893, 0.42634055371468754, 0.7678109435979324, -1.563683573661005])\nvars_ = np.array([0.2613385707621458, 26.94701380837",
              "output": "V_opt: [[0.17868477796283536, -1.8271027194622351], [-1.8271027194622351, 25.350629819518627]]\neigs of V + i*Omega: [7.50210484e-03 2.55218125e+01]\nd_wls: [1.18"
            },
            {
              "step": 8,
              "kind": "submit",
              "summary": "submit -> FAIL (F=0.6895)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50002,
          "passed": false,
          "fidelity": 0.854,
          "shots_used": 240,
          "python_calls": 2,
          "tokens": 10652,
          "reason": "ok",
          "failure_category": "low_fidelity",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=60",
              "output": "mean=2.376993347733861, var=4.805200662352909"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=60",
              "output": "mean=-0.7818429399433116, var=0.7806034961219025"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=60",
              "output": "mean=0.9927835389241898, var=5.026027500654165"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=2.356 rad, shots=60",
              "output": "mean=-1.6832102132415019, var=1.9239036592883576"
            },
            {
              "step": 4,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\neta = 0.9\nhbar = 2.0\nvar_vac = hbar / 2.0 # 1.0\n\nphis = np.array([0.0, np.pi/2, np.pi/4, 3*np.pi/4])\nmeans = np.array([2.376993347733861, -0.7818429399433116, 0.9927835389241898, -1.6832102132415019])\nvars_ = np.array([4.805200662352909, 0.",
              "output": "d = [ 2.25006948 -0.66937424]\nV_phi = [5.22800074 0.75622611 5.47336389 2.02655962]\nRaw V = [[5.606924903022041, 1.7234021340921155], [1.7234021340921155, 1.135"
            },
            {
              "step": 5,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\nV = np.array([[5.606924903022041, 1.7234021340921155], [1.7234021340921155, 1.1351502738764796]])\nOmega = np.array([[0, 1], [-1, 0]])\nhbar = 2.0\nmat = V + 1j * (hbar / 2.0) * Omega\neigs = np.linalg.eigvalsh(mat)\nprint(\"Eigenvalues of V + i*",
              "output": "Eigenvalues of V + i*(hbar/2)*Omega: [0.37615746 6.36591772]\ndet(V): 3.394587423477066"
            },
            {
              "step": 6,
              "kind": "submit",
              "summary": "submit -> FAIL (F=0.8540)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50003,
          "passed": true,
          "fidelity": 0.9747,
          "shots_used": 240,
          "python_calls": 2,
          "tokens": 10292,
          "reason": "ok",
          "failure_category": "passed",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=60",
              "output": "mean=1.0030969839104804, var=6.558914699298713"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=60",
              "output": "mean=-2.3573571400282933, var=2.4899702446685734"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=60",
              "output": "mean=-0.9539568669627232, var=0.9837317803231382"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=2.356 rad, shots=60",
              "output": "mean=-2.3745665772191336, var=6.7121258317195105"
            },
            {
              "step": 4,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\neta = 0.9\nhbar = 2.0\n# Measured quadrature x_phi has:\n# Mean: <x_phi> = sqrt(eta) * (d_x * cos(phi) + d_p * sin(phi))\n# Var: Var(x_phi) = eta * Var_state(phi) + (1 - eta) * (hbar/2)\n# where Var_state(phi) = V_xx * cos^2(phi) + V_pp * sin^2(",
              "output": "d = [ 1.05810851 -2.48290375]\ny = [7.17657189 2.65552249 0.9819242  7.34680648]\nRaw V: Vxx=6.800730962575064, Vpp=2.2796815685415712, Vxp=-3.182441139664651\nV ="
            },
            {
              "step": 5,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\nV = np.array([[6.800730962575064, -3.182441139664651], [-3.182441139664651, 2.2796815685415712]])\nOmega = np.array([[0, 1], [-1, 0]])\nM = V + 1j * Omega\nevals = np.linalg.eigvalsh(M)\nprint(\"Evals of V + i*Omega:\", evals)\n",
              "output": "Evals of V + i*Omega: [0.51057806 8.56983448]"
            },
            {
              "step": 6,
              "kind": "submit",
              "summary": "submit -> PASS (F=0.9747)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50004,
          "passed": false,
          "fidelity": 0.6951,
          "shots_used": 240,
          "python_calls": 2,
          "tokens": 11206,
          "reason": "ok",
          "failure_category": "low_fidelity",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=60",
              "output": "mean=-2.785609674542555, var=1.8741650103995477"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=60",
              "output": "mean=-1.373508393638995, var=6.292720760180303"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=60",
              "output": "mean=-3.3926265809766476, var=0.5659399172524632"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=2.356 rad, shots=60",
              "output": "mean=0.6312354558829185, var=6.238662175818557"
            },
            {
              "step": 4,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\neta = 0.9\nhbar = 1.0\nvac_var = 0.5 * hbar\n\n# Measurements:\n# phi = 0, pi/2, pi/4, 3pi/4\nphis = np.array([0.0, np.pi/2, np.pi/4, 3*np.pi/4])\nmeans = np.array([-2.785609674542555, -1.373508393638995, -3.3926265809766476, 0.6312354558829185])\n",
              "output": "Estimated d: [-2.96775005 -1.7530122 ]\nIdeal vars: [2.02685001 6.9363564  0.57326657 6.87629131]\nRaw V:\n[[ 1.64843788 -3.15151237]\n [-3.15151237  6.55794427]]\nE"
            },
            {
              "step": 5,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\nV = np.array([[ 1.64843788, -3.15151237],\n              [-3.15151237,  6.55794427]])\nOmega = np.array([[0, 1], [-1, 0]])\nM = V + 1j * 0.5 * Omega\neigs = np.linalg.eigvalsh(M)\nprint(\"Eigenvalues of V + i*Omega/2:\", eigs)\nprint(\"All >= 0?\", n",
              "output": "Eigenvalues of V + i*Omega/2: [0.07729447 8.12908768]\nAll >= 0? True"
            },
            {
              "step": 6,
              "kind": "submit",
              "summary": "submit -> FAIL (F=0.6951)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50005,
          "passed": false,
          "fidelity": 0.9119,
          "shots_used": 240,
          "python_calls": 2,
          "tokens": 11941,
          "reason": "ok",
          "failure_category": "low_fidelity",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=60",
              "output": "mean=-2.298048200198976, var=0.564910501061245"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=60",
              "output": "mean=-0.5831658982493036, var=4.660067460715348"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=60",
              "output": "mean=-1.9717216991335493, var=1.0650836426043955"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=2.356 rad, shots=60",
              "output": "mean=1.8326782214569526, var=4.6400315763227065"
            },
            {
              "step": 4,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\nfrom scipy.optimize import minimize\n\neta = 0.9\nhbar = 1.0\n\n# Measurements:\n# phi, shots, mean, var\nmeasurements = [\n    (0.0, 60, -2.298048200198976, 0.564910501061245),\n    (np.pi/2, 60, -0.5831658982493036, 4.660067460715348),\n    (np.pi/4",
              "output": "d_hat = [-2.62899389 -0.35917386]\nRaw V_params (Vxx, Vpp, Vxp) = [ 0.57593149  5.3814782  -1.86437312]\nV_raw:\n[[ 0.57593149 -1.86437312]\n [-1.86437312  5.381478"
            },
            {
              "step": 5,
              "kind": "python",
              "summary": "bwrap Python (err)",
              "detail": "import numpy as np\n# Ensure det(V) >= 0.25 + 1e-6\nV = np.array([[ 0.66921961, -1.83282424], [-1.83282424,  5.39321402]])\n# Increase diagonal slightly\nV[0, 0] += 1e-4\nV[1, 1] += 1e-4\nprint(\"det:\", np.linalg.det(V))\nprint(\"V:\", V.tolist())\nprint(\"d:\", d_hat.toli",
              "output": "det: 0.2506061417423533\nV: [[0.66931961, -1.83282424], [-1.83282424, 5.39331402]]"
            },
            {
              "step": 6,
              "kind": "submit",
              "summary": "submit -> FAIL (F=0.9119)",
              "output": "ok"
            }
          ]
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
      "python_executed_episodes": 5,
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
          "failure_category": "low_fidelity",
          "trajectory": [
            {
              "step": 0,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\n# Constants\nhbar = 1.0\neta = 0.9\nvac_var = hbar / 2  # vacuum variance = 0.5\n\n# We start by planning measurements at four quadrature angles evenly spaced: 0, pi/4, pi/2, 3pi/4\n# This covers x, p, and intermediate quadratures.\nangles = np.ar",
              "output": "Planned measurement angles: [0.         0.78539816 1.57079633 2.35619449]\nShots per angle: 60\n{'type': 'measure', 'phi': 0.0, 'shots': 60}"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=60",
              "output": "mean=-0.030549693801197677, var=2.4488400072926977"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=60",
              "output": "mean=0.7388189811982345, var=0.4918859823952795"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=2.356 rad, shots=60",
              "output": "mean=1.0161333949346505, var=1.549259248781797"
            },
            {
              "step": 4,
              "kind": "python",
              "summary": "bwrap Python (err)",
              "detail": "import numpy as np\n\n# Given measurements:\n# phi: 0, mean and var unknown (we only have sample_mean and sample_var for other angles)\n# phi: pi/4, mean = -0.03055, var = 2.44884\n# phi: pi/2, mean = 0.73882, var = 0.49189\n# phi: 3pi/4, mean = 1.01613, var = 1.549",
              "output": "Traceback (most recent call last):\n  File \"<string>\", line 31, in <module>\n    vars_corrected = (vars_meas - (1 - eta) * 0.5) / eta\n                            "
            },
            {
              "step": 5,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\n# Redefine eta\neta = 0.9\nhbar = 1.0\n\n# Given measurements:\nphis = np.array([0, np.pi/4, np.pi/2, 3*np.pi/4])\nmeans = np.array([0.0, -0.030549693801197677, 0.7388189811982345, 1.0161333949346505])\nvars_meas = np.array([0.5, 2.448840007292697",
              "output": "Estimated mean vector d: [-0.37005835  0.71786595]\nEstimated covariance matrix V:\n[[1.33505924 0.49976709]\n [0.49976709 1.32604367]]\nEigenvalues of V + i*hbar/2"
            },
            {
              "step": 6,
              "kind": "submit",
              "summary": "submit -> FAIL (F=0.7257)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50001,
          "passed": false,
          "fidelity": 0.6324,
          "shots_used": 210,
          "python_calls": 1,
          "tokens": 10623,
          "reason": "ok",
          "failure_category": "low_fidelity",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=30",
              "output": "mean=1.0784930332739209, var=0.2914977577970286"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=30",
              "output": "mean=-0.43034144160490606, var=22.49581595051617"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=30",
              "output": "mean=0.9543674080931376, var=13.2056681581285"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=3.142 rad, shots=30",
              "output": "mean=-1.0040101004149635, var=0.2984825832035452"
            },
            {
              "step": 4,
              "kind": "measure",
              "summary": "measure phi=4.712 rad, shots=30",
              "output": "mean=0.13304063253211545, var=13.870840187215917"
            },
            {
              "step": 5,
              "kind": "measure",
              "summary": "measure phi=2.356 rad, shots=30",
              "output": "mean=-0.1510745048428269, var=11.273797603108118"
            },
            {
              "step": 6,
              "kind": "measure",
              "summary": "measure phi=5.498 rad, shots=30",
              "output": "mean=0.1538204629673059, var=13.03525007158377"
            },
            {
              "step": 7,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\n# Given measurements\nphis = np.array([0.0, np.pi/2, np.pi/4, np.pi, 3*np.pi/2, 3*np.pi/4, 11*np.pi/6])\nmeans = np.array([1.0784930332739209, -0.43034144160490606, 0.9543674080931376, -1.0040101004149635, 0.13304063253211545, -0.151074504842",
              "output": "mean vector d = [1.136831475256451, -0.45361970901061655]\ncovariance matrix V =\n[[ 0.21277529  2.01334589]\n [ 2.01334589 24.88423995]]\neigenvalues of V + i*(hba"
            },
            {
              "step": 8,
              "kind": "submit",
              "summary": "submit -> FAIL (F=0.6324)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50002,
          "passed": false,
          "fidelity": 0.8889,
          "shots_used": 210,
          "python_calls": 1,
          "tokens": 9814,
          "reason": "ok",
          "failure_category": "low_fidelity",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=30",
              "output": "mean=2.480830734269294, var=5.762410845624684"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=30",
              "output": "mean=-0.6648589484029288, var=0.5054861696616392"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=30",
              "output": "mean=0.8400434474179125, var=4.31642185825261"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=3.142 rad, shots=30",
              "output": "mean=-2.0242189941449626, var=7.358340591838643"
            },
            {
              "step": 4,
              "kind": "measure",
              "summary": "measure phi=4.712 rad, shots=30",
              "output": "mean=0.9039823825520842, var=0.631971026665709"
            },
            {
              "step": 5,
              "kind": "measure",
              "summary": "measure phi=0.393 rad, shots=30",
              "output": "mean=1.4631488615375854, var=7.6355110475862"
            },
            {
              "step": 6,
              "kind": "measure",
              "summary": "measure phi=5.498 rad, shots=30",
              "output": "mean=2.298354562466147, var=1.991001281932003"
            },
            {
              "step": 7,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\n# Given data from measurements\nhbar = 2.0\neta = 0.9\nphi_list = np.array([0.0, np.pi/2, np.pi/4, np.pi, 3*np.pi/2, np.pi/8, 11*np.pi/6])\nmeans = np.array([2.480830734269294, -0.6648589484029288, 0.8400434474179125, -2.0242189941449626, 0.903",
              "output": "Mean vector d = [ 2.48083073 -0.66485895]\nCovariance matrix V =\n[[6.83637171 2.50152502]\n [2.50152502 0.13790101]]\nEigenvalues of V + i*(hbar/2)*Omega = [ 7.785"
            },
            {
              "step": 8,
              "kind": "submit",
              "summary": "submit -> FAIL (F=0.8889)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50003,
          "passed": true,
          "fidelity": 0.9724,
          "shots_used": 210,
          "python_calls": 7,
          "tokens": 40490,
          "reason": "ok",
          "failure_category": "passed",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=30",
              "output": "mean=1.0795618845922281, var=6.315811513271276"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=30",
              "output": "mean=-2.807591264271697, var=2.8795978207149933"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=30",
              "output": "mean=-0.9194940984629728, var=1.070434166758345"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=2.356 rad, shots=30",
              "output": "mean=-1.9130251853501006, var=6.426364112046203"
            },
            {
              "step": 4,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\n# Given data\nhbar = 2.0\neta = 0.9\nphi_list = [0.0, np.pi/2, np.pi/4, 3*np.pi/4]\nmeans = [1.0795618845922281, -2.807591264271697, -0.9194940984629728, -1.9130251853501006]\nvars = [6.315811513271276, 2.8795978207149933, 1.070434166758345, 6.4",
              "output": "Estimated mean vector d: [ 1.13795814 -2.95946104]\nEstimated covariance matrix V:\n[[ 6.43462083 -2.97551664]\n [-2.97551664  2.61660562]]"
            },
            {
              "step": 5,
              "kind": "python",
              "summary": "bwrap Python (err)",
              "detail": "import numpy as np\n\n# Check physicality of covariance matrix V\n# Condition: V + i*(hbar/2)*Omega >= 0\n# Omega = [[0, 1], [-1, 0]]\nOmega = np.array([[0, 1], [-1, 0]])\n\nV_phys = V + 1j*(hbar/2)*Omega\n\n# Compute eigenvalues of V_phys (should be >= 0 for physical ",
              "output": "Traceback (most recent call last):\n  File \"<string>\", line 15, in <module>\n    V_phys = V + 1j*(hbar/2)*Omega\n             ^\nNameError: name 'V' is not defined"
            },
            {
              "step": 6,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\n# Re-define V and hbar from previous step\nV = np.array([[6.43462083, -2.97551664], [-2.97551664, 2.61660562]])\nhbar = 2.0\n\n# Check physicality of covariance matrix V\nOmega = np.array([[0, 1], [-1, 0]])\nV_phys = V + 1j*(hbar/2)*Omega\n\neigval",
              "output": "Minimum eigenvalue before correction: 0.8516495192913106\nCorrected covariance matrix V:\n[[ 6.43462083 -2.97551664]\n [-2.97551664  2.61660562]]"
            },
            {
              "step": 7,
              "kind": "measure",
              "summary": "measure phi=0.524 rad, shots=30",
              "output": "mean=-0.359406967339593, var=1.9659567927881474"
            },
            {
              "step": 8,
              "kind": "measure",
              "summary": "measure phi=1.047 rad, shots=30",
              "output": "mean=-1.565089381158807, var=0.6223668174534513"
            },
            {
              "step": 9,
              "kind": "python",
              "summary": "bwrap Python (err)",
              "detail": "import numpy as np\n\n# Additional measurements\nphi_add = [np.pi/6, np.pi/3]\nmeans_add = [-0.359406967339593, -1.565089381158807]\nvars_add = [1.9659567927881474, 0.6223668174534513]\n\n# Correct variances for efficiency\ncorrected_vars_add = [(v - (1 - eta)*1)/eta ",
              "output": "Traceback (most recent call last):\n  File \"<string>\", line 16, in <module>\n    corrected_vars_add = [(v - (1 - eta)*1)/eta for v in vars_add]\n                  "
            },
            {
              "step": 10,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\n# Redefine constants and previous data\nhbar = 2.0\neta = 0.9\n\nphi_list = [0.0, np.pi/2, np.pi/4, 3*np.pi/4]\nmeans = [1.0795618845922281, -2.807591264271697, -0.9194940984629728, -1.9130251853501006]\nvars = [6.315811513271276, 2.8795978207149",
              "output": "Updated mean vector d: [ 0.96597419 -2.50846772]\nUpdated covariance matrix V:\n[[ 6.21319624 -3.21488366]\n [-3.21488366  2.56163297]]"
            },
            {
              "step": 11,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=30",
              "output": "mean=1.9241937286985091, var=4.573613330460156"
            },
            {
              "step": 12,
              "kind": "python",
              "summary": "bwrap Python (err)",
              "detail": "import numpy as np\n\n# Add last measurement\nphi_last = 0.0\nmean_last = 1.9241937286985091\nvar_last = 4.573613330460156\n\n# Correct variance\nvar_last_corr = (var_last - (1 - eta)*1)/eta\n\n# Append\nphi_all.append(phi_last)\nmeans_all.append(mean_last)\ncorrected_vars",
              "output": "Traceback (most recent call last):\n  File \"<string>\", line 16, in <module>\n    var_last_corr = (var_last - (1 - eta)*1)/eta\n                                    "
            },
            {
              "step": 13,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\n# Redefine constants and previous data\nhbar = 2.0\neta = 0.9\n\nphi_list = [0.0, np.pi/2, np.pi/4, 3*np.pi/4]\nmeans = [1.0795618845922281, -2.807591264271697, -0.9194940984629728, -1.9130251853501006]\nvars = [6.315811513271276, 2.8795978207149",
              "output": "Final mean vector d: [ 1.24925528 -2.59024392]\nFinal covariance matrix V:\n[[ 5.74995903 -3.13989765]\n [-3.13989765  2.7218178 ]]"
            },
            {
              "step": 14,
              "kind": "submit",
              "summary": "submit -> PASS (F=0.9724)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50004,
          "passed": false,
          "fidelity": 0.49,
          "shots_used": 240,
          "python_calls": 5,
          "tokens": 21538,
          "reason": "ok",
          "failure_category": "low_fidelity",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=40",
              "output": "mean=-2.9007104370451375, var=2.1744661240849728"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=40",
              "output": "mean=-1.6634825456605689, var=3.9729405483664633"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=40",
              "output": "mean=-3.038293391802424, var=0.7822424860620961"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=2.356 rad, shots=40",
              "output": "mean=0.3086144159606484, var=6.970617319261937"
            },
            {
              "step": 4,
              "kind": "measure",
              "summary": "measure phi=0.393 rad, shots=40",
              "output": "mean=-3.4225949790259365, var=0.15820771083869198"
            },
            {
              "step": 5,
              "kind": "measure",
              "summary": "measure phi=1.178 rad, shots=40",
              "output": "mean=-2.6790982792198634, var=2.712601996543565"
            },
            {
              "step": 6,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\n# Given data from measurements\nhbar = 1.0\neta = 0.9\nphi_list = np.array([0.0, np.pi/2, np.pi/4, 3*np.pi/4, np.pi/8, 3*np.pi/8])\nmeans = np.array([-2.9007104370451375, -1.6634825456605689, -3.038293391802424, 0.3086144159606484, -3.422594979",
              "output": "Estimated mean d = [-2.72311515 -1.81768611]\nEstimated covariance V = [[ 2.51173714 -3.37974433]\n [-3.37974433  5.18188821]]"
            },
            {
              "step": 7,
              "kind": "python",
              "summary": "bwrap Python (err)",
              "detail": "import numpy as np\n\n# Check if covariance matrix is positive definite\neigvals = np.linalg.eigvalsh(V)\n\n# If not positive definite, regularize by adding small diagonal noise\nif np.any(eigvals <= 0):\n    V += (abs(min(eigvals)) + 1e-3) * np.eye(2)\n\n# Check again",
              "output": "Traceback (most recent call last):\n  File \"<string>\", line 11, in <module>\n    eigvals = np.linalg.eigvalsh(V)\n                                 ^\nNameError: nam"
            },
            {
              "step": 8,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\n# Redefine variables from previous step\nV = np.array([[2.51173714, -3.37974433], [-3.37974433, 5.18188821]])\nd_est = np.array([-2.72311515, -1.81768611])\n\n# Check if covariance matrix is positive definite\neigvals = np.linalg.eigvalsh(V)\n\n# ",
              "output": "Final mean d = [-2.72311515, -1.81768611]\nFinal covariance V = [[2.51173714, -3.37974433], [-3.37974433, 5.18188821]]\nEigenvalues of V: [0.21293067 7.48069468]"
            },
            {
              "step": 9,
              "kind": "python",
              "summary": "bwrap Python (err)",
              "detail": "import numpy as np\n\n# Check physicality condition V + i*0.5*Omega >= 0\nOmega = np.array([[0, 1], [-1, 0]])\n\n# Compute matrix to check eigenvalues\ncheck_matrix = V + 1j * 0.5 * Omega\n\n# Eigenvalues of the Hermitian matrix (real parts)\neigvals_check = np.linalg.",
              "output": "Traceback (most recent call last):\n  File \"<string>\", line 14, in <module>\n    check_matrix = V + 1j * 0.5 * Omega\n                   ^\nNameError: name 'V' is n"
            },
            {
              "step": 10,
              "kind": "python",
              "summary": "bwrap Python (ok)",
              "detail": "import numpy as np\n\n# Redefine variables\nV = np.array([[2.51173714, -3.37974433], [-3.37974433, 5.18188821]])\nd_est = np.array([-2.72311515, -1.81768611])\nOmega = np.array([[0, 1], [-1, 0]])\n\n# Compute matrix to check eigenvalues\ncheck_matrix = V + 1j * 0.5 * ",
              "output": "Eigenvalues of V + i*0.5*Omega: [0.17869348-3.53069059e-17j 7.51493187-7.57153965e-17j]\nCovariance matrix is physical.\nFinal covariance matrix V:\n[[ 2.51173714 "
            },
            {
              "step": 11,
              "kind": "submit",
              "summary": "submit -> FAIL (F=0.4900)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50005,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 210,
          "python_calls": 0,
          "tokens": 7785,
          "reason": "no_turn_left_to_submit",
          "failure_category": "other",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=30",
              "output": "mean=-2.2960571003403376, var=0.4291623286023216"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=30",
              "output": "mean=0.00713568022445726, var=5.677602374734375"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=30",
              "output": "mean=-1.9782322551587037, var=0.906167319868737"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=3.142 rad, shots=30",
              "output": "mean=2.290958710989135, var=0.7050082938986381"
            },
            {
              "step": 4,
              "kind": "measure",
              "summary": "measure phi=4.712 rad, shots=30",
              "output": "mean=0.1453799098228433, var=5.150457271009223"
            },
            {
              "step": 5,
              "kind": "measure",
              "summary": "measure phi=0.393 rad, shots=30",
              "output": "mean=-2.3451543216644546, var=0.09319629573954312"
            },
            {
              "step": 6,
              "kind": "measure",
              "summary": "measure phi=5.498 rad, shots=30",
              "output": "mean=-0.9402617940153398, var=3.727277215065338"
            },
            {
              "step": 7,
              "kind": "measure",
              "summary": "measure phi=1.178 rad, shots=30",
              "output": "mean=?, var=?"
            }
          ]
        }
      ]
    },
    {
      "source_file": "reports/evals/gpt4.1-mini-stabilizer-qec.jsonl",
      "env": "stabilizer-qec",
      "model": "openai/gpt-4.1-mini",
      "tier": "default",
      "mode": "no-tools",
      "passed": 0,
      "total": 6,
      "pass_pct": 0.0,
      "mean_fidelity": 0.0,
      "mean_shots": 0.0,
      "mean_python_calls": 0.0,
      "python_executed_episodes": 0,
      "mean_tokens": 447.0,
      "failure_categories": {
        "other": 6
      },
      "episodes": [
        {
          "seed": 70000,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 451,
          "reason": "wrong_syndrome",
          "failure_category": "other",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> FAIL (wrong_syndrome)",
              "detail": "{\"syndrome\": [0, 0, 0, 1, 0, 0], \"is_detectable\": true, \"minimum_weight_recovery\": \"IIIIYII\", \"logical_effect\": \"I\"}"
            }
          ]
        },
        {
          "seed": 70001,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 493,
          "reason": "wrong_syndrome",
          "failure_category": "other",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> FAIL (wrong_syndrome)",
              "detail": "{\"syndrome\": [0, 0, 0, 0, 0, 1, 0, 0], \"is_detectable\": true, \"minimum_weight_recovery\": \"IIIIXIIII\", \"logical_effect\": \"I\"}"
            }
          ]
        },
        {
          "seed": 70002,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 453,
          "reason": "wrong_syndrome",
          "failure_category": "other",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> FAIL (wrong_syndrome)",
              "detail": "{\"syndrome\": [1, 1, 1, 1, 1, 1], \"is_detectable\": true, \"minimum_weight_recovery\": \"IIIXXII\", \"logical_effect\": \"I\"}"
            }
          ]
        },
        {
          "seed": 70003,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 451,
          "reason": "wrong_syndrome",
          "failure_category": "other",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> FAIL (wrong_syndrome)",
              "detail": "{\"syndrome\": [0, 0, 0, 0, 0, 1], \"is_detectable\": true, \"minimum_weight_recovery\": \"IIIIIXI\", \"logical_effect\": \"Z\"}"
            }
          ]
        },
        {
          "seed": 70004,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 417,
          "reason": "wrong_syndrome",
          "failure_category": "other",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> FAIL (wrong_syndrome)",
              "detail": "{\"syndrome\": [1, 1, 0, 1], \"is_detectable\": true, \"minimum_weight_recovery\": \"XIIII\", \"logical_effect\": \"I\"}"
            }
          ]
        },
        {
          "seed": 70005,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 418,
          "reason": "wrong_syndrome",
          "failure_category": "other",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> FAIL (wrong_syndrome)",
              "detail": "{\"syndrome\": [1, 1, 1, 1], \"is_detectable\": true, \"minimum_weight_recovery\": \"YIIII\", \"logical_effect\": \"I\"}"
            }
          ]
        }
      ]
    },
    {
      "source_file": "reports/evals/gpt4.1-mini-stabilizer-qec.jsonl",
      "env": "stabilizer-qec",
      "model": "openai/gpt-4.1-mini",
      "tier": "default",
      "mode": "python-tool",
      "passed": 0,
      "total": 6,
      "pass_pct": 0.0,
      "mean_fidelity": 0.0,
      "mean_shots": 0.0,
      "mean_python_calls": 0.0,
      "python_executed_episodes": 0,
      "mean_tokens": 2027.0,
      "failure_categories": {
        "other": 1,
        "json_parse_failure": 5
      },
      "episodes": [
        {
          "seed": 70000,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 2024,
          "reason": "invalid_syndrome_shape",
          "failure_category": "other",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> FAIL (invalid_syndrome_shape)",
              "detail": "{}"
            }
          ]
        },
        {
          "seed": 70001,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 2481,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "{'type': 'python', 'code': \"\\nimport numpy as np\\nfrom itertools import product\\n\\n# Pauli multiplication and commutation helper functions\\npaulis = ['I', 'X', 'Y', 'Z']\\n# Pauli multiplication table (ignoring phase):\\n#"
            }
          ]
        },
        {
          "seed": 70002,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 2068,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "{'type': 'python', 'code': 'import numpy as np\\nfrom scipy.optimize import linear_sum_assignment\\n\\n# Pauli to symplectic binary vector mapping\\n# I -> (0,0), X -> (1,0), Z -> (0,1), Y -> (1,1)\\npauli_map = {\\'I\\': (0, 0"
            }
          ]
        },
        {
          "seed": 70003,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 1878,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "{'type': 'python', 'code': 'import numpy as np\\nfrom scipy.optimize import linear_sum_assignment\\n\\ndef pauli_to_vec(p):\\n    # Map I,X,Y,Z to binary vectors (x,z) for symplectic representation\\n    # I=00, X=10, Y=11, Z"
            }
          ]
        },
        {
          "seed": 70004,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 1612,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "{'type': 'python', 'code': \"\\nimport numpy as np\\nfrom itertools import product\\n\\n# Pauli multiplication and commutation helper functions\\npaulis = ['I', 'X', 'Y', 'Z']\\n\\n# Map Pauli to symplectic binary vector (X|Z) f"
            }
          ]
        },
        {
          "seed": 70005,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 2097,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "{'type': 'python', 'code': \"import numpy as np\\nfrom scipy.optimize import linear_sum_assignment\\n\\ndef pauli_to_vec(p):\\n    # Map I,X,Y,Z to binary symplectic vector (x|z)\\n    # I=00, X=10, Y=11, Z=01\\n    mapping = {"
            }
          ]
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
      "python_executed_episodes": 0,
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
          "failure_category": "convention_or_math",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> FAIL (tolerance_mismatch)",
              "detail": "{\"wigner_at_probe\": 0.0624, \"wigner_at_origin\": 0.0781, \"mean_photon_number\": 3.2157, \"purity\": 0.9453}"
            }
          ]
        },
        {
          "seed": 60001,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 450,
          "reason": "tolerance_mismatch",
          "failure_category": "convention_or_math",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> FAIL (tolerance_mismatch)",
              "detail": "{\"wigner_at_probe\": 0.070214, \"wigner_at_origin\": 0.086537, \"mean_photon_number\": 2.408921, \"purity\": 0.8257}"
            }
          ]
        },
        {
          "seed": 60002,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 450,
          "reason": "tolerance_mismatch",
          "failure_category": "convention_or_math",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> FAIL (tolerance_mismatch)",
              "detail": "{\"wigner_at_probe\": 0.086742, \"wigner_at_origin\": 0.099318, \"mean_photon_number\": 1.346521, \"purity\": 0.731}"
            }
          ]
        },
        {
          "seed": 60003,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 450,
          "reason": "tolerance_mismatch",
          "failure_category": "convention_or_math",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> FAIL (tolerance_mismatch)",
              "detail": "{\"wigner_at_probe\": 0.0664, \"wigner_at_origin\": 0.1227, \"mean_photon_number\": 1.0113, \"purity\": 0.7529}"
            }
          ]
        },
        {
          "seed": 60004,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 450,
          "reason": "tolerance_mismatch",
          "failure_category": "convention_or_math",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> FAIL (tolerance_mismatch)",
              "detail": "{\"wigner_at_probe\": 0.055832, \"wigner_at_origin\": 0.072145, \"mean_photon_number\": 1.844317, \"purity\": 0.742981}"
            }
          ]
        },
        {
          "seed": 60005,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 448,
          "reason": "tolerance_mismatch",
          "failure_category": "convention_or_math",
          "trajectory": [
            {
              "step": 0,
              "kind": "answer",
              "summary": "answer -> FAIL (tolerance_mismatch)",
              "detail": "{\"wigner_at_probe\": 0.0612, \"wigner_at_origin\": 0.0785, \"mean_photon_number\": 3.742, \"purity\": 0.918}"
            }
          ]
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
      "python_executed_episodes": 0,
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
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "{'type': 'python', 'code': \"import numpy as np\\nfrom scipy.special import factorial\\nfrom scipy.linalg import expm\\n\\n# Constants\\nhbar = 2\\neta = 0.9442\\n\\n# Given parameters\\nalpha_1 = complex(-1.5284, 2.2553)\\nalpha_2"
            }
          ]
        },
        {
          "seed": 60001,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 3006,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "{'type': 'python', 'code': \"import numpy as np\\nfrom scipy.special import factorial\\nfrom scipy.linalg import expm\\n\\ndef alpha_to_xp(alpha, hbar=2):\\n    # Convert alpha to phase space coordinates (x, p)\\n    x = np.sqr"
            }
          ]
        },
        {
          "seed": 60002,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 3090,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "{'type': 'python', 'code': \"import numpy as np\\nfrom scipy.special import factorial\\nfrom scipy.linalg import expm\\n\\n# Constants\\nhbar = 2\\neta = 0.7310\\n\\n# Given parameters\\nalpha_1 = complex(-1.2026, 0.3349)\\nalpha_2"
            }
          ]
        },
        {
          "seed": 60003,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 1865,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "{'type': 'python', 'code': \"import numpy as np\\nfrom scipy.special import factorial\\n\\ndef coherent_state_wigner(x, p, alpha):\\n    # Wigner function of a coherent state |alpha>\\n    # W(x,p) = (2/pi) * exp(-2 * ((x - x0"
            }
          ]
        },
        {
          "seed": 60004,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 2330,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "{'type': 'python', 'code': \"import numpy as np\\nfrom scipy.special import factorial\\n\\ndef wigner_coherent(alpha, x, p, hbar=2):\\n    # Wigner function of a coherent state |alpha>\\n    # W(x,p) = (2/(pi*hbar)) * exp(-2/h"
            }
          ]
        },
        {
          "seed": 60005,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 2204,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "{'type': 'python', 'code': \"\\nimport numpy as np\\nfrom scipy.special import factorial\\n\\ndef wigner_coherent(alpha, x, p, hbar=2):\\n    # Wigner function of a coherent state |alpha>\\n    # W(x,p) = (2/(pi*hbar)) * exp(-2"
            }
          ]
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
      "python_executed_episodes": 0,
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
          "failure_category": "passed",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=60",
              "output": "mean=-0.7834527374239116, var=3.380732340580838"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=60",
              "output": "mean=0.7388189811982345, var=0.4918859823952795"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=60",
              "output": "mean=-0.2443995794499971, var=2.7781607001705373"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=-0.785 rad, shots=60",
              "output": "mean=-1.3031819294103515, var=1.17829680918006"
            },
            {
              "step": 4,
              "kind": "submit",
              "summary": "submit -> PASS (F=0.9828)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50001,
          "passed": false,
          "fidelity": 0.8356,
          "shots_used": 240,
          "python_calls": 0,
          "tokens": 4331,
          "reason": "ok",
          "failure_category": "low_fidelity",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=60",
              "output": "mean=1.1079239635802893, var=0.2613385707621458"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=60",
              "output": "mean=0.42634055371468754, var=26.94701380837133"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=60",
              "output": "mean=0.7678109435979324, var=9.184689699969178"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=-0.785 rad, shots=60",
              "output": "mean=0.8051906393710582, var=11.888307287565333"
            },
            {
              "step": 4,
              "kind": "submit",
              "summary": "submit -> FAIL (F=0.8356)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50002,
          "passed": false,
          "fidelity": 0.2508,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 1444,
          "reason": "ok",
          "failure_category": "under_sampled",
          "trajectory": [
            {
              "step": 0,
              "kind": "submit",
              "summary": "submit -> FAIL (F=0.2508)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50003,
          "passed": false,
          "fidelity": 0.9222,
          "shots_used": 240,
          "python_calls": 0,
          "tokens": 4534,
          "reason": "ok",
          "failure_category": "low_fidelity",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=60",
              "output": "mean=1.0030969839104804, var=6.558914699298713"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=60",
              "output": "mean=-2.3573571400282933, var=2.4899702446685734"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=60",
              "output": "mean=-0.9539568669627232, var=0.9837317803231382"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=-0.785 rad, shots=60",
              "output": "mean=3.10967217162092, var=6.712125831719511"
            },
            {
              "step": 4,
              "kind": "submit",
              "summary": "submit -> FAIL (F=0.9222)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50004,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 1201,
          "reason": "ok",
          "failure_category": "under_sampled",
          "trajectory": [
            {
              "step": 0,
              "kind": "submit",
              "summary": "submit -> FAIL (F=0.0000)",
              "output": "ok"
            }
          ]
        },
        {
          "seed": 50005,
          "passed": false,
          "fidelity": 0.922,
          "shots_used": 240,
          "python_calls": 0,
          "tokens": 5105,
          "reason": "ok",
          "failure_category": "low_fidelity",
          "trajectory": [
            {
              "step": 0,
              "kind": "measure",
              "summary": "measure phi=0.000 rad, shots=60",
              "output": "mean=-2.298048200198976, var=0.564910501061245"
            },
            {
              "step": 1,
              "kind": "measure",
              "summary": "measure phi=1.571 rad, shots=50",
              "output": "mean=-0.6735176332541465, var=4.376375621532755"
            },
            {
              "step": 2,
              "kind": "measure",
              "summary": "measure phi=0.785 rad, shots=65",
              "output": "mean=-2.0006458707750663, var=1.0941410371293812"
            },
            {
              "step": 3,
              "kind": "measure",
              "summary": "measure phi=-0.785 rad, shots=65",
              "output": "mean=-0.9985690515120692, var=4.620025568772978"
            },
            {
              "step": 4,
              "kind": "submit",
              "summary": "submit -> FAIL (F=0.9220)",
              "output": "ok"
            }
          ]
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
      "python_executed_episodes": 0,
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
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "To tackle this task, we need to devise a strategy for estimating the single-mode Gaussian state characterized by its mean vector \\(d = [x, p]\\) and covariance matrix \\(V\\). The covariance matrix \\(V\\) is defined such tha"
            }
          ]
        },
        {
          "seed": 50001,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 1375,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "To tackle this task, we need to devise a strategy for estimating the covariance matrix \\( V \\) and the displacement vector \\( d \\) of a single-mode Gaussian state given a limited number of shots and turns. The task invol"
            }
          ]
        },
        {
          "seed": 50002,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 1264,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "To tackle this task, we need to devise a strategy for estimating the covariance matrix $V$ and the displacement vector $d$ of a single-mode Gaussian state given a limited number of shots and turns. The first step involve"
            }
          ]
        },
        {
          "seed": 50003,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 819,
          "reason": "invalid_action_schema",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "action",
              "summary": "{}"
            }
          ]
        },
        {
          "seed": 50004,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 960,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "To tackle this task, we need to devise a strategy for estimating the single-mode Gaussian state characterized by its mean vector \\(d = [x, p]\\) and covariance matrix \\(V\\). The covariance matrix \\(V\\) is defined such tha"
            }
          ]
        },
        {
          "seed": 50005,
          "passed": false,
          "fidelity": 0.0,
          "shots_used": 0,
          "python_calls": 0,
          "tokens": 1121,
          "reason": "json_parse_failure",
          "failure_category": "json_parse_failure",
          "trajectory": [
            {
              "step": 0,
              "kind": "error",
              "summary": "json_parse_failure",
              "detail": "To tackle this task, we need to devise a strategy for estimating the single-mode Gaussian state characterized by its mean vector \\(d = [x, p]\\) and covariance matrix \\(V\\). The covariance matrix \\(V\\) is defined such tha"
            }
          ]
        }
      ]
    }
  ],
  "live_eval_accounting": {
    "total_non_mock_episodes": 102,
    "excluded_chat_error_episodes": 36,
    "scored_displayed_episodes": 66,
    "tool_enabled_episodes": 54,
    "python_executed_episodes": 15,
    "note": "Exploratory 6-seed calibration runs (95% Wilson CI shown). Runs where >50% of episodes hit upstream API or token-cap errors are excluded from averages and accounted for explicitly."
  }
};
