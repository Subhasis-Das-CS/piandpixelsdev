// Extended Combinational Circuit Library for Pi & Pixels Logic Gate Lab
// Automatically unioned with existing CIRCUIT_PRESETS (zero overwrites).

export const EXTRA_CIRCUIT_PRESETS = [
  {
    "id": "full-adder-2ha",
    "name": "Full Adder (2 Half Adders)",
    "tag": "Arithmetic",
    "category": "Adders & Subtractors",
    "description": "Full Adder built from Half Adder 1 (A, B), Half Adder 2 (S1, Cin), and an OR gate for Cout.",
    "nodes": [
      {
        "id": "fa-a",
        "type": "INPUT",
        "label": "A",
        "value": 1,
        "x": 50,
        "y": 70
      },
      {
        "id": "fa-b",
        "type": "INPUT",
        "label": "B",
        "value": 1,
        "x": 50,
        "y": 160
      },
      {
        "id": "fa-cin",
        "type": "INPUT",
        "label": "Cin",
        "value": 1,
        "x": 50,
        "y": 260
      },
      {
        "id": "fa-xor1",
        "type": "XOR",
        "x": 230,
        "y": 60,
        "inputCount": 2
      },
      {
        "id": "fa-and1",
        "type": "AND",
        "x": 230,
        "y": 160,
        "inputCount": 2
      },
      {
        "id": "fa-xor2",
        "type": "XOR",
        "x": 440,
        "y": 80,
        "inputCount": 2
      },
      {
        "id": "fa-and2",
        "type": "AND",
        "x": 440,
        "y": 190,
        "inputCount": 2
      },
      {
        "id": "fa-or",
        "type": "OR",
        "x": 630,
        "y": 200,
        "inputCount": 2
      },
      {
        "id": "fa-sum",
        "type": "OUTPUT",
        "label": "Sum",
        "x": 810,
        "y": 85
      },
      {
        "id": "fa-cout",
        "type": "OUTPUT",
        "label": "Cout",
        "x": 810,
        "y": 205
      }
    ],
    "wires": [
      {
        "id": "full-adder-2ha-w1",
        "fromNodeId": "fa-a",
        "toNodeId": "fa-xor1",
        "toPin": 0
      },
      {
        "id": "full-adder-2ha-w2",
        "fromNodeId": "fa-b",
        "toNodeId": "fa-xor1",
        "toPin": 1
      },
      {
        "id": "full-adder-2ha-w3",
        "fromNodeId": "fa-a",
        "toNodeId": "fa-and1",
        "toPin": 0
      },
      {
        "id": "full-adder-2ha-w4",
        "fromNodeId": "fa-b",
        "toNodeId": "fa-and1",
        "toPin": 1
      },
      {
        "id": "full-adder-2ha-w5",
        "fromNodeId": "fa-xor1",
        "toNodeId": "fa-xor2",
        "toPin": 0
      },
      {
        "id": "full-adder-2ha-w6",
        "fromNodeId": "fa-cin",
        "toNodeId": "fa-xor2",
        "toPin": 1
      },
      {
        "id": "full-adder-2ha-w7",
        "fromNodeId": "fa-xor1",
        "toNodeId": "fa-and2",
        "toPin": 0
      },
      {
        "id": "full-adder-2ha-w8",
        "fromNodeId": "fa-cin",
        "toNodeId": "fa-and2",
        "toPin": 1
      },
      {
        "id": "full-adder-2ha-w9",
        "fromNodeId": "fa-and2",
        "toNodeId": "fa-or",
        "toPin": 0
      },
      {
        "id": "full-adder-2ha-w10",
        "fromNodeId": "fa-and1",
        "toNodeId": "fa-or",
        "toPin": 1
      },
      {
        "id": "full-adder-2ha-w11",
        "fromNodeId": "fa-xor2",
        "toNodeId": "fa-sum",
        "toPin": 0
      },
      {
        "id": "full-adder-2ha-w12",
        "fromNodeId": "fa-or",
        "toNodeId": "fa-cout",
        "toPin": 0
      }
    ]
  },
  {
    "id": "half-subtractor",
    "name": "Half Subtractor",
    "tag": "Arithmetic",
    "category": "Adders & Subtractors",
    "description": "Subtracts B from A: Difference D = A \u2295 B, Borrow Bout = A' \u00b7 B.",
    "nodes": [
      {
        "id": "hs-a",
        "type": "INPUT",
        "label": "A",
        "value": 0,
        "x": 60,
        "y": 100
      },
      {
        "id": "hs-b",
        "type": "INPUT",
        "label": "B",
        "value": 1,
        "x": 60,
        "y": 220
      },
      {
        "id": "hs-not-a",
        "type": "NOT",
        "x": 240,
        "y": 190
      },
      {
        "id": "hs-xor",
        "type": "XOR",
        "x": 420,
        "y": 90,
        "inputCount": 2
      },
      {
        "id": "hs-and",
        "type": "AND",
        "x": 420,
        "y": 210,
        "inputCount": 2
      },
      {
        "id": "hs-diff",
        "type": "OUTPUT",
        "label": "Diff",
        "x": 620,
        "y": 95
      },
      {
        "id": "hs-bout",
        "type": "OUTPUT",
        "label": "Bout",
        "x": 620,
        "y": 215
      }
    ],
    "wires": [
      {
        "id": "half-subtractor-w1",
        "fromNodeId": "hs-a",
        "toNodeId": "hs-not-a",
        "toPin": 0
      },
      {
        "id": "half-subtractor-w2",
        "fromNodeId": "hs-a",
        "toNodeId": "hs-xor",
        "toPin": 0
      },
      {
        "id": "half-subtractor-w3",
        "fromNodeId": "hs-b",
        "toNodeId": "hs-xor",
        "toPin": 1
      },
      {
        "id": "half-subtractor-w4",
        "fromNodeId": "hs-not-a",
        "toNodeId": "hs-and",
        "toPin": 0
      },
      {
        "id": "half-subtractor-w5",
        "fromNodeId": "hs-b",
        "toNodeId": "hs-and",
        "toPin": 1
      },
      {
        "id": "half-subtractor-w6",
        "fromNodeId": "hs-xor",
        "toNodeId": "hs-diff",
        "toPin": 0
      },
      {
        "id": "half-subtractor-w7",
        "fromNodeId": "hs-and",
        "toNodeId": "hs-bout",
        "toPin": 0
      }
    ]
  },
  {
    "id": "full-subtractor",
    "name": "Full Subtractor",
    "tag": "Arithmetic",
    "category": "Adders & Subtractors",
    "description": "Subtracts B and Bin from A using two Half Subtractors + OR: D = A \u2295 B \u2295 Bin, Bout = A'B + (A\u2295B)'\u00b7Bin.",
    "nodes": [
      {
        "id": "fs-a",
        "type": "INPUT",
        "label": "A",
        "value": 0,
        "x": 50,
        "y": 70
      },
      {
        "id": "fs-b",
        "type": "INPUT",
        "label": "B",
        "value": 1,
        "x": 50,
        "y": 170
      },
      {
        "id": "fs-bin",
        "type": "INPUT",
        "label": "Bin",
        "value": 1,
        "x": 50,
        "y": 290
      },
      {
        "id": "fs-not-a",
        "type": "NOT",
        "x": 210,
        "y": 160
      },
      {
        "id": "fs-xor1",
        "type": "XOR",
        "x": 210,
        "y": 60,
        "inputCount": 2
      },
      {
        "id": "fs-and1",
        "type": "AND",
        "x": 370,
        "y": 170,
        "inputCount": 2
      },
      {
        "id": "fs-not-d1",
        "type": "NOT",
        "x": 370,
        "y": 270
      },
      {
        "id": "fs-xor2",
        "type": "XOR",
        "x": 540,
        "y": 70,
        "inputCount": 2
      },
      {
        "id": "fs-and2",
        "type": "AND",
        "x": 540,
        "y": 270,
        "inputCount": 2
      },
      {
        "id": "fs-or",
        "type": "OR",
        "x": 720,
        "y": 220,
        "inputCount": 2
      },
      {
        "id": "fs-diff",
        "type": "OUTPUT",
        "label": "Diff",
        "x": 890,
        "y": 75
      },
      {
        "id": "fs-bout",
        "type": "OUTPUT",
        "label": "Bout",
        "x": 890,
        "y": 225
      }
    ],
    "wires": [
      {
        "id": "full-subtractor-w1",
        "fromNodeId": "fs-a",
        "toNodeId": "fs-not-a",
        "toPin": 0
      },
      {
        "id": "full-subtractor-w2",
        "fromNodeId": "fs-a",
        "toNodeId": "fs-xor1",
        "toPin": 0
      },
      {
        "id": "full-subtractor-w3",
        "fromNodeId": "fs-b",
        "toNodeId": "fs-xor1",
        "toPin": 1
      },
      {
        "id": "full-subtractor-w4",
        "fromNodeId": "fs-not-a",
        "toNodeId": "fs-and1",
        "toPin": 0
      },
      {
        "id": "full-subtractor-w5",
        "fromNodeId": "fs-b",
        "toNodeId": "fs-and1",
        "toPin": 1
      },
      {
        "id": "full-subtractor-w6",
        "fromNodeId": "fs-xor1",
        "toNodeId": "fs-not-d1",
        "toPin": 0
      },
      {
        "id": "full-subtractor-w7",
        "fromNodeId": "fs-xor1",
        "toNodeId": "fs-xor2",
        "toPin": 0
      },
      {
        "id": "full-subtractor-w8",
        "fromNodeId": "fs-bin",
        "toNodeId": "fs-xor2",
        "toPin": 1
      },
      {
        "id": "full-subtractor-w9",
        "fromNodeId": "fs-not-d1",
        "toNodeId": "fs-and2",
        "toPin": 0
      },
      {
        "id": "full-subtractor-w10",
        "fromNodeId": "fs-bin",
        "toNodeId": "fs-and2",
        "toPin": 1
      },
      {
        "id": "full-subtractor-w11",
        "fromNodeId": "fs-and1",
        "toNodeId": "fs-or",
        "toPin": 0
      },
      {
        "id": "full-subtractor-w12",
        "fromNodeId": "fs-and2",
        "toNodeId": "fs-or",
        "toPin": 1
      },
      {
        "id": "full-subtractor-w13",
        "fromNodeId": "fs-xor2",
        "toNodeId": "fs-diff",
        "toPin": 0
      },
      {
        "id": "full-subtractor-w14",
        "fromNodeId": "fs-or",
        "toNodeId": "fs-bout",
        "toPin": 0
      }
    ]
  },
  {
    "id": "comparator-1bit",
    "name": "1-Bit Magnitude Comparator",
    "tag": "Comparator",
    "category": "Comparators",
    "description": "Compares 1-bit inputs A and B: A>B = A\u00b7B', A=B = A\u2299B, A<B = A'\u00b7B.",
    "nodes": [
      {
        "id": "c1-a",
        "type": "INPUT",
        "label": "A",
        "value": 1,
        "x": 60,
        "y": 110
      },
      {
        "id": "c1-b",
        "type": "INPUT",
        "label": "B",
        "value": 0,
        "x": 60,
        "y": 250
      },
      {
        "id": "c1-not-a",
        "type": "NOT",
        "x": 230,
        "y": 290
      },
      {
        "id": "c1-not-b",
        "type": "NOT",
        "x": 230,
        "y": 80
      },
      {
        "id": "c1-gt",
        "type": "AND",
        "x": 430,
        "y": 70,
        "inputCount": 2
      },
      {
        "id": "c1-eq",
        "type": "XNOR",
        "x": 430,
        "y": 180,
        "inputCount": 2
      },
      {
        "id": "c1-lt",
        "type": "AND",
        "x": 430,
        "y": 290,
        "inputCount": 2
      },
      {
        "id": "c1-out-gt",
        "type": "OUTPUT",
        "label": "A>B",
        "x": 640,
        "y": 75
      },
      {
        "id": "c1-out-eq",
        "type": "OUTPUT",
        "label": "A=B",
        "x": 640,
        "y": 185
      },
      {
        "id": "c1-out-lt",
        "type": "OUTPUT",
        "label": "A<B",
        "x": 640,
        "y": 295
      }
    ],
    "wires": [
      {
        "id": "comparator-1bit-w1",
        "fromNodeId": "c1-a",
        "toNodeId": "c1-not-a",
        "toPin": 0
      },
      {
        "id": "comparator-1bit-w2",
        "fromNodeId": "c1-b",
        "toNodeId": "c1-not-b",
        "toPin": 0
      },
      {
        "id": "comparator-1bit-w3",
        "fromNodeId": "c1-a",
        "toNodeId": "c1-gt",
        "toPin": 0
      },
      {
        "id": "comparator-1bit-w4",
        "fromNodeId": "c1-not-b",
        "toNodeId": "c1-gt",
        "toPin": 1
      },
      {
        "id": "comparator-1bit-w5",
        "fromNodeId": "c1-a",
        "toNodeId": "c1-eq",
        "toPin": 0
      },
      {
        "id": "comparator-1bit-w6",
        "fromNodeId": "c1-b",
        "toNodeId": "c1-eq",
        "toPin": 1
      },
      {
        "id": "comparator-1bit-w7",
        "fromNodeId": "c1-not-a",
        "toNodeId": "c1-lt",
        "toPin": 0
      },
      {
        "id": "comparator-1bit-w8",
        "fromNodeId": "c1-b",
        "toNodeId": "c1-lt",
        "toPin": 1
      },
      {
        "id": "comparator-1bit-w9",
        "fromNodeId": "c1-gt",
        "toNodeId": "c1-out-gt",
        "toPin": 0
      },
      {
        "id": "comparator-1bit-w10",
        "fromNodeId": "c1-eq",
        "toNodeId": "c1-out-eq",
        "toPin": 0
      },
      {
        "id": "comparator-1bit-w11",
        "fromNodeId": "c1-lt",
        "toNodeId": "c1-out-lt",
        "toPin": 0
      }
    ]
  },
  {
    "id": "comparator-2bit",
    "name": "2-Bit Magnitude Comparator",
    "tag": "Comparator",
    "category": "Comparators",
    "description": "Compares 2-bit unsigned numbers A1A0 vs B1B0: Gt = A1B1' + E1\u00b7A0B0', Eq = E1\u00b7E0, Lt = A1'B1 + E1\u00b7A0'B0.",
    "nodes": [
      {
        "id": "c2-a1",
        "type": "INPUT",
        "label": "A1",
        "value": 1,
        "x": 50,
        "y": 60
      },
      {
        "id": "c2-a0",
        "type": "INPUT",
        "label": "A0",
        "value": 0,
        "x": 50,
        "y": 150
      },
      {
        "id": "c2-b1",
        "type": "INPUT",
        "label": "B1",
        "value": 0,
        "x": 50,
        "y": 260
      },
      {
        "id": "c2-b0",
        "type": "INPUT",
        "label": "B0",
        "value": 1,
        "x": 50,
        "y": 350
      },
      {
        "id": "c2-na1",
        "type": "NOT",
        "x": 210,
        "y": 390
      },
      {
        "id": "c2-na0",
        "type": "NOT",
        "x": 210,
        "y": 470
      },
      {
        "id": "c2-nb1",
        "type": "NOT",
        "x": 210,
        "y": 40
      },
      {
        "id": "c2-nb0",
        "type": "NOT",
        "x": 210,
        "y": 120
      },
      {
        "id": "c2-e1",
        "type": "XNOR",
        "x": 210,
        "y": 210,
        "inputCount": 2
      },
      {
        "id": "c2-e0",
        "type": "XNOR",
        "x": 210,
        "y": 300,
        "inputCount": 2
      },
      {
        "id": "c2-gt1",
        "type": "AND",
        "x": 420,
        "y": 40,
        "inputCount": 2
      },
      {
        "id": "c2-gt0",
        "type": "AND",
        "x": 420,
        "y": 130,
        "inputCount": 3
      },
      {
        "id": "c2-eq",
        "type": "AND",
        "x": 420,
        "y": 250,
        "inputCount": 2
      },
      {
        "id": "c2-lt1",
        "type": "AND",
        "x": 420,
        "y": 360,
        "inputCount": 2
      },
      {
        "id": "c2-lt0",
        "type": "AND",
        "x": 420,
        "y": 450,
        "inputCount": 3
      },
      {
        "id": "c2-gt-or",
        "type": "OR",
        "x": 620,
        "y": 80,
        "inputCount": 2
      },
      {
        "id": "c2-lt-or",
        "type": "OR",
        "x": 620,
        "y": 400,
        "inputCount": 2
      },
      {
        "id": "c2-out-gt",
        "type": "OUTPUT",
        "label": "A>B",
        "x": 810,
        "y": 85
      },
      {
        "id": "c2-out-eq",
        "type": "OUTPUT",
        "label": "A=B",
        "x": 810,
        "y": 255
      },
      {
        "id": "c2-out-lt",
        "type": "OUTPUT",
        "label": "A<B",
        "x": 810,
        "y": 405
      }
    ],
    "wires": [
      {
        "id": "comparator-2bit-w1",
        "fromNodeId": "c2-a1",
        "toNodeId": "c2-na1",
        "toPin": 0
      },
      {
        "id": "comparator-2bit-w2",
        "fromNodeId": "c2-a0",
        "toNodeId": "c2-na0",
        "toPin": 0
      },
      {
        "id": "comparator-2bit-w3",
        "fromNodeId": "c2-b1",
        "toNodeId": "c2-nb1",
        "toPin": 0
      },
      {
        "id": "comparator-2bit-w4",
        "fromNodeId": "c2-b0",
        "toNodeId": "c2-nb0",
        "toPin": 0
      },
      {
        "id": "comparator-2bit-w5",
        "fromNodeId": "c2-a1",
        "toNodeId": "c2-e1",
        "toPin": 0
      },
      {
        "id": "comparator-2bit-w6",
        "fromNodeId": "c2-b1",
        "toNodeId": "c2-e1",
        "toPin": 1
      },
      {
        "id": "comparator-2bit-w7",
        "fromNodeId": "c2-a0",
        "toNodeId": "c2-e0",
        "toPin": 0
      },
      {
        "id": "comparator-2bit-w8",
        "fromNodeId": "c2-b0",
        "toNodeId": "c2-e0",
        "toPin": 1
      },
      {
        "id": "comparator-2bit-w9",
        "fromNodeId": "c2-a1",
        "toNodeId": "c2-gt1",
        "toPin": 0
      },
      {
        "id": "comparator-2bit-w10",
        "fromNodeId": "c2-nb1",
        "toNodeId": "c2-gt1",
        "toPin": 1
      },
      {
        "id": "comparator-2bit-w11",
        "fromNodeId": "c2-e1",
        "toNodeId": "c2-gt0",
        "toPin": 0
      },
      {
        "id": "comparator-2bit-w12",
        "fromNodeId": "c2-a0",
        "toNodeId": "c2-gt0",
        "toPin": 1
      },
      {
        "id": "comparator-2bit-w13",
        "fromNodeId": "c2-nb0",
        "toNodeId": "c2-gt0",
        "toPin": 2
      },
      {
        "id": "comparator-2bit-w14",
        "fromNodeId": "c2-e1",
        "toNodeId": "c2-eq",
        "toPin": 0
      },
      {
        "id": "comparator-2bit-w15",
        "fromNodeId": "c2-e0",
        "toNodeId": "c2-eq",
        "toPin": 1
      },
      {
        "id": "comparator-2bit-w16",
        "fromNodeId": "c2-na1",
        "toNodeId": "c2-lt1",
        "toPin": 0
      },
      {
        "id": "comparator-2bit-w17",
        "fromNodeId": "c2-b1",
        "toNodeId": "c2-lt1",
        "toPin": 1
      },
      {
        "id": "comparator-2bit-w18",
        "fromNodeId": "c2-e1",
        "toNodeId": "c2-lt0",
        "toPin": 0
      },
      {
        "id": "comparator-2bit-w19",
        "fromNodeId": "c2-na0",
        "toNodeId": "c2-lt0",
        "toPin": 1
      },
      {
        "id": "comparator-2bit-w20",
        "fromNodeId": "c2-b0",
        "toNodeId": "c2-lt0",
        "toPin": 2
      },
      {
        "id": "comparator-2bit-w21",
        "fromNodeId": "c2-gt1",
        "toNodeId": "c2-gt-or",
        "toPin": 0
      },
      {
        "id": "comparator-2bit-w22",
        "fromNodeId": "c2-gt0",
        "toNodeId": "c2-gt-or",
        "toPin": 1
      },
      {
        "id": "comparator-2bit-w23",
        "fromNodeId": "c2-lt1",
        "toNodeId": "c2-lt-or",
        "toPin": 0
      },
      {
        "id": "comparator-2bit-w24",
        "fromNodeId": "c2-lt0",
        "toNodeId": "c2-lt-or",
        "toPin": 1
      },
      {
        "id": "comparator-2bit-w25",
        "fromNodeId": "c2-gt-or",
        "toNodeId": "c2-out-gt",
        "toPin": 0
      },
      {
        "id": "comparator-2bit-w26",
        "fromNodeId": "c2-eq",
        "toNodeId": "c2-out-eq",
        "toPin": 0
      },
      {
        "id": "comparator-2bit-w27",
        "fromNodeId": "c2-lt-or",
        "toNodeId": "c2-out-lt",
        "toPin": 0
      }
    ]
  },
  {
    "id": "encoder-4to2",
    "name": "4:2 Binary Encoder",
    "tag": "Encoder",
    "category": "Encoders",
    "description": "Encodes 4 one-hot inputs (D0\u2013D3) into 2-bit binary (Y1 = D2+D3, Y0 = D1+D3).",
    "nodes": [
      {
        "id": "e42-d0",
        "type": "INPUT",
        "label": "D0",
        "value": 0,
        "x": 60,
        "y": 60
      },
      {
        "id": "e42-d1",
        "type": "INPUT",
        "label": "D1",
        "value": 0,
        "x": 60,
        "y": 140
      },
      {
        "id": "e42-d2",
        "type": "INPUT",
        "label": "D2",
        "value": 0,
        "x": 60,
        "y": 220
      },
      {
        "id": "e42-d3",
        "type": "INPUT",
        "label": "D3",
        "value": 1,
        "x": 60,
        "y": 300
      },
      {
        "id": "e42-y1",
        "type": "OR",
        "x": 300,
        "y": 100,
        "inputCount": 2
      },
      {
        "id": "e42-y0",
        "type": "OR",
        "x": 300,
        "y": 220,
        "inputCount": 2
      },
      {
        "id": "e42-oy1",
        "type": "OUTPUT",
        "label": "Y1",
        "x": 510,
        "y": 105
      },
      {
        "id": "e42-oy0",
        "type": "OUTPUT",
        "label": "Y0",
        "x": 510,
        "y": 225
      }
    ],
    "wires": [
      {
        "id": "encoder-4to2-w1",
        "fromNodeId": "e42-d2",
        "toNodeId": "e42-y1",
        "toPin": 0
      },
      {
        "id": "encoder-4to2-w2",
        "fromNodeId": "e42-d3",
        "toNodeId": "e42-y1",
        "toPin": 1
      },
      {
        "id": "encoder-4to2-w3",
        "fromNodeId": "e42-d1",
        "toNodeId": "e42-y0",
        "toPin": 0
      },
      {
        "id": "encoder-4to2-w4",
        "fromNodeId": "e42-d3",
        "toNodeId": "e42-y0",
        "toPin": 1
      },
      {
        "id": "encoder-4to2-w5",
        "fromNodeId": "e42-y1",
        "toNodeId": "e42-oy1",
        "toPin": 0
      },
      {
        "id": "encoder-4to2-w6",
        "fromNodeId": "e42-y0",
        "toNodeId": "e42-oy0",
        "toPin": 0
      }
    ]
  },
  {
    "id": "encoder-4to3-priority",
    "name": "4:3 Priority Encoder (Y1, Y0, V)",
    "tag": "4x3 Encoder",
    "category": "Encoders",
    "description": "4-input to 3-output Priority Encoder (D3 highest priority): Y1 = D3+D2, Y0 = D3+D2'\u00b7D1, V = D0+D1+D2+D3.",
    "nodes": [
      {
        "id": "e43-d0",
        "type": "INPUT",
        "label": "D0",
        "value": 0,
        "x": 50,
        "y": 60
      },
      {
        "id": "e43-d1",
        "type": "INPUT",
        "label": "D1",
        "value": 1,
        "x": 50,
        "y": 145
      },
      {
        "id": "e43-d2",
        "type": "INPUT",
        "label": "D2",
        "value": 0,
        "x": 50,
        "y": 230
      },
      {
        "id": "e43-d3",
        "type": "INPUT",
        "label": "D3",
        "value": 1,
        "x": 50,
        "y": 315
      },
      {
        "id": "e43-nd2",
        "type": "NOT",
        "x": 210,
        "y": 190
      },
      {
        "id": "e43-and",
        "type": "AND",
        "x": 370,
        "y": 180,
        "inputCount": 2
      },
      {
        "id": "e43-y1",
        "type": "OR",
        "x": 540,
        "y": 70,
        "inputCount": 2
      },
      {
        "id": "e43-y0",
        "type": "OR",
        "x": 540,
        "y": 180,
        "inputCount": 2
      },
      {
        "id": "e43-v",
        "type": "OR",
        "x": 540,
        "y": 300,
        "inputCount": 4
      },
      {
        "id": "e43-oy1",
        "type": "OUTPUT",
        "label": "Y1",
        "x": 740,
        "y": 75
      },
      {
        "id": "e43-oy0",
        "type": "OUTPUT",
        "label": "Y0",
        "x": 740,
        "y": 185
      },
      {
        "id": "e43-ov",
        "type": "OUTPUT",
        "label": "V",
        "x": 740,
        "y": 320
      }
    ],
    "wires": [
      {
        "id": "encoder-4to3-priority-w1",
        "fromNodeId": "e43-d2",
        "toNodeId": "e43-nd2",
        "toPin": 0
      },
      {
        "id": "encoder-4to3-priority-w2",
        "fromNodeId": "e43-nd2",
        "toNodeId": "e43-and",
        "toPin": 0
      },
      {
        "id": "encoder-4to3-priority-w3",
        "fromNodeId": "e43-d1",
        "toNodeId": "e43-and",
        "toPin": 1
      },
      {
        "id": "encoder-4to3-priority-w4",
        "fromNodeId": "e43-d3",
        "toNodeId": "e43-y1",
        "toPin": 0
      },
      {
        "id": "encoder-4to3-priority-w5",
        "fromNodeId": "e43-d2",
        "toNodeId": "e43-y1",
        "toPin": 1
      },
      {
        "id": "encoder-4to3-priority-w6",
        "fromNodeId": "e43-d3",
        "toNodeId": "e43-y0",
        "toPin": 0
      },
      {
        "id": "encoder-4to3-priority-w7",
        "fromNodeId": "e43-and",
        "toNodeId": "e43-y0",
        "toPin": 1
      },
      {
        "id": "encoder-4to3-priority-w8",
        "fromNodeId": "e43-d0",
        "toNodeId": "e43-v",
        "toPin": 0
      },
      {
        "id": "encoder-4to3-priority-w9",
        "fromNodeId": "e43-d1",
        "toNodeId": "e43-v",
        "toPin": 1
      },
      {
        "id": "encoder-4to3-priority-w10",
        "fromNodeId": "e43-d2",
        "toNodeId": "e43-v",
        "toPin": 2
      },
      {
        "id": "encoder-4to3-priority-w11",
        "fromNodeId": "e43-d3",
        "toNodeId": "e43-v",
        "toPin": 3
      },
      {
        "id": "encoder-4to3-priority-w12",
        "fromNodeId": "e43-y1",
        "toNodeId": "e43-oy1",
        "toPin": 0
      },
      {
        "id": "encoder-4to3-priority-w13",
        "fromNodeId": "e43-y0",
        "toNodeId": "e43-oy0",
        "toPin": 0
      },
      {
        "id": "encoder-4to3-priority-w14",
        "fromNodeId": "e43-v",
        "toNodeId": "e43-ov",
        "toPin": 0
      }
    ]
  },
  {
    "id": "encoder-8to3",
    "name": "8:3 Octal-to-Binary Encoder",
    "tag": "Combinational",
    "category": "Encoders",
    "description": "Encodes 8 octal inputs (D0\u2013D7) into 3-bit binary (Y2, Y1, Y0) using 4-input OR gates.",
    "nodes": [
      {
        "id": "e83-d0",
        "type": "INPUT",
        "label": "D0",
        "value": 0,
        "x": 50,
        "y": 40
      },
      {
        "id": "e83-d1",
        "type": "INPUT",
        "label": "D1",
        "value": 0,
        "x": 50,
        "y": 110
      },
      {
        "id": "e83-d2",
        "type": "INPUT",
        "label": "D2",
        "value": 0,
        "x": 50,
        "y": 180
      },
      {
        "id": "e83-d3",
        "type": "INPUT",
        "label": "D3",
        "value": 0,
        "x": 50,
        "y": 250
      },
      {
        "id": "e83-d4",
        "type": "INPUT",
        "label": "D4",
        "value": 0,
        "x": 50,
        "y": 320
      },
      {
        "id": "e83-d5",
        "type": "INPUT",
        "label": "D5",
        "value": 1,
        "x": 50,
        "y": 390
      },
      {
        "id": "e83-d6",
        "type": "INPUT",
        "label": "D6",
        "value": 0,
        "x": 50,
        "y": 460
      },
      {
        "id": "e83-d7",
        "type": "INPUT",
        "label": "D7",
        "value": 0,
        "x": 50,
        "y": 530
      },
      {
        "id": "e83-y2",
        "type": "OR",
        "x": 340,
        "y": 110,
        "inputCount": 4
      },
      {
        "id": "e83-y1",
        "type": "OR",
        "x": 340,
        "y": 260,
        "inputCount": 4
      },
      {
        "id": "e83-y0",
        "type": "OR",
        "x": 340,
        "y": 410,
        "inputCount": 4
      },
      {
        "id": "e83-oy2",
        "type": "OUTPUT",
        "label": "Y2",
        "x": 580,
        "y": 130
      },
      {
        "id": "e83-oy1",
        "type": "OUTPUT",
        "label": "Y1",
        "x": 580,
        "y": 280
      },
      {
        "id": "e83-oy0",
        "type": "OUTPUT",
        "label": "Y0",
        "x": 580,
        "y": 430
      }
    ],
    "wires": [
      {
        "id": "encoder-8to3-w1",
        "fromNodeId": "e83-d4",
        "toNodeId": "e83-y2",
        "toPin": 0
      },
      {
        "id": "encoder-8to3-w2",
        "fromNodeId": "e83-d5",
        "toNodeId": "e83-y2",
        "toPin": 1
      },
      {
        "id": "encoder-8to3-w3",
        "fromNodeId": "e83-d6",
        "toNodeId": "e83-y2",
        "toPin": 2
      },
      {
        "id": "encoder-8to3-w4",
        "fromNodeId": "e83-d7",
        "toNodeId": "e83-y2",
        "toPin": 3
      },
      {
        "id": "encoder-8to3-w5",
        "fromNodeId": "e83-d2",
        "toNodeId": "e83-y1",
        "toPin": 0
      },
      {
        "id": "encoder-8to3-w6",
        "fromNodeId": "e83-d3",
        "toNodeId": "e83-y1",
        "toPin": 1
      },
      {
        "id": "encoder-8to3-w7",
        "fromNodeId": "e83-d6",
        "toNodeId": "e83-y1",
        "toPin": 2
      },
      {
        "id": "encoder-8to3-w8",
        "fromNodeId": "e83-d7",
        "toNodeId": "e83-y1",
        "toPin": 3
      },
      {
        "id": "encoder-8to3-w9",
        "fromNodeId": "e83-d1",
        "toNodeId": "e83-y0",
        "toPin": 0
      },
      {
        "id": "encoder-8to3-w10",
        "fromNodeId": "e83-d3",
        "toNodeId": "e83-y0",
        "toPin": 1
      },
      {
        "id": "encoder-8to3-w11",
        "fromNodeId": "e83-d5",
        "toNodeId": "e83-y0",
        "toPin": 2
      },
      {
        "id": "encoder-8to3-w12",
        "fromNodeId": "e83-d7",
        "toNodeId": "e83-y0",
        "toPin": 3
      },
      {
        "id": "encoder-8to3-w13",
        "fromNodeId": "e83-y2",
        "toNodeId": "e83-oy2",
        "toPin": 0
      },
      {
        "id": "encoder-8to3-w14",
        "fromNodeId": "e83-y1",
        "toNodeId": "e83-oy1",
        "toPin": 0
      },
      {
        "id": "encoder-8to3-w15",
        "fromNodeId": "e83-y0",
        "toNodeId": "e83-oy0",
        "toPin": 0
      }
    ]
  },
  {
    "id": "encoder-16to4",
    "name": "16:4 Hex-to-Binary Encoder",
    "tag": "Encoder",
    "category": "Encoders",
    "description": "Encodes 16 lines (D0\u2013D15) into 4-bit binary (Y3\u2013Y0) using two-stage 4-input OR trees.",
    "nodes": [
      {
        "id": "e164-d0",
        "type": "INPUT",
        "label": "D0",
        "value": 0,
        "x": 40,
        "y": 30
      },
      {
        "id": "e164-d1",
        "type": "INPUT",
        "label": "D1",
        "value": 0,
        "x": 40,
        "y": 98
      },
      {
        "id": "e164-d2",
        "type": "INPUT",
        "label": "D2",
        "value": 0,
        "x": 40,
        "y": 166
      },
      {
        "id": "e164-d3",
        "type": "INPUT",
        "label": "D3",
        "value": 0,
        "x": 40,
        "y": 234
      },
      {
        "id": "e164-d4",
        "type": "INPUT",
        "label": "D4",
        "value": 0,
        "x": 40,
        "y": 302
      },
      {
        "id": "e164-d5",
        "type": "INPUT",
        "label": "D5",
        "value": 0,
        "x": 40,
        "y": 370
      },
      {
        "id": "e164-d6",
        "type": "INPUT",
        "label": "D6",
        "value": 0,
        "x": 40,
        "y": 438
      },
      {
        "id": "e164-d7",
        "type": "INPUT",
        "label": "D7",
        "value": 0,
        "x": 40,
        "y": 506
      },
      {
        "id": "e164-d8",
        "type": "INPUT",
        "label": "D8",
        "value": 0,
        "x": 40,
        "y": 574
      },
      {
        "id": "e164-d9",
        "type": "INPUT",
        "label": "D9",
        "value": 0,
        "x": 40,
        "y": 642
      },
      {
        "id": "e164-d10",
        "type": "INPUT",
        "label": "D10",
        "value": 0,
        "x": 40,
        "y": 710
      },
      {
        "id": "e164-d11",
        "type": "INPUT",
        "label": "D11",
        "value": 1,
        "x": 40,
        "y": 778
      },
      {
        "id": "e164-d12",
        "type": "INPUT",
        "label": "D12",
        "value": 0,
        "x": 40,
        "y": 846
      },
      {
        "id": "e164-d13",
        "type": "INPUT",
        "label": "D13",
        "value": 0,
        "x": 40,
        "y": 914
      },
      {
        "id": "e164-d14",
        "type": "INPUT",
        "label": "D14",
        "value": 0,
        "x": 40,
        "y": 982
      },
      {
        "id": "e164-d15",
        "type": "INPUT",
        "label": "D15",
        "value": 0,
        "x": 40,
        "y": 1050
      },
      {
        "id": "e164-b3-a",
        "type": "OR",
        "x": 310,
        "y": 60,
        "inputCount": 4
      },
      {
        "id": "e164-b3-b",
        "type": "OR",
        "x": 310,
        "y": 175,
        "inputCount": 4
      },
      {
        "id": "e164-b3-f",
        "type": "OR",
        "x": 530,
        "y": 130,
        "inputCount": 2
      },
      {
        "id": "e164-oy3",
        "type": "OUTPUT",
        "label": "Y3",
        "x": 730,
        "y": 135
      },
      {
        "id": "e164-b2-a",
        "type": "OR",
        "x": 310,
        "y": 320,
        "inputCount": 4
      },
      {
        "id": "e164-b2-b",
        "type": "OR",
        "x": 310,
        "y": 435,
        "inputCount": 4
      },
      {
        "id": "e164-b2-f",
        "type": "OR",
        "x": 530,
        "y": 390,
        "inputCount": 2
      },
      {
        "id": "e164-oy2",
        "type": "OUTPUT",
        "label": "Y2",
        "x": 730,
        "y": 395
      },
      {
        "id": "e164-b1-a",
        "type": "OR",
        "x": 310,
        "y": 580,
        "inputCount": 4
      },
      {
        "id": "e164-b1-b",
        "type": "OR",
        "x": 310,
        "y": 695,
        "inputCount": 4
      },
      {
        "id": "e164-b1-f",
        "type": "OR",
        "x": 530,
        "y": 650,
        "inputCount": 2
      },
      {
        "id": "e164-oy1",
        "type": "OUTPUT",
        "label": "Y1",
        "x": 730,
        "y": 655
      },
      {
        "id": "e164-b0-a",
        "type": "OR",
        "x": 310,
        "y": 840,
        "inputCount": 4
      },
      {
        "id": "e164-b0-b",
        "type": "OR",
        "x": 310,
        "y": 955,
        "inputCount": 4
      },
      {
        "id": "e164-b0-f",
        "type": "OR",
        "x": 530,
        "y": 910,
        "inputCount": 2
      },
      {
        "id": "e164-oy0",
        "type": "OUTPUT",
        "label": "Y0",
        "x": 730,
        "y": 915
      }
    ],
    "wires": [
      {
        "id": "encoder-16to4-w1",
        "fromNodeId": "e164-d8",
        "toNodeId": "e164-b3-a",
        "toPin": 0
      },
      {
        "id": "encoder-16to4-w2",
        "fromNodeId": "e164-d9",
        "toNodeId": "e164-b3-a",
        "toPin": 1
      },
      {
        "id": "encoder-16to4-w3",
        "fromNodeId": "e164-d10",
        "toNodeId": "e164-b3-a",
        "toPin": 2
      },
      {
        "id": "encoder-16to4-w4",
        "fromNodeId": "e164-d11",
        "toNodeId": "e164-b3-a",
        "toPin": 3
      },
      {
        "id": "encoder-16to4-w5",
        "fromNodeId": "e164-d12",
        "toNodeId": "e164-b3-b",
        "toPin": 0
      },
      {
        "id": "encoder-16to4-w6",
        "fromNodeId": "e164-d13",
        "toNodeId": "e164-b3-b",
        "toPin": 1
      },
      {
        "id": "encoder-16to4-w7",
        "fromNodeId": "e164-d14",
        "toNodeId": "e164-b3-b",
        "toPin": 2
      },
      {
        "id": "encoder-16to4-w8",
        "fromNodeId": "e164-d15",
        "toNodeId": "e164-b3-b",
        "toPin": 3
      },
      {
        "id": "encoder-16to4-w9",
        "fromNodeId": "e164-b3-a",
        "toNodeId": "e164-b3-f",
        "toPin": 0
      },
      {
        "id": "encoder-16to4-w10",
        "fromNodeId": "e164-b3-b",
        "toNodeId": "e164-b3-f",
        "toPin": 1
      },
      {
        "id": "encoder-16to4-w11",
        "fromNodeId": "e164-b3-f",
        "toNodeId": "e164-oy3",
        "toPin": 0
      },
      {
        "id": "encoder-16to4-w12",
        "fromNodeId": "e164-d4",
        "toNodeId": "e164-b2-a",
        "toPin": 0
      },
      {
        "id": "encoder-16to4-w13",
        "fromNodeId": "e164-d5",
        "toNodeId": "e164-b2-a",
        "toPin": 1
      },
      {
        "id": "encoder-16to4-w14",
        "fromNodeId": "e164-d6",
        "toNodeId": "e164-b2-a",
        "toPin": 2
      },
      {
        "id": "encoder-16to4-w15",
        "fromNodeId": "e164-d7",
        "toNodeId": "e164-b2-a",
        "toPin": 3
      },
      {
        "id": "encoder-16to4-w16",
        "fromNodeId": "e164-d12",
        "toNodeId": "e164-b2-b",
        "toPin": 0
      },
      {
        "id": "encoder-16to4-w17",
        "fromNodeId": "e164-d13",
        "toNodeId": "e164-b2-b",
        "toPin": 1
      },
      {
        "id": "encoder-16to4-w18",
        "fromNodeId": "e164-d14",
        "toNodeId": "e164-b2-b",
        "toPin": 2
      },
      {
        "id": "encoder-16to4-w19",
        "fromNodeId": "e164-d15",
        "toNodeId": "e164-b2-b",
        "toPin": 3
      },
      {
        "id": "encoder-16to4-w20",
        "fromNodeId": "e164-b2-a",
        "toNodeId": "e164-b2-f",
        "toPin": 0
      },
      {
        "id": "encoder-16to4-w21",
        "fromNodeId": "e164-b2-b",
        "toNodeId": "e164-b2-f",
        "toPin": 1
      },
      {
        "id": "encoder-16to4-w22",
        "fromNodeId": "e164-b2-f",
        "toNodeId": "e164-oy2",
        "toPin": 0
      },
      {
        "id": "encoder-16to4-w23",
        "fromNodeId": "e164-d2",
        "toNodeId": "e164-b1-a",
        "toPin": 0
      },
      {
        "id": "encoder-16to4-w24",
        "fromNodeId": "e164-d3",
        "toNodeId": "e164-b1-a",
        "toPin": 1
      },
      {
        "id": "encoder-16to4-w25",
        "fromNodeId": "e164-d6",
        "toNodeId": "e164-b1-a",
        "toPin": 2
      },
      {
        "id": "encoder-16to4-w26",
        "fromNodeId": "e164-d7",
        "toNodeId": "e164-b1-a",
        "toPin": 3
      },
      {
        "id": "encoder-16to4-w27",
        "fromNodeId": "e164-d10",
        "toNodeId": "e164-b1-b",
        "toPin": 0
      },
      {
        "id": "encoder-16to4-w28",
        "fromNodeId": "e164-d11",
        "toNodeId": "e164-b1-b",
        "toPin": 1
      },
      {
        "id": "encoder-16to4-w29",
        "fromNodeId": "e164-d14",
        "toNodeId": "e164-b1-b",
        "toPin": 2
      },
      {
        "id": "encoder-16to4-w30",
        "fromNodeId": "e164-d15",
        "toNodeId": "e164-b1-b",
        "toPin": 3
      },
      {
        "id": "encoder-16to4-w31",
        "fromNodeId": "e164-b1-a",
        "toNodeId": "e164-b1-f",
        "toPin": 0
      },
      {
        "id": "encoder-16to4-w32",
        "fromNodeId": "e164-b1-b",
        "toNodeId": "e164-b1-f",
        "toPin": 1
      },
      {
        "id": "encoder-16to4-w33",
        "fromNodeId": "e164-b1-f",
        "toNodeId": "e164-oy1",
        "toPin": 0
      },
      {
        "id": "encoder-16to4-w34",
        "fromNodeId": "e164-d1",
        "toNodeId": "e164-b0-a",
        "toPin": 0
      },
      {
        "id": "encoder-16to4-w35",
        "fromNodeId": "e164-d3",
        "toNodeId": "e164-b0-a",
        "toPin": 1
      },
      {
        "id": "encoder-16to4-w36",
        "fromNodeId": "e164-d5",
        "toNodeId": "e164-b0-a",
        "toPin": 2
      },
      {
        "id": "encoder-16to4-w37",
        "fromNodeId": "e164-d7",
        "toNodeId": "e164-b0-a",
        "toPin": 3
      },
      {
        "id": "encoder-16to4-w38",
        "fromNodeId": "e164-d9",
        "toNodeId": "e164-b0-b",
        "toPin": 0
      },
      {
        "id": "encoder-16to4-w39",
        "fromNodeId": "e164-d11",
        "toNodeId": "e164-b0-b",
        "toPin": 1
      },
      {
        "id": "encoder-16to4-w40",
        "fromNodeId": "e164-d13",
        "toNodeId": "e164-b0-b",
        "toPin": 2
      },
      {
        "id": "encoder-16to4-w41",
        "fromNodeId": "e164-d15",
        "toNodeId": "e164-b0-b",
        "toPin": 3
      },
      {
        "id": "encoder-16to4-w42",
        "fromNodeId": "e164-b0-a",
        "toNodeId": "e164-b0-f",
        "toPin": 0
      },
      {
        "id": "encoder-16to4-w43",
        "fromNodeId": "e164-b0-b",
        "toNodeId": "e164-b0-f",
        "toPin": 1
      },
      {
        "id": "encoder-16to4-w44",
        "fromNodeId": "e164-b0-f",
        "toNodeId": "e164-oy0",
        "toPin": 0
      }
    ]
  },
  {
    "id": "decoder-2to4",
    "name": "2:4 Binary Decoder",
    "tag": "Combinational",
    "category": "Decoders",
    "description": "Decodes 2-bit binary input (A, B) into 4 active-HIGH minterm lines (D0\u2013D3).",
    "nodes": [
      {
        "id": "d24-a",
        "type": "INPUT",
        "label": "A",
        "value": 1,
        "x": 50,
        "y": 120
      },
      {
        "id": "d24-b",
        "type": "INPUT",
        "label": "B",
        "value": 0,
        "x": 50,
        "y": 260
      },
      {
        "id": "d24-na",
        "type": "NOT",
        "x": 210,
        "y": 150
      },
      {
        "id": "d24-nb",
        "type": "NOT",
        "x": 210,
        "y": 290
      },
      {
        "id": "d24-g0",
        "type": "AND",
        "x": 430,
        "y": 40,
        "inputCount": 2
      },
      {
        "id": "d24-o0",
        "type": "OUTPUT",
        "label": "D0",
        "x": 640,
        "y": 45
      },
      {
        "id": "d24-g1",
        "type": "AND",
        "x": 430,
        "y": 135,
        "inputCount": 2
      },
      {
        "id": "d24-o1",
        "type": "OUTPUT",
        "label": "D1",
        "x": 640,
        "y": 140
      },
      {
        "id": "d24-g2",
        "type": "AND",
        "x": 430,
        "y": 230,
        "inputCount": 2
      },
      {
        "id": "d24-o2",
        "type": "OUTPUT",
        "label": "D2",
        "x": 640,
        "y": 235
      },
      {
        "id": "d24-g3",
        "type": "AND",
        "x": 430,
        "y": 325,
        "inputCount": 2
      },
      {
        "id": "d24-o3",
        "type": "OUTPUT",
        "label": "D3",
        "x": 640,
        "y": 330
      }
    ],
    "wires": [
      {
        "id": "decoder-2to4-w1",
        "fromNodeId": "d24-a",
        "toNodeId": "d24-na",
        "toPin": 0
      },
      {
        "id": "decoder-2to4-w2",
        "fromNodeId": "d24-b",
        "toNodeId": "d24-nb",
        "toPin": 0
      },
      {
        "id": "decoder-2to4-w3",
        "fromNodeId": "d24-na",
        "toNodeId": "d24-g0",
        "toPin": 0
      },
      {
        "id": "decoder-2to4-w4",
        "fromNodeId": "d24-nb",
        "toNodeId": "d24-g0",
        "toPin": 1
      },
      {
        "id": "decoder-2to4-w5",
        "fromNodeId": "d24-g0",
        "toNodeId": "d24-o0",
        "toPin": 0
      },
      {
        "id": "decoder-2to4-w6",
        "fromNodeId": "d24-na",
        "toNodeId": "d24-g1",
        "toPin": 0
      },
      {
        "id": "decoder-2to4-w7",
        "fromNodeId": "d24-b",
        "toNodeId": "d24-g1",
        "toPin": 1
      },
      {
        "id": "decoder-2to4-w8",
        "fromNodeId": "d24-g1",
        "toNodeId": "d24-o1",
        "toPin": 0
      },
      {
        "id": "decoder-2to4-w9",
        "fromNodeId": "d24-a",
        "toNodeId": "d24-g2",
        "toPin": 0
      },
      {
        "id": "decoder-2to4-w10",
        "fromNodeId": "d24-nb",
        "toNodeId": "d24-g2",
        "toPin": 1
      },
      {
        "id": "decoder-2to4-w11",
        "fromNodeId": "d24-g2",
        "toNodeId": "d24-o2",
        "toPin": 0
      },
      {
        "id": "decoder-2to4-w12",
        "fromNodeId": "d24-a",
        "toNodeId": "d24-g3",
        "toPin": 0
      },
      {
        "id": "decoder-2to4-w13",
        "fromNodeId": "d24-b",
        "toNodeId": "d24-g3",
        "toPin": 1
      },
      {
        "id": "decoder-2to4-w14",
        "fromNodeId": "d24-g3",
        "toNodeId": "d24-o3",
        "toPin": 0
      }
    ]
  },
  {
    "id": "decoder-3to8",
    "name": "3:8 Binary-to-Octal Decoder",
    "tag": "Combinational",
    "category": "Decoders",
    "description": "Decodes 3-bit binary input (A, B, C) into 8 active-HIGH outputs (D0\u2013D7) using 3-input AND gates.",
    "nodes": [
      {
        "id": "d38-a",
        "type": "INPUT",
        "label": "A",
        "value": 1,
        "x": 50,
        "y": 140
      },
      {
        "id": "d38-b",
        "type": "INPUT",
        "label": "B",
        "value": 0,
        "x": 50,
        "y": 320
      },
      {
        "id": "d38-c",
        "type": "INPUT",
        "label": "C",
        "value": 1,
        "x": 50,
        "y": 500
      },
      {
        "id": "d38-na",
        "type": "NOT",
        "x": 210,
        "y": 170
      },
      {
        "id": "d38-nb",
        "type": "NOT",
        "x": 210,
        "y": 350
      },
      {
        "id": "d38-nc",
        "type": "NOT",
        "x": 210,
        "y": 530
      },
      {
        "id": "d38-g0",
        "type": "AND",
        "x": 450,
        "y": 30,
        "inputCount": 3
      },
      {
        "id": "d38-o0",
        "type": "OUTPUT",
        "label": "D0",
        "x": 670,
        "y": 42
      },
      {
        "id": "d38-g1",
        "type": "AND",
        "x": 450,
        "y": 125,
        "inputCount": 3
      },
      {
        "id": "d38-o1",
        "type": "OUTPUT",
        "label": "D1",
        "x": 670,
        "y": 137
      },
      {
        "id": "d38-g2",
        "type": "AND",
        "x": 450,
        "y": 220,
        "inputCount": 3
      },
      {
        "id": "d38-o2",
        "type": "OUTPUT",
        "label": "D2",
        "x": 670,
        "y": 232
      },
      {
        "id": "d38-g3",
        "type": "AND",
        "x": 450,
        "y": 315,
        "inputCount": 3
      },
      {
        "id": "d38-o3",
        "type": "OUTPUT",
        "label": "D3",
        "x": 670,
        "y": 327
      },
      {
        "id": "d38-g4",
        "type": "AND",
        "x": 450,
        "y": 410,
        "inputCount": 3
      },
      {
        "id": "d38-o4",
        "type": "OUTPUT",
        "label": "D4",
        "x": 670,
        "y": 422
      },
      {
        "id": "d38-g5",
        "type": "AND",
        "x": 450,
        "y": 505,
        "inputCount": 3
      },
      {
        "id": "d38-o5",
        "type": "OUTPUT",
        "label": "D5",
        "x": 670,
        "y": 517
      },
      {
        "id": "d38-g6",
        "type": "AND",
        "x": 450,
        "y": 600,
        "inputCount": 3
      },
      {
        "id": "d38-o6",
        "type": "OUTPUT",
        "label": "D6",
        "x": 670,
        "y": 612
      },
      {
        "id": "d38-g7",
        "type": "AND",
        "x": 450,
        "y": 695,
        "inputCount": 3
      },
      {
        "id": "d38-o7",
        "type": "OUTPUT",
        "label": "D7",
        "x": 670,
        "y": 707
      }
    ],
    "wires": [
      {
        "id": "decoder-3to8-w1",
        "fromNodeId": "d38-a",
        "toNodeId": "d38-na",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w2",
        "fromNodeId": "d38-b",
        "toNodeId": "d38-nb",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w3",
        "fromNodeId": "d38-c",
        "toNodeId": "d38-nc",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w4",
        "fromNodeId": "d38-na",
        "toNodeId": "d38-g0",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w5",
        "fromNodeId": "d38-nb",
        "toNodeId": "d38-g0",
        "toPin": 1
      },
      {
        "id": "decoder-3to8-w6",
        "fromNodeId": "d38-nc",
        "toNodeId": "d38-g0",
        "toPin": 2
      },
      {
        "id": "decoder-3to8-w7",
        "fromNodeId": "d38-g0",
        "toNodeId": "d38-o0",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w8",
        "fromNodeId": "d38-na",
        "toNodeId": "d38-g1",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w9",
        "fromNodeId": "d38-nb",
        "toNodeId": "d38-g1",
        "toPin": 1
      },
      {
        "id": "decoder-3to8-w10",
        "fromNodeId": "d38-c",
        "toNodeId": "d38-g1",
        "toPin": 2
      },
      {
        "id": "decoder-3to8-w11",
        "fromNodeId": "d38-g1",
        "toNodeId": "d38-o1",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w12",
        "fromNodeId": "d38-na",
        "toNodeId": "d38-g2",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w13",
        "fromNodeId": "d38-b",
        "toNodeId": "d38-g2",
        "toPin": 1
      },
      {
        "id": "decoder-3to8-w14",
        "fromNodeId": "d38-nc",
        "toNodeId": "d38-g2",
        "toPin": 2
      },
      {
        "id": "decoder-3to8-w15",
        "fromNodeId": "d38-g2",
        "toNodeId": "d38-o2",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w16",
        "fromNodeId": "d38-na",
        "toNodeId": "d38-g3",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w17",
        "fromNodeId": "d38-b",
        "toNodeId": "d38-g3",
        "toPin": 1
      },
      {
        "id": "decoder-3to8-w18",
        "fromNodeId": "d38-c",
        "toNodeId": "d38-g3",
        "toPin": 2
      },
      {
        "id": "decoder-3to8-w19",
        "fromNodeId": "d38-g3",
        "toNodeId": "d38-o3",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w20",
        "fromNodeId": "d38-a",
        "toNodeId": "d38-g4",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w21",
        "fromNodeId": "d38-nb",
        "toNodeId": "d38-g4",
        "toPin": 1
      },
      {
        "id": "decoder-3to8-w22",
        "fromNodeId": "d38-nc",
        "toNodeId": "d38-g4",
        "toPin": 2
      },
      {
        "id": "decoder-3to8-w23",
        "fromNodeId": "d38-g4",
        "toNodeId": "d38-o4",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w24",
        "fromNodeId": "d38-a",
        "toNodeId": "d38-g5",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w25",
        "fromNodeId": "d38-nb",
        "toNodeId": "d38-g5",
        "toPin": 1
      },
      {
        "id": "decoder-3to8-w26",
        "fromNodeId": "d38-c",
        "toNodeId": "d38-g5",
        "toPin": 2
      },
      {
        "id": "decoder-3to8-w27",
        "fromNodeId": "d38-g5",
        "toNodeId": "d38-o5",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w28",
        "fromNodeId": "d38-a",
        "toNodeId": "d38-g6",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w29",
        "fromNodeId": "d38-b",
        "toNodeId": "d38-g6",
        "toPin": 1
      },
      {
        "id": "decoder-3to8-w30",
        "fromNodeId": "d38-nc",
        "toNodeId": "d38-g6",
        "toPin": 2
      },
      {
        "id": "decoder-3to8-w31",
        "fromNodeId": "d38-g6",
        "toNodeId": "d38-o6",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w32",
        "fromNodeId": "d38-a",
        "toNodeId": "d38-g7",
        "toPin": 0
      },
      {
        "id": "decoder-3to8-w33",
        "fromNodeId": "d38-b",
        "toNodeId": "d38-g7",
        "toPin": 1
      },
      {
        "id": "decoder-3to8-w34",
        "fromNodeId": "d38-c",
        "toNodeId": "d38-g7",
        "toPin": 2
      },
      {
        "id": "decoder-3to8-w35",
        "fromNodeId": "d38-g7",
        "toNodeId": "d38-o7",
        "toPin": 0
      }
    ]
  },
  {
    "id": "decoder-4to16",
    "name": "4:16 Binary-to-Hex Decoder",
    "tag": "Decoder",
    "category": "Decoders",
    "description": "Decodes 4-bit binary input (A, B, C, D) into 16 outputs (D0\u2013D15) using 4-input AND gates.",
    "nodes": [
      {
        "id": "d416-a",
        "type": "INPUT",
        "label": "A",
        "value": 1,
        "x": 50,
        "y": 200
      },
      {
        "id": "d416-na",
        "type": "NOT",
        "x": 210,
        "y": 230
      },
      {
        "id": "d416-b",
        "type": "INPUT",
        "label": "B",
        "value": 0,
        "x": 50,
        "y": 560
      },
      {
        "id": "d416-nb",
        "type": "NOT",
        "x": 210,
        "y": 590
      },
      {
        "id": "d416-c",
        "type": "INPUT",
        "label": "C",
        "value": 1,
        "x": 50,
        "y": 920
      },
      {
        "id": "d416-nc",
        "type": "NOT",
        "x": 210,
        "y": 950
      },
      {
        "id": "d416-d",
        "type": "INPUT",
        "label": "D",
        "value": 0,
        "x": 50,
        "y": 1280
      },
      {
        "id": "d416-nd",
        "type": "NOT",
        "x": 210,
        "y": 1310
      },
      {
        "id": "d416-g0",
        "type": "AND",
        "x": 480,
        "y": 30,
        "inputCount": 4
      },
      {
        "id": "d416-o0",
        "type": "OUTPUT",
        "label": "D0",
        "x": 720,
        "y": 52
      },
      {
        "id": "d416-g1",
        "type": "AND",
        "x": 480,
        "y": 142,
        "inputCount": 4
      },
      {
        "id": "d416-o1",
        "type": "OUTPUT",
        "label": "D1",
        "x": 720,
        "y": 164
      },
      {
        "id": "d416-g2",
        "type": "AND",
        "x": 480,
        "y": 254,
        "inputCount": 4
      },
      {
        "id": "d416-o2",
        "type": "OUTPUT",
        "label": "D2",
        "x": 720,
        "y": 276
      },
      {
        "id": "d416-g3",
        "type": "AND",
        "x": 480,
        "y": 366,
        "inputCount": 4
      },
      {
        "id": "d416-o3",
        "type": "OUTPUT",
        "label": "D3",
        "x": 720,
        "y": 388
      },
      {
        "id": "d416-g4",
        "type": "AND",
        "x": 480,
        "y": 478,
        "inputCount": 4
      },
      {
        "id": "d416-o4",
        "type": "OUTPUT",
        "label": "D4",
        "x": 720,
        "y": 500
      },
      {
        "id": "d416-g5",
        "type": "AND",
        "x": 480,
        "y": 590,
        "inputCount": 4
      },
      {
        "id": "d416-o5",
        "type": "OUTPUT",
        "label": "D5",
        "x": 720,
        "y": 612
      },
      {
        "id": "d416-g6",
        "type": "AND",
        "x": 480,
        "y": 702,
        "inputCount": 4
      },
      {
        "id": "d416-o6",
        "type": "OUTPUT",
        "label": "D6",
        "x": 720,
        "y": 724
      },
      {
        "id": "d416-g7",
        "type": "AND",
        "x": 480,
        "y": 814,
        "inputCount": 4
      },
      {
        "id": "d416-o7",
        "type": "OUTPUT",
        "label": "D7",
        "x": 720,
        "y": 836
      },
      {
        "id": "d416-g8",
        "type": "AND",
        "x": 480,
        "y": 926,
        "inputCount": 4
      },
      {
        "id": "d416-o8",
        "type": "OUTPUT",
        "label": "D8",
        "x": 720,
        "y": 948
      },
      {
        "id": "d416-g9",
        "type": "AND",
        "x": 480,
        "y": 1038,
        "inputCount": 4
      },
      {
        "id": "d416-o9",
        "type": "OUTPUT",
        "label": "D9",
        "x": 720,
        "y": 1060
      },
      {
        "id": "d416-g10",
        "type": "AND",
        "x": 480,
        "y": 1150,
        "inputCount": 4
      },
      {
        "id": "d416-o10",
        "type": "OUTPUT",
        "label": "D10",
        "x": 720,
        "y": 1172
      },
      {
        "id": "d416-g11",
        "type": "AND",
        "x": 480,
        "y": 1262,
        "inputCount": 4
      },
      {
        "id": "d416-o11",
        "type": "OUTPUT",
        "label": "D11",
        "x": 720,
        "y": 1284
      },
      {
        "id": "d416-g12",
        "type": "AND",
        "x": 480,
        "y": 1374,
        "inputCount": 4
      },
      {
        "id": "d416-o12",
        "type": "OUTPUT",
        "label": "D12",
        "x": 720,
        "y": 1396
      },
      {
        "id": "d416-g13",
        "type": "AND",
        "x": 480,
        "y": 1486,
        "inputCount": 4
      },
      {
        "id": "d416-o13",
        "type": "OUTPUT",
        "label": "D13",
        "x": 720,
        "y": 1508
      },
      {
        "id": "d416-g14",
        "type": "AND",
        "x": 480,
        "y": 1598,
        "inputCount": 4
      },
      {
        "id": "d416-o14",
        "type": "OUTPUT",
        "label": "D14",
        "x": 720,
        "y": 1620
      },
      {
        "id": "d416-g15",
        "type": "AND",
        "x": 480,
        "y": 1710,
        "inputCount": 4
      },
      {
        "id": "d416-o15",
        "type": "OUTPUT",
        "label": "D15",
        "x": 720,
        "y": 1732
      }
    ],
    "wires": [
      {
        "id": "decoder-4to16-w1",
        "fromNodeId": "d416-a",
        "toNodeId": "d416-na",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w2",
        "fromNodeId": "d416-b",
        "toNodeId": "d416-nb",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w3",
        "fromNodeId": "d416-c",
        "toNodeId": "d416-nc",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w4",
        "fromNodeId": "d416-d",
        "toNodeId": "d416-nd",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w5",
        "fromNodeId": "d416-na",
        "toNodeId": "d416-g0",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w6",
        "fromNodeId": "d416-nb",
        "toNodeId": "d416-g0",
        "toPin": 1
      },
      {
        "id": "decoder-4to16-w7",
        "fromNodeId": "d416-nc",
        "toNodeId": "d416-g0",
        "toPin": 2
      },
      {
        "id": "decoder-4to16-w8",
        "fromNodeId": "d416-nd",
        "toNodeId": "d416-g0",
        "toPin": 3
      },
      {
        "id": "decoder-4to16-w9",
        "fromNodeId": "d416-g0",
        "toNodeId": "d416-o0",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w10",
        "fromNodeId": "d416-na",
        "toNodeId": "d416-g1",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w11",
        "fromNodeId": "d416-nb",
        "toNodeId": "d416-g1",
        "toPin": 1
      },
      {
        "id": "decoder-4to16-w12",
        "fromNodeId": "d416-nc",
        "toNodeId": "d416-g1",
        "toPin": 2
      },
      {
        "id": "decoder-4to16-w13",
        "fromNodeId": "d416-d",
        "toNodeId": "d416-g1",
        "toPin": 3
      },
      {
        "id": "decoder-4to16-w14",
        "fromNodeId": "d416-g1",
        "toNodeId": "d416-o1",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w15",
        "fromNodeId": "d416-na",
        "toNodeId": "d416-g2",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w16",
        "fromNodeId": "d416-nb",
        "toNodeId": "d416-g2",
        "toPin": 1
      },
      {
        "id": "decoder-4to16-w17",
        "fromNodeId": "d416-c",
        "toNodeId": "d416-g2",
        "toPin": 2
      },
      {
        "id": "decoder-4to16-w18",
        "fromNodeId": "d416-nd",
        "toNodeId": "d416-g2",
        "toPin": 3
      },
      {
        "id": "decoder-4to16-w19",
        "fromNodeId": "d416-g2",
        "toNodeId": "d416-o2",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w20",
        "fromNodeId": "d416-na",
        "toNodeId": "d416-g3",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w21",
        "fromNodeId": "d416-nb",
        "toNodeId": "d416-g3",
        "toPin": 1
      },
      {
        "id": "decoder-4to16-w22",
        "fromNodeId": "d416-c",
        "toNodeId": "d416-g3",
        "toPin": 2
      },
      {
        "id": "decoder-4to16-w23",
        "fromNodeId": "d416-d",
        "toNodeId": "d416-g3",
        "toPin": 3
      },
      {
        "id": "decoder-4to16-w24",
        "fromNodeId": "d416-g3",
        "toNodeId": "d416-o3",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w25",
        "fromNodeId": "d416-na",
        "toNodeId": "d416-g4",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w26",
        "fromNodeId": "d416-b",
        "toNodeId": "d416-g4",
        "toPin": 1
      },
      {
        "id": "decoder-4to16-w27",
        "fromNodeId": "d416-nc",
        "toNodeId": "d416-g4",
        "toPin": 2
      },
      {
        "id": "decoder-4to16-w28",
        "fromNodeId": "d416-nd",
        "toNodeId": "d416-g4",
        "toPin": 3
      },
      {
        "id": "decoder-4to16-w29",
        "fromNodeId": "d416-g4",
        "toNodeId": "d416-o4",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w30",
        "fromNodeId": "d416-na",
        "toNodeId": "d416-g5",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w31",
        "fromNodeId": "d416-b",
        "toNodeId": "d416-g5",
        "toPin": 1
      },
      {
        "id": "decoder-4to16-w32",
        "fromNodeId": "d416-nc",
        "toNodeId": "d416-g5",
        "toPin": 2
      },
      {
        "id": "decoder-4to16-w33",
        "fromNodeId": "d416-d",
        "toNodeId": "d416-g5",
        "toPin": 3
      },
      {
        "id": "decoder-4to16-w34",
        "fromNodeId": "d416-g5",
        "toNodeId": "d416-o5",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w35",
        "fromNodeId": "d416-na",
        "toNodeId": "d416-g6",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w36",
        "fromNodeId": "d416-b",
        "toNodeId": "d416-g6",
        "toPin": 1
      },
      {
        "id": "decoder-4to16-w37",
        "fromNodeId": "d416-c",
        "toNodeId": "d416-g6",
        "toPin": 2
      },
      {
        "id": "decoder-4to16-w38",
        "fromNodeId": "d416-nd",
        "toNodeId": "d416-g6",
        "toPin": 3
      },
      {
        "id": "decoder-4to16-w39",
        "fromNodeId": "d416-g6",
        "toNodeId": "d416-o6",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w40",
        "fromNodeId": "d416-na",
        "toNodeId": "d416-g7",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w41",
        "fromNodeId": "d416-b",
        "toNodeId": "d416-g7",
        "toPin": 1
      },
      {
        "id": "decoder-4to16-w42",
        "fromNodeId": "d416-c",
        "toNodeId": "d416-g7",
        "toPin": 2
      },
      {
        "id": "decoder-4to16-w43",
        "fromNodeId": "d416-d",
        "toNodeId": "d416-g7",
        "toPin": 3
      },
      {
        "id": "decoder-4to16-w44",
        "fromNodeId": "d416-g7",
        "toNodeId": "d416-o7",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w45",
        "fromNodeId": "d416-a",
        "toNodeId": "d416-g8",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w46",
        "fromNodeId": "d416-nb",
        "toNodeId": "d416-g8",
        "toPin": 1
      },
      {
        "id": "decoder-4to16-w47",
        "fromNodeId": "d416-nc",
        "toNodeId": "d416-g8",
        "toPin": 2
      },
      {
        "id": "decoder-4to16-w48",
        "fromNodeId": "d416-nd",
        "toNodeId": "d416-g8",
        "toPin": 3
      },
      {
        "id": "decoder-4to16-w49",
        "fromNodeId": "d416-g8",
        "toNodeId": "d416-o8",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w50",
        "fromNodeId": "d416-a",
        "toNodeId": "d416-g9",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w51",
        "fromNodeId": "d416-nb",
        "toNodeId": "d416-g9",
        "toPin": 1
      },
      {
        "id": "decoder-4to16-w52",
        "fromNodeId": "d416-nc",
        "toNodeId": "d416-g9",
        "toPin": 2
      },
      {
        "id": "decoder-4to16-w53",
        "fromNodeId": "d416-d",
        "toNodeId": "d416-g9",
        "toPin": 3
      },
      {
        "id": "decoder-4to16-w54",
        "fromNodeId": "d416-g9",
        "toNodeId": "d416-o9",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w55",
        "fromNodeId": "d416-a",
        "toNodeId": "d416-g10",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w56",
        "fromNodeId": "d416-nb",
        "toNodeId": "d416-g10",
        "toPin": 1
      },
      {
        "id": "decoder-4to16-w57",
        "fromNodeId": "d416-c",
        "toNodeId": "d416-g10",
        "toPin": 2
      },
      {
        "id": "decoder-4to16-w58",
        "fromNodeId": "d416-nd",
        "toNodeId": "d416-g10",
        "toPin": 3
      },
      {
        "id": "decoder-4to16-w59",
        "fromNodeId": "d416-g10",
        "toNodeId": "d416-o10",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w60",
        "fromNodeId": "d416-a",
        "toNodeId": "d416-g11",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w61",
        "fromNodeId": "d416-nb",
        "toNodeId": "d416-g11",
        "toPin": 1
      },
      {
        "id": "decoder-4to16-w62",
        "fromNodeId": "d416-c",
        "toNodeId": "d416-g11",
        "toPin": 2
      },
      {
        "id": "decoder-4to16-w63",
        "fromNodeId": "d416-d",
        "toNodeId": "d416-g11",
        "toPin": 3
      },
      {
        "id": "decoder-4to16-w64",
        "fromNodeId": "d416-g11",
        "toNodeId": "d416-o11",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w65",
        "fromNodeId": "d416-a",
        "toNodeId": "d416-g12",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w66",
        "fromNodeId": "d416-b",
        "toNodeId": "d416-g12",
        "toPin": 1
      },
      {
        "id": "decoder-4to16-w67",
        "fromNodeId": "d416-nc",
        "toNodeId": "d416-g12",
        "toPin": 2
      },
      {
        "id": "decoder-4to16-w68",
        "fromNodeId": "d416-nd",
        "toNodeId": "d416-g12",
        "toPin": 3
      },
      {
        "id": "decoder-4to16-w69",
        "fromNodeId": "d416-g12",
        "toNodeId": "d416-o12",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w70",
        "fromNodeId": "d416-a",
        "toNodeId": "d416-g13",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w71",
        "fromNodeId": "d416-b",
        "toNodeId": "d416-g13",
        "toPin": 1
      },
      {
        "id": "decoder-4to16-w72",
        "fromNodeId": "d416-nc",
        "toNodeId": "d416-g13",
        "toPin": 2
      },
      {
        "id": "decoder-4to16-w73",
        "fromNodeId": "d416-d",
        "toNodeId": "d416-g13",
        "toPin": 3
      },
      {
        "id": "decoder-4to16-w74",
        "fromNodeId": "d416-g13",
        "toNodeId": "d416-o13",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w75",
        "fromNodeId": "d416-a",
        "toNodeId": "d416-g14",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w76",
        "fromNodeId": "d416-b",
        "toNodeId": "d416-g14",
        "toPin": 1
      },
      {
        "id": "decoder-4to16-w77",
        "fromNodeId": "d416-c",
        "toNodeId": "d416-g14",
        "toPin": 2
      },
      {
        "id": "decoder-4to16-w78",
        "fromNodeId": "d416-nd",
        "toNodeId": "d416-g14",
        "toPin": 3
      },
      {
        "id": "decoder-4to16-w79",
        "fromNodeId": "d416-g14",
        "toNodeId": "d416-o14",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w80",
        "fromNodeId": "d416-a",
        "toNodeId": "d416-g15",
        "toPin": 0
      },
      {
        "id": "decoder-4to16-w81",
        "fromNodeId": "d416-b",
        "toNodeId": "d416-g15",
        "toPin": 1
      },
      {
        "id": "decoder-4to16-w82",
        "fromNodeId": "d416-c",
        "toNodeId": "d416-g15",
        "toPin": 2
      },
      {
        "id": "decoder-4to16-w83",
        "fromNodeId": "d416-d",
        "toNodeId": "d416-g15",
        "toPin": 3
      },
      {
        "id": "decoder-4to16-w84",
        "fromNodeId": "d416-g15",
        "toNodeId": "d416-o15",
        "toPin": 0
      }
    ]
  },
  {
    "id": "mux-4to1",
    "name": "4:1 Multiplexer (MUX)",
    "tag": "Combinational",
    "category": "Multiplexers (MUX)",
    "description": "Selects 1 of 4 data lines (I0\u2013I3) via select lines (S1, S0) using 3-input AND gates + 4-input OR.",
    "nodes": [
      {
        "id": "m4-s1",
        "type": "INPUT",
        "label": "S1",
        "value": 1,
        "x": 50,
        "y": 40
      },
      {
        "id": "m4-s0",
        "type": "INPUT",
        "label": "S0",
        "value": 0,
        "x": 50,
        "y": 115
      },
      {
        "id": "m4-i0",
        "type": "INPUT",
        "label": "I0",
        "value": 0,
        "x": 50,
        "y": 210
      },
      {
        "id": "m4-i1",
        "type": "INPUT",
        "label": "I1",
        "value": 0,
        "x": 50,
        "y": 295
      },
      {
        "id": "m4-i2",
        "type": "INPUT",
        "label": "I2",
        "value": 1,
        "x": 50,
        "y": 380
      },
      {
        "id": "m4-i3",
        "type": "INPUT",
        "label": "I3",
        "value": 0,
        "x": 50,
        "y": 465
      },
      {
        "id": "m4-ns1",
        "type": "NOT",
        "x": 220,
        "y": 40
      },
      {
        "id": "m4-ns0",
        "type": "NOT",
        "x": 220,
        "y": 115
      },
      {
        "id": "m4-a0",
        "type": "AND",
        "x": 430,
        "y": 80,
        "inputCount": 3
      },
      {
        "id": "m4-a1",
        "type": "AND",
        "x": 430,
        "y": 185,
        "inputCount": 3
      },
      {
        "id": "m4-a2",
        "type": "AND",
        "x": 430,
        "y": 290,
        "inputCount": 3
      },
      {
        "id": "m4-a3",
        "type": "AND",
        "x": 430,
        "y": 395,
        "inputCount": 3
      },
      {
        "id": "m4-or",
        "type": "OR",
        "x": 660,
        "y": 225,
        "inputCount": 4
      },
      {
        "id": "m4-y",
        "type": "OUTPUT",
        "label": "Y",
        "x": 860,
        "y": 247
      }
    ],
    "wires": [
      {
        "id": "mux-4to1-w1",
        "fromNodeId": "m4-s1",
        "toNodeId": "m4-ns1",
        "toPin": 0
      },
      {
        "id": "mux-4to1-w2",
        "fromNodeId": "m4-s0",
        "toNodeId": "m4-ns0",
        "toPin": 0
      },
      {
        "id": "mux-4to1-w3",
        "fromNodeId": "m4-ns1",
        "toNodeId": "m4-a0",
        "toPin": 0
      },
      {
        "id": "mux-4to1-w4",
        "fromNodeId": "m4-ns0",
        "toNodeId": "m4-a0",
        "toPin": 1
      },
      {
        "id": "mux-4to1-w5",
        "fromNodeId": "m4-i0",
        "toNodeId": "m4-a0",
        "toPin": 2
      },
      {
        "id": "mux-4to1-w6",
        "fromNodeId": "m4-ns1",
        "toNodeId": "m4-a1",
        "toPin": 0
      },
      {
        "id": "mux-4to1-w7",
        "fromNodeId": "m4-s0",
        "toNodeId": "m4-a1",
        "toPin": 1
      },
      {
        "id": "mux-4to1-w8",
        "fromNodeId": "m4-i1",
        "toNodeId": "m4-a1",
        "toPin": 2
      },
      {
        "id": "mux-4to1-w9",
        "fromNodeId": "m4-s1",
        "toNodeId": "m4-a2",
        "toPin": 0
      },
      {
        "id": "mux-4to1-w10",
        "fromNodeId": "m4-ns0",
        "toNodeId": "m4-a2",
        "toPin": 1
      },
      {
        "id": "mux-4to1-w11",
        "fromNodeId": "m4-i2",
        "toNodeId": "m4-a2",
        "toPin": 2
      },
      {
        "id": "mux-4to1-w12",
        "fromNodeId": "m4-s1",
        "toNodeId": "m4-a3",
        "toPin": 0
      },
      {
        "id": "mux-4to1-w13",
        "fromNodeId": "m4-s0",
        "toNodeId": "m4-a3",
        "toPin": 1
      },
      {
        "id": "mux-4to1-w14",
        "fromNodeId": "m4-i3",
        "toNodeId": "m4-a3",
        "toPin": 2
      },
      {
        "id": "mux-4to1-w15",
        "fromNodeId": "m4-a0",
        "toNodeId": "m4-or",
        "toPin": 0
      },
      {
        "id": "mux-4to1-w16",
        "fromNodeId": "m4-a1",
        "toNodeId": "m4-or",
        "toPin": 1
      },
      {
        "id": "mux-4to1-w17",
        "fromNodeId": "m4-a2",
        "toNodeId": "m4-or",
        "toPin": 2
      },
      {
        "id": "mux-4to1-w18",
        "fromNodeId": "m4-a3",
        "toNodeId": "m4-or",
        "toPin": 3
      },
      {
        "id": "mux-4to1-w19",
        "fromNodeId": "m4-or",
        "toNodeId": "m4-y",
        "toPin": 0
      }
    ]
  },
  {
    "id": "mux-8to1",
    "name": "8:1 Multiplexer (MUX)",
    "tag": "Combinational",
    "category": "Multiplexers (MUX)",
    "description": "Selects 1 of 8 data lines (I0\u2013I7) via select lines (S2, S1, S0) using 4-input AND gates + OR tree.",
    "nodes": [
      {
        "id": "m8-s2",
        "type": "INPUT",
        "label": "S2",
        "value": 1,
        "x": 50,
        "y": 30
      },
      {
        "id": "m8-s1",
        "type": "INPUT",
        "label": "S1",
        "value": 0,
        "x": 50,
        "y": 100
      },
      {
        "id": "m8-s0",
        "type": "INPUT",
        "label": "S0",
        "value": 1,
        "x": 50,
        "y": 170
      },
      {
        "id": "m8-i0",
        "type": "INPUT",
        "label": "I0",
        "value": 0,
        "x": 50,
        "y": 270
      },
      {
        "id": "m8-i1",
        "type": "INPUT",
        "label": "I1",
        "value": 0,
        "x": 50,
        "y": 355
      },
      {
        "id": "m8-i2",
        "type": "INPUT",
        "label": "I2",
        "value": 0,
        "x": 50,
        "y": 440
      },
      {
        "id": "m8-i3",
        "type": "INPUT",
        "label": "I3",
        "value": 0,
        "x": 50,
        "y": 525
      },
      {
        "id": "m8-i4",
        "type": "INPUT",
        "label": "I4",
        "value": 0,
        "x": 50,
        "y": 610
      },
      {
        "id": "m8-i5",
        "type": "INPUT",
        "label": "I5",
        "value": 1,
        "x": 50,
        "y": 695
      },
      {
        "id": "m8-i6",
        "type": "INPUT",
        "label": "I6",
        "value": 0,
        "x": 50,
        "y": 780
      },
      {
        "id": "m8-i7",
        "type": "INPUT",
        "label": "I7",
        "value": 0,
        "x": 50,
        "y": 865
      },
      {
        "id": "m8-ns2",
        "type": "NOT",
        "x": 220,
        "y": 30
      },
      {
        "id": "m8-ns1",
        "type": "NOT",
        "x": 220,
        "y": 100
      },
      {
        "id": "m8-ns0",
        "type": "NOT",
        "x": 220,
        "y": 170
      },
      {
        "id": "m8-a0",
        "type": "AND",
        "x": 450,
        "y": 50,
        "inputCount": 4
      },
      {
        "id": "m8-a1",
        "type": "AND",
        "x": 450,
        "y": 162,
        "inputCount": 4
      },
      {
        "id": "m8-a2",
        "type": "AND",
        "x": 450,
        "y": 274,
        "inputCount": 4
      },
      {
        "id": "m8-a3",
        "type": "AND",
        "x": 450,
        "y": 386,
        "inputCount": 4
      },
      {
        "id": "m8-a4",
        "type": "AND",
        "x": 450,
        "y": 498,
        "inputCount": 4
      },
      {
        "id": "m8-a5",
        "type": "AND",
        "x": 450,
        "y": 610,
        "inputCount": 4
      },
      {
        "id": "m8-a6",
        "type": "AND",
        "x": 450,
        "y": 722,
        "inputCount": 4
      },
      {
        "id": "m8-a7",
        "type": "AND",
        "x": 450,
        "y": 834,
        "inputCount": 4
      },
      {
        "id": "m8-or0",
        "type": "OR",
        "x": 690,
        "y": 220,
        "inputCount": 4
      },
      {
        "id": "m8-or1",
        "type": "OR",
        "x": 690,
        "y": 660,
        "inputCount": 4
      },
      {
        "id": "m8-ortop",
        "type": "OR",
        "x": 900,
        "y": 450,
        "inputCount": 2
      },
      {
        "id": "m8-y",
        "type": "OUTPUT",
        "label": "Y",
        "x": 1090,
        "y": 455
      }
    ],
    "wires": [
      {
        "id": "mux-8to1-w1",
        "fromNodeId": "m8-s2",
        "toNodeId": "m8-ns2",
        "toPin": 0
      },
      {
        "id": "mux-8to1-w2",
        "fromNodeId": "m8-s1",
        "toNodeId": "m8-ns1",
        "toPin": 0
      },
      {
        "id": "mux-8to1-w3",
        "fromNodeId": "m8-s0",
        "toNodeId": "m8-ns0",
        "toPin": 0
      },
      {
        "id": "mux-8to1-w4",
        "fromNodeId": "m8-ns2",
        "toNodeId": "m8-a0",
        "toPin": 0
      },
      {
        "id": "mux-8to1-w5",
        "fromNodeId": "m8-ns1",
        "toNodeId": "m8-a0",
        "toPin": 1
      },
      {
        "id": "mux-8to1-w6",
        "fromNodeId": "m8-ns0",
        "toNodeId": "m8-a0",
        "toPin": 2
      },
      {
        "id": "mux-8to1-w7",
        "fromNodeId": "m8-i0",
        "toNodeId": "m8-a0",
        "toPin": 3
      },
      {
        "id": "mux-8to1-w8",
        "fromNodeId": "m8-ns2",
        "toNodeId": "m8-a1",
        "toPin": 0
      },
      {
        "id": "mux-8to1-w9",
        "fromNodeId": "m8-ns1",
        "toNodeId": "m8-a1",
        "toPin": 1
      },
      {
        "id": "mux-8to1-w10",
        "fromNodeId": "m8-s0",
        "toNodeId": "m8-a1",
        "toPin": 2
      },
      {
        "id": "mux-8to1-w11",
        "fromNodeId": "m8-i1",
        "toNodeId": "m8-a1",
        "toPin": 3
      },
      {
        "id": "mux-8to1-w12",
        "fromNodeId": "m8-ns2",
        "toNodeId": "m8-a2",
        "toPin": 0
      },
      {
        "id": "mux-8to1-w13",
        "fromNodeId": "m8-s1",
        "toNodeId": "m8-a2",
        "toPin": 1
      },
      {
        "id": "mux-8to1-w14",
        "fromNodeId": "m8-ns0",
        "toNodeId": "m8-a2",
        "toPin": 2
      },
      {
        "id": "mux-8to1-w15",
        "fromNodeId": "m8-i2",
        "toNodeId": "m8-a2",
        "toPin": 3
      },
      {
        "id": "mux-8to1-w16",
        "fromNodeId": "m8-ns2",
        "toNodeId": "m8-a3",
        "toPin": 0
      },
      {
        "id": "mux-8to1-w17",
        "fromNodeId": "m8-s1",
        "toNodeId": "m8-a3",
        "toPin": 1
      },
      {
        "id": "mux-8to1-w18",
        "fromNodeId": "m8-s0",
        "toNodeId": "m8-a3",
        "toPin": 2
      },
      {
        "id": "mux-8to1-w19",
        "fromNodeId": "m8-i3",
        "toNodeId": "m8-a3",
        "toPin": 3
      },
      {
        "id": "mux-8to1-w20",
        "fromNodeId": "m8-s2",
        "toNodeId": "m8-a4",
        "toPin": 0
      },
      {
        "id": "mux-8to1-w21",
        "fromNodeId": "m8-ns1",
        "toNodeId": "m8-a4",
        "toPin": 1
      },
      {
        "id": "mux-8to1-w22",
        "fromNodeId": "m8-ns0",
        "toNodeId": "m8-a4",
        "toPin": 2
      },
      {
        "id": "mux-8to1-w23",
        "fromNodeId": "m8-i4",
        "toNodeId": "m8-a4",
        "toPin": 3
      },
      {
        "id": "mux-8to1-w24",
        "fromNodeId": "m8-s2",
        "toNodeId": "m8-a5",
        "toPin": 0
      },
      {
        "id": "mux-8to1-w25",
        "fromNodeId": "m8-ns1",
        "toNodeId": "m8-a5",
        "toPin": 1
      },
      {
        "id": "mux-8to1-w26",
        "fromNodeId": "m8-s0",
        "toNodeId": "m8-a5",
        "toPin": 2
      },
      {
        "id": "mux-8to1-w27",
        "fromNodeId": "m8-i5",
        "toNodeId": "m8-a5",
        "toPin": 3
      },
      {
        "id": "mux-8to1-w28",
        "fromNodeId": "m8-s2",
        "toNodeId": "m8-a6",
        "toPin": 0
      },
      {
        "id": "mux-8to1-w29",
        "fromNodeId": "m8-s1",
        "toNodeId": "m8-a6",
        "toPin": 1
      },
      {
        "id": "mux-8to1-w30",
        "fromNodeId": "m8-ns0",
        "toNodeId": "m8-a6",
        "toPin": 2
      },
      {
        "id": "mux-8to1-w31",
        "fromNodeId": "m8-i6",
        "toNodeId": "m8-a6",
        "toPin": 3
      },
      {
        "id": "mux-8to1-w32",
        "fromNodeId": "m8-s2",
        "toNodeId": "m8-a7",
        "toPin": 0
      },
      {
        "id": "mux-8to1-w33",
        "fromNodeId": "m8-s1",
        "toNodeId": "m8-a7",
        "toPin": 1
      },
      {
        "id": "mux-8to1-w34",
        "fromNodeId": "m8-s0",
        "toNodeId": "m8-a7",
        "toPin": 2
      },
      {
        "id": "mux-8to1-w35",
        "fromNodeId": "m8-i7",
        "toNodeId": "m8-a7",
        "toPin": 3
      },
      {
        "id": "mux-8to1-w36",
        "fromNodeId": "m8-a0",
        "toNodeId": "m8-or0",
        "toPin": 0
      },
      {
        "id": "mux-8to1-w37",
        "fromNodeId": "m8-a1",
        "toNodeId": "m8-or0",
        "toPin": 1
      },
      {
        "id": "mux-8to1-w38",
        "fromNodeId": "m8-a2",
        "toNodeId": "m8-or0",
        "toPin": 2
      },
      {
        "id": "mux-8to1-w39",
        "fromNodeId": "m8-a3",
        "toNodeId": "m8-or0",
        "toPin": 3
      },
      {
        "id": "mux-8to1-w40",
        "fromNodeId": "m8-a4",
        "toNodeId": "m8-or1",
        "toPin": 0
      },
      {
        "id": "mux-8to1-w41",
        "fromNodeId": "m8-a5",
        "toNodeId": "m8-or1",
        "toPin": 1
      },
      {
        "id": "mux-8to1-w42",
        "fromNodeId": "m8-a6",
        "toNodeId": "m8-or1",
        "toPin": 2
      },
      {
        "id": "mux-8to1-w43",
        "fromNodeId": "m8-a7",
        "toNodeId": "m8-or1",
        "toPin": 3
      },
      {
        "id": "mux-8to1-w44",
        "fromNodeId": "m8-or0",
        "toNodeId": "m8-ortop",
        "toPin": 0
      },
      {
        "id": "mux-8to1-w45",
        "fromNodeId": "m8-or1",
        "toNodeId": "m8-ortop",
        "toPin": 1
      },
      {
        "id": "mux-8to1-w46",
        "fromNodeId": "m8-ortop",
        "toNodeId": "m8-y",
        "toPin": 0
      }
    ]
  },
  {
    "id": "mux-16to1",
    "name": "16:1 Multiplexer (MUX)",
    "tag": "Hierarchical MUX",
    "category": "Multiplexers (MUX)",
    "description": "16:1 MUX built hierarchically from four 4:1 MUX blocks (S1, S0) feeding a final 4:1 MUX (S3, S2).",
    "nodes": [
      {
        "id": "m16-s3",
        "type": "INPUT",
        "label": "S3",
        "value": 1,
        "x": 40,
        "y": 30
      },
      {
        "id": "m16-ns3",
        "type": "NOT",
        "x": 210,
        "y": 30
      },
      {
        "id": "m16-s2",
        "type": "INPUT",
        "label": "S2",
        "value": 0,
        "x": 40,
        "y": 100
      },
      {
        "id": "m16-ns2",
        "type": "NOT",
        "x": 210,
        "y": 100
      },
      {
        "id": "m16-s1",
        "type": "INPUT",
        "label": "S1",
        "value": 1,
        "x": 40,
        "y": 170
      },
      {
        "id": "m16-ns1",
        "type": "NOT",
        "x": 210,
        "y": 170
      },
      {
        "id": "m16-s0",
        "type": "INPUT",
        "label": "S0",
        "value": 0,
        "x": 40,
        "y": 240
      },
      {
        "id": "m16-ns0",
        "type": "NOT",
        "x": 210,
        "y": 240
      },
      {
        "id": "m16-i0",
        "type": "INPUT",
        "label": "I0",
        "value": 0,
        "x": 40,
        "y": 340
      },
      {
        "id": "m16-i1",
        "type": "INPUT",
        "label": "I1",
        "value": 0,
        "x": 40,
        "y": 414
      },
      {
        "id": "m16-i2",
        "type": "INPUT",
        "label": "I2",
        "value": 0,
        "x": 40,
        "y": 488
      },
      {
        "id": "m16-i3",
        "type": "INPUT",
        "label": "I3",
        "value": 0,
        "x": 40,
        "y": 562
      },
      {
        "id": "m16-i4",
        "type": "INPUT",
        "label": "I4",
        "value": 0,
        "x": 40,
        "y": 636
      },
      {
        "id": "m16-i5",
        "type": "INPUT",
        "label": "I5",
        "value": 0,
        "x": 40,
        "y": 710
      },
      {
        "id": "m16-i6",
        "type": "INPUT",
        "label": "I6",
        "value": 0,
        "x": 40,
        "y": 784
      },
      {
        "id": "m16-i7",
        "type": "INPUT",
        "label": "I7",
        "value": 0,
        "x": 40,
        "y": 858
      },
      {
        "id": "m16-i8",
        "type": "INPUT",
        "label": "I8",
        "value": 0,
        "x": 40,
        "y": 932
      },
      {
        "id": "m16-i9",
        "type": "INPUT",
        "label": "I9",
        "value": 0,
        "x": 40,
        "y": 1006
      },
      {
        "id": "m16-i10",
        "type": "INPUT",
        "label": "I10",
        "value": 1,
        "x": 40,
        "y": 1080
      },
      {
        "id": "m16-i11",
        "type": "INPUT",
        "label": "I11",
        "value": 0,
        "x": 40,
        "y": 1154
      },
      {
        "id": "m16-i12",
        "type": "INPUT",
        "label": "I12",
        "value": 0,
        "x": 40,
        "y": 1228
      },
      {
        "id": "m16-i13",
        "type": "INPUT",
        "label": "I13",
        "value": 0,
        "x": 40,
        "y": 1302
      },
      {
        "id": "m16-i14",
        "type": "INPUT",
        "label": "I14",
        "value": 0,
        "x": 40,
        "y": 1376
      },
      {
        "id": "m16-i15",
        "type": "INPUT",
        "label": "I15",
        "value": 0,
        "x": 40,
        "y": 1450
      },
      {
        "id": "m16-a0",
        "type": "AND",
        "x": 450,
        "y": 40,
        "inputCount": 3
      },
      {
        "id": "m16-a1",
        "type": "AND",
        "x": 450,
        "y": 132,
        "inputCount": 3
      },
      {
        "id": "m16-a2",
        "type": "AND",
        "x": 450,
        "y": 224,
        "inputCount": 3
      },
      {
        "id": "m16-a3",
        "type": "AND",
        "x": 450,
        "y": 316,
        "inputCount": 3
      },
      {
        "id": "m16-gor0",
        "type": "OR",
        "x": 680,
        "y": 165,
        "inputCount": 4
      },
      {
        "id": "m16-a4",
        "type": "AND",
        "x": 450,
        "y": 408,
        "inputCount": 3
      },
      {
        "id": "m16-a5",
        "type": "AND",
        "x": 450,
        "y": 500,
        "inputCount": 3
      },
      {
        "id": "m16-a6",
        "type": "AND",
        "x": 450,
        "y": 592,
        "inputCount": 3
      },
      {
        "id": "m16-a7",
        "type": "AND",
        "x": 450,
        "y": 684,
        "inputCount": 3
      },
      {
        "id": "m16-gor1",
        "type": "OR",
        "x": 680,
        "y": 533,
        "inputCount": 4
      },
      {
        "id": "m16-a8",
        "type": "AND",
        "x": 450,
        "y": 776,
        "inputCount": 3
      },
      {
        "id": "m16-a9",
        "type": "AND",
        "x": 450,
        "y": 868,
        "inputCount": 3
      },
      {
        "id": "m16-a10",
        "type": "AND",
        "x": 450,
        "y": 960,
        "inputCount": 3
      },
      {
        "id": "m16-a11",
        "type": "AND",
        "x": 450,
        "y": 1052,
        "inputCount": 3
      },
      {
        "id": "m16-gor2",
        "type": "OR",
        "x": 680,
        "y": 901,
        "inputCount": 4
      },
      {
        "id": "m16-a12",
        "type": "AND",
        "x": 450,
        "y": 1144,
        "inputCount": 3
      },
      {
        "id": "m16-a13",
        "type": "AND",
        "x": 450,
        "y": 1236,
        "inputCount": 3
      },
      {
        "id": "m16-a14",
        "type": "AND",
        "x": 450,
        "y": 1328,
        "inputCount": 3
      },
      {
        "id": "m16-a15",
        "type": "AND",
        "x": 450,
        "y": 1420,
        "inputCount": 3
      },
      {
        "id": "m16-gor3",
        "type": "OR",
        "x": 680,
        "y": 1269,
        "inputCount": 4
      },
      {
        "id": "m16-ta0",
        "type": "AND",
        "x": 910,
        "y": 440,
        "inputCount": 3
      },
      {
        "id": "m16-ta1",
        "type": "AND",
        "x": 910,
        "y": 575,
        "inputCount": 3
      },
      {
        "id": "m16-ta2",
        "type": "AND",
        "x": 910,
        "y": 710,
        "inputCount": 3
      },
      {
        "id": "m16-ta3",
        "type": "AND",
        "x": 910,
        "y": 845,
        "inputCount": 3
      },
      {
        "id": "m16-for",
        "type": "OR",
        "x": 1140,
        "y": 640,
        "inputCount": 4
      },
      {
        "id": "m16-y",
        "type": "OUTPUT",
        "label": "Y",
        "x": 1350,
        "y": 662
      }
    ],
    "wires": [
      {
        "id": "mux-16to1-w1",
        "fromNodeId": "m16-s3",
        "toNodeId": "m16-ns3",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w2",
        "fromNodeId": "m16-s2",
        "toNodeId": "m16-ns2",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w3",
        "fromNodeId": "m16-s1",
        "toNodeId": "m16-ns1",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w4",
        "fromNodeId": "m16-s0",
        "toNodeId": "m16-ns0",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w5",
        "fromNodeId": "m16-ns1",
        "toNodeId": "m16-a0",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w6",
        "fromNodeId": "m16-ns0",
        "toNodeId": "m16-a0",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w7",
        "fromNodeId": "m16-i0",
        "toNodeId": "m16-a0",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w8",
        "fromNodeId": "m16-ns1",
        "toNodeId": "m16-a1",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w9",
        "fromNodeId": "m16-s0",
        "toNodeId": "m16-a1",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w10",
        "fromNodeId": "m16-i1",
        "toNodeId": "m16-a1",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w11",
        "fromNodeId": "m16-s1",
        "toNodeId": "m16-a2",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w12",
        "fromNodeId": "m16-ns0",
        "toNodeId": "m16-a2",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w13",
        "fromNodeId": "m16-i2",
        "toNodeId": "m16-a2",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w14",
        "fromNodeId": "m16-s1",
        "toNodeId": "m16-a3",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w15",
        "fromNodeId": "m16-s0",
        "toNodeId": "m16-a3",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w16",
        "fromNodeId": "m16-i3",
        "toNodeId": "m16-a3",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w17",
        "fromNodeId": "m16-a0",
        "toNodeId": "m16-gor0",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w18",
        "fromNodeId": "m16-a1",
        "toNodeId": "m16-gor0",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w19",
        "fromNodeId": "m16-a2",
        "toNodeId": "m16-gor0",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w20",
        "fromNodeId": "m16-a3",
        "toNodeId": "m16-gor0",
        "toPin": 3
      },
      {
        "id": "mux-16to1-w21",
        "fromNodeId": "m16-ns1",
        "toNodeId": "m16-a4",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w22",
        "fromNodeId": "m16-ns0",
        "toNodeId": "m16-a4",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w23",
        "fromNodeId": "m16-i4",
        "toNodeId": "m16-a4",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w24",
        "fromNodeId": "m16-ns1",
        "toNodeId": "m16-a5",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w25",
        "fromNodeId": "m16-s0",
        "toNodeId": "m16-a5",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w26",
        "fromNodeId": "m16-i5",
        "toNodeId": "m16-a5",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w27",
        "fromNodeId": "m16-s1",
        "toNodeId": "m16-a6",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w28",
        "fromNodeId": "m16-ns0",
        "toNodeId": "m16-a6",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w29",
        "fromNodeId": "m16-i6",
        "toNodeId": "m16-a6",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w30",
        "fromNodeId": "m16-s1",
        "toNodeId": "m16-a7",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w31",
        "fromNodeId": "m16-s0",
        "toNodeId": "m16-a7",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w32",
        "fromNodeId": "m16-i7",
        "toNodeId": "m16-a7",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w33",
        "fromNodeId": "m16-a4",
        "toNodeId": "m16-gor1",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w34",
        "fromNodeId": "m16-a5",
        "toNodeId": "m16-gor1",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w35",
        "fromNodeId": "m16-a6",
        "toNodeId": "m16-gor1",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w36",
        "fromNodeId": "m16-a7",
        "toNodeId": "m16-gor1",
        "toPin": 3
      },
      {
        "id": "mux-16to1-w37",
        "fromNodeId": "m16-ns1",
        "toNodeId": "m16-a8",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w38",
        "fromNodeId": "m16-ns0",
        "toNodeId": "m16-a8",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w39",
        "fromNodeId": "m16-i8",
        "toNodeId": "m16-a8",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w40",
        "fromNodeId": "m16-ns1",
        "toNodeId": "m16-a9",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w41",
        "fromNodeId": "m16-s0",
        "toNodeId": "m16-a9",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w42",
        "fromNodeId": "m16-i9",
        "toNodeId": "m16-a9",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w43",
        "fromNodeId": "m16-s1",
        "toNodeId": "m16-a10",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w44",
        "fromNodeId": "m16-ns0",
        "toNodeId": "m16-a10",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w45",
        "fromNodeId": "m16-i10",
        "toNodeId": "m16-a10",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w46",
        "fromNodeId": "m16-s1",
        "toNodeId": "m16-a11",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w47",
        "fromNodeId": "m16-s0",
        "toNodeId": "m16-a11",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w48",
        "fromNodeId": "m16-i11",
        "toNodeId": "m16-a11",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w49",
        "fromNodeId": "m16-a8",
        "toNodeId": "m16-gor2",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w50",
        "fromNodeId": "m16-a9",
        "toNodeId": "m16-gor2",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w51",
        "fromNodeId": "m16-a10",
        "toNodeId": "m16-gor2",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w52",
        "fromNodeId": "m16-a11",
        "toNodeId": "m16-gor2",
        "toPin": 3
      },
      {
        "id": "mux-16to1-w53",
        "fromNodeId": "m16-ns1",
        "toNodeId": "m16-a12",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w54",
        "fromNodeId": "m16-ns0",
        "toNodeId": "m16-a12",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w55",
        "fromNodeId": "m16-i12",
        "toNodeId": "m16-a12",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w56",
        "fromNodeId": "m16-ns1",
        "toNodeId": "m16-a13",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w57",
        "fromNodeId": "m16-s0",
        "toNodeId": "m16-a13",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w58",
        "fromNodeId": "m16-i13",
        "toNodeId": "m16-a13",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w59",
        "fromNodeId": "m16-s1",
        "toNodeId": "m16-a14",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w60",
        "fromNodeId": "m16-ns0",
        "toNodeId": "m16-a14",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w61",
        "fromNodeId": "m16-i14",
        "toNodeId": "m16-a14",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w62",
        "fromNodeId": "m16-s1",
        "toNodeId": "m16-a15",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w63",
        "fromNodeId": "m16-s0",
        "toNodeId": "m16-a15",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w64",
        "fromNodeId": "m16-i15",
        "toNodeId": "m16-a15",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w65",
        "fromNodeId": "m16-a12",
        "toNodeId": "m16-gor3",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w66",
        "fromNodeId": "m16-a13",
        "toNodeId": "m16-gor3",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w67",
        "fromNodeId": "m16-a14",
        "toNodeId": "m16-gor3",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w68",
        "fromNodeId": "m16-a15",
        "toNodeId": "m16-gor3",
        "toPin": 3
      },
      {
        "id": "mux-16to1-w69",
        "fromNodeId": "m16-ns3",
        "toNodeId": "m16-ta0",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w70",
        "fromNodeId": "m16-ns2",
        "toNodeId": "m16-ta0",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w71",
        "fromNodeId": "m16-gor0",
        "toNodeId": "m16-ta0",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w72",
        "fromNodeId": "m16-ns3",
        "toNodeId": "m16-ta1",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w73",
        "fromNodeId": "m16-s2",
        "toNodeId": "m16-ta1",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w74",
        "fromNodeId": "m16-gor1",
        "toNodeId": "m16-ta1",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w75",
        "fromNodeId": "m16-s3",
        "toNodeId": "m16-ta2",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w76",
        "fromNodeId": "m16-ns2",
        "toNodeId": "m16-ta2",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w77",
        "fromNodeId": "m16-gor2",
        "toNodeId": "m16-ta2",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w78",
        "fromNodeId": "m16-s3",
        "toNodeId": "m16-ta3",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w79",
        "fromNodeId": "m16-s2",
        "toNodeId": "m16-ta3",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w80",
        "fromNodeId": "m16-gor3",
        "toNodeId": "m16-ta3",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w81",
        "fromNodeId": "m16-ta0",
        "toNodeId": "m16-for",
        "toPin": 0
      },
      {
        "id": "mux-16to1-w82",
        "fromNodeId": "m16-ta1",
        "toNodeId": "m16-for",
        "toPin": 1
      },
      {
        "id": "mux-16to1-w83",
        "fromNodeId": "m16-ta2",
        "toNodeId": "m16-for",
        "toPin": 2
      },
      {
        "id": "mux-16to1-w84",
        "fromNodeId": "m16-ta3",
        "toNodeId": "m16-for",
        "toPin": 3
      },
      {
        "id": "mux-16to1-w85",
        "fromNodeId": "m16-for",
        "toNodeId": "m16-y",
        "toPin": 0
      }
    ]
  },
  {
    "id": "demux-1to4",
    "name": "1:4 Demultiplexer (DEMUX)",
    "tag": "DEMUX",
    "category": "Demultiplexers (DEMUX)",
    "description": "Routes single input Din to 1 of 4 outputs (Y0\u2013Y3) selected by (S1, S0).",
    "nodes": [
      {
        "id": "dm4-d",
        "type": "INPUT",
        "label": "Din",
        "value": 1,
        "x": 50,
        "y": 70
      },
      {
        "id": "dm4-s1",
        "type": "INPUT",
        "label": "S1",
        "value": 1,
        "x": 50,
        "y": 180
      },
      {
        "id": "dm4-s0",
        "type": "INPUT",
        "label": "S0",
        "value": 0,
        "x": 50,
        "y": 290
      },
      {
        "id": "dm4-ns1",
        "type": "NOT",
        "x": 210,
        "y": 210
      },
      {
        "id": "dm4-ns0",
        "type": "NOT",
        "x": 210,
        "y": 320
      },
      {
        "id": "dm4-g0",
        "type": "AND",
        "x": 440,
        "y": 40,
        "inputCount": 3
      },
      {
        "id": "dm4-y0",
        "type": "OUTPUT",
        "label": "Y0",
        "x": 660,
        "y": 52
      },
      {
        "id": "dm4-g1",
        "type": "AND",
        "x": 440,
        "y": 135,
        "inputCount": 3
      },
      {
        "id": "dm4-y1",
        "type": "OUTPUT",
        "label": "Y1",
        "x": 660,
        "y": 147
      },
      {
        "id": "dm4-g2",
        "type": "AND",
        "x": 440,
        "y": 230,
        "inputCount": 3
      },
      {
        "id": "dm4-y2",
        "type": "OUTPUT",
        "label": "Y2",
        "x": 660,
        "y": 242
      },
      {
        "id": "dm4-g3",
        "type": "AND",
        "x": 440,
        "y": 325,
        "inputCount": 3
      },
      {
        "id": "dm4-y3",
        "type": "OUTPUT",
        "label": "Y3",
        "x": 660,
        "y": 337
      }
    ],
    "wires": [
      {
        "id": "demux-1to4-w1",
        "fromNodeId": "dm4-s1",
        "toNodeId": "dm4-ns1",
        "toPin": 0
      },
      {
        "id": "demux-1to4-w2",
        "fromNodeId": "dm4-s0",
        "toNodeId": "dm4-ns0",
        "toPin": 0
      },
      {
        "id": "demux-1to4-w3",
        "fromNodeId": "dm4-d",
        "toNodeId": "dm4-g0",
        "toPin": 0
      },
      {
        "id": "demux-1to4-w4",
        "fromNodeId": "dm4-ns1",
        "toNodeId": "dm4-g0",
        "toPin": 1
      },
      {
        "id": "demux-1to4-w5",
        "fromNodeId": "dm4-ns0",
        "toNodeId": "dm4-g0",
        "toPin": 2
      },
      {
        "id": "demux-1to4-w6",
        "fromNodeId": "dm4-g0",
        "toNodeId": "dm4-y0",
        "toPin": 0
      },
      {
        "id": "demux-1to4-w7",
        "fromNodeId": "dm4-d",
        "toNodeId": "dm4-g1",
        "toPin": 0
      },
      {
        "id": "demux-1to4-w8",
        "fromNodeId": "dm4-ns1",
        "toNodeId": "dm4-g1",
        "toPin": 1
      },
      {
        "id": "demux-1to4-w9",
        "fromNodeId": "dm4-s0",
        "toNodeId": "dm4-g1",
        "toPin": 2
      },
      {
        "id": "demux-1to4-w10",
        "fromNodeId": "dm4-g1",
        "toNodeId": "dm4-y1",
        "toPin": 0
      },
      {
        "id": "demux-1to4-w11",
        "fromNodeId": "dm4-d",
        "toNodeId": "dm4-g2",
        "toPin": 0
      },
      {
        "id": "demux-1to4-w12",
        "fromNodeId": "dm4-s1",
        "toNodeId": "dm4-g2",
        "toPin": 1
      },
      {
        "id": "demux-1to4-w13",
        "fromNodeId": "dm4-ns0",
        "toNodeId": "dm4-g2",
        "toPin": 2
      },
      {
        "id": "demux-1to4-w14",
        "fromNodeId": "dm4-g2",
        "toNodeId": "dm4-y2",
        "toPin": 0
      },
      {
        "id": "demux-1to4-w15",
        "fromNodeId": "dm4-d",
        "toNodeId": "dm4-g3",
        "toPin": 0
      },
      {
        "id": "demux-1to4-w16",
        "fromNodeId": "dm4-s1",
        "toNodeId": "dm4-g3",
        "toPin": 1
      },
      {
        "id": "demux-1to4-w17",
        "fromNodeId": "dm4-s0",
        "toNodeId": "dm4-g3",
        "toPin": 2
      },
      {
        "id": "demux-1to4-w18",
        "fromNodeId": "dm4-g3",
        "toNodeId": "dm4-y3",
        "toPin": 0
      }
    ]
  },
  {
    "id": "demux-1to8",
    "name": "1:8 Demultiplexer (DEMUX)",
    "tag": "DEMUX",
    "category": "Demultiplexers (DEMUX)",
    "description": "Routes single input Din to 1 of 8 outputs (Y0\u2013Y7) selected by (S2, S1, S0) using 4-input AND gates.",
    "nodes": [
      {
        "id": "dm8-d",
        "type": "INPUT",
        "label": "Din",
        "value": 1,
        "x": 50,
        "y": 80
      },
      {
        "id": "dm8-s2",
        "type": "INPUT",
        "label": "S2",
        "value": 1,
        "x": 50,
        "y": 230
      },
      {
        "id": "dm8-s1",
        "type": "INPUT",
        "label": "S1",
        "value": 0,
        "x": 50,
        "y": 390
      },
      {
        "id": "dm8-s0",
        "type": "INPUT",
        "label": "S0",
        "value": 1,
        "x": 50,
        "y": 550
      },
      {
        "id": "dm8-ns2",
        "type": "NOT",
        "x": 210,
        "y": 260
      },
      {
        "id": "dm8-ns1",
        "type": "NOT",
        "x": 210,
        "y": 420
      },
      {
        "id": "dm8-ns0",
        "type": "NOT",
        "x": 210,
        "y": 580
      },
      {
        "id": "dm8-g0",
        "type": "AND",
        "x": 450,
        "y": 30,
        "inputCount": 4
      },
      {
        "id": "dm8-y0",
        "type": "OUTPUT",
        "label": "Y0",
        "x": 680,
        "y": 52
      },
      {
        "id": "dm8-g1",
        "type": "AND",
        "x": 450,
        "y": 140,
        "inputCount": 4
      },
      {
        "id": "dm8-y1",
        "type": "OUTPUT",
        "label": "Y1",
        "x": 680,
        "y": 162
      },
      {
        "id": "dm8-g2",
        "type": "AND",
        "x": 450,
        "y": 250,
        "inputCount": 4
      },
      {
        "id": "dm8-y2",
        "type": "OUTPUT",
        "label": "Y2",
        "x": 680,
        "y": 272
      },
      {
        "id": "dm8-g3",
        "type": "AND",
        "x": 450,
        "y": 360,
        "inputCount": 4
      },
      {
        "id": "dm8-y3",
        "type": "OUTPUT",
        "label": "Y3",
        "x": 680,
        "y": 382
      },
      {
        "id": "dm8-g4",
        "type": "AND",
        "x": 450,
        "y": 470,
        "inputCount": 4
      },
      {
        "id": "dm8-y4",
        "type": "OUTPUT",
        "label": "Y4",
        "x": 680,
        "y": 492
      },
      {
        "id": "dm8-g5",
        "type": "AND",
        "x": 450,
        "y": 580,
        "inputCount": 4
      },
      {
        "id": "dm8-y5",
        "type": "OUTPUT",
        "label": "Y5",
        "x": 680,
        "y": 602
      },
      {
        "id": "dm8-g6",
        "type": "AND",
        "x": 450,
        "y": 690,
        "inputCount": 4
      },
      {
        "id": "dm8-y6",
        "type": "OUTPUT",
        "label": "Y6",
        "x": 680,
        "y": 712
      },
      {
        "id": "dm8-g7",
        "type": "AND",
        "x": 450,
        "y": 800,
        "inputCount": 4
      },
      {
        "id": "dm8-y7",
        "type": "OUTPUT",
        "label": "Y7",
        "x": 680,
        "y": 822
      }
    ],
    "wires": [
      {
        "id": "demux-1to8-w1",
        "fromNodeId": "dm8-s2",
        "toNodeId": "dm8-ns2",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w2",
        "fromNodeId": "dm8-s1",
        "toNodeId": "dm8-ns1",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w3",
        "fromNodeId": "dm8-s0",
        "toNodeId": "dm8-ns0",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w4",
        "fromNodeId": "dm8-d",
        "toNodeId": "dm8-g0",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w5",
        "fromNodeId": "dm8-ns2",
        "toNodeId": "dm8-g0",
        "toPin": 1
      },
      {
        "id": "demux-1to8-w6",
        "fromNodeId": "dm8-ns1",
        "toNodeId": "dm8-g0",
        "toPin": 2
      },
      {
        "id": "demux-1to8-w7",
        "fromNodeId": "dm8-ns0",
        "toNodeId": "dm8-g0",
        "toPin": 3
      },
      {
        "id": "demux-1to8-w8",
        "fromNodeId": "dm8-g0",
        "toNodeId": "dm8-y0",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w9",
        "fromNodeId": "dm8-d",
        "toNodeId": "dm8-g1",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w10",
        "fromNodeId": "dm8-ns2",
        "toNodeId": "dm8-g1",
        "toPin": 1
      },
      {
        "id": "demux-1to8-w11",
        "fromNodeId": "dm8-ns1",
        "toNodeId": "dm8-g1",
        "toPin": 2
      },
      {
        "id": "demux-1to8-w12",
        "fromNodeId": "dm8-s0",
        "toNodeId": "dm8-g1",
        "toPin": 3
      },
      {
        "id": "demux-1to8-w13",
        "fromNodeId": "dm8-g1",
        "toNodeId": "dm8-y1",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w14",
        "fromNodeId": "dm8-d",
        "toNodeId": "dm8-g2",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w15",
        "fromNodeId": "dm8-ns2",
        "toNodeId": "dm8-g2",
        "toPin": 1
      },
      {
        "id": "demux-1to8-w16",
        "fromNodeId": "dm8-s1",
        "toNodeId": "dm8-g2",
        "toPin": 2
      },
      {
        "id": "demux-1to8-w17",
        "fromNodeId": "dm8-ns0",
        "toNodeId": "dm8-g2",
        "toPin": 3
      },
      {
        "id": "demux-1to8-w18",
        "fromNodeId": "dm8-g2",
        "toNodeId": "dm8-y2",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w19",
        "fromNodeId": "dm8-d",
        "toNodeId": "dm8-g3",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w20",
        "fromNodeId": "dm8-ns2",
        "toNodeId": "dm8-g3",
        "toPin": 1
      },
      {
        "id": "demux-1to8-w21",
        "fromNodeId": "dm8-s1",
        "toNodeId": "dm8-g3",
        "toPin": 2
      },
      {
        "id": "demux-1to8-w22",
        "fromNodeId": "dm8-s0",
        "toNodeId": "dm8-g3",
        "toPin": 3
      },
      {
        "id": "demux-1to8-w23",
        "fromNodeId": "dm8-g3",
        "toNodeId": "dm8-y3",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w24",
        "fromNodeId": "dm8-d",
        "toNodeId": "dm8-g4",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w25",
        "fromNodeId": "dm8-s2",
        "toNodeId": "dm8-g4",
        "toPin": 1
      },
      {
        "id": "demux-1to8-w26",
        "fromNodeId": "dm8-ns1",
        "toNodeId": "dm8-g4",
        "toPin": 2
      },
      {
        "id": "demux-1to8-w27",
        "fromNodeId": "dm8-ns0",
        "toNodeId": "dm8-g4",
        "toPin": 3
      },
      {
        "id": "demux-1to8-w28",
        "fromNodeId": "dm8-g4",
        "toNodeId": "dm8-y4",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w29",
        "fromNodeId": "dm8-d",
        "toNodeId": "dm8-g5",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w30",
        "fromNodeId": "dm8-s2",
        "toNodeId": "dm8-g5",
        "toPin": 1
      },
      {
        "id": "demux-1to8-w31",
        "fromNodeId": "dm8-ns1",
        "toNodeId": "dm8-g5",
        "toPin": 2
      },
      {
        "id": "demux-1to8-w32",
        "fromNodeId": "dm8-s0",
        "toNodeId": "dm8-g5",
        "toPin": 3
      },
      {
        "id": "demux-1to8-w33",
        "fromNodeId": "dm8-g5",
        "toNodeId": "dm8-y5",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w34",
        "fromNodeId": "dm8-d",
        "toNodeId": "dm8-g6",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w35",
        "fromNodeId": "dm8-s2",
        "toNodeId": "dm8-g6",
        "toPin": 1
      },
      {
        "id": "demux-1to8-w36",
        "fromNodeId": "dm8-s1",
        "toNodeId": "dm8-g6",
        "toPin": 2
      },
      {
        "id": "demux-1to8-w37",
        "fromNodeId": "dm8-ns0",
        "toNodeId": "dm8-g6",
        "toPin": 3
      },
      {
        "id": "demux-1to8-w38",
        "fromNodeId": "dm8-g6",
        "toNodeId": "dm8-y6",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w39",
        "fromNodeId": "dm8-d",
        "toNodeId": "dm8-g7",
        "toPin": 0
      },
      {
        "id": "demux-1to8-w40",
        "fromNodeId": "dm8-s2",
        "toNodeId": "dm8-g7",
        "toPin": 1
      },
      {
        "id": "demux-1to8-w41",
        "fromNodeId": "dm8-s1",
        "toNodeId": "dm8-g7",
        "toPin": 2
      },
      {
        "id": "demux-1to8-w42",
        "fromNodeId": "dm8-s0",
        "toNodeId": "dm8-g7",
        "toPin": 3
      },
      {
        "id": "demux-1to8-w43",
        "fromNodeId": "dm8-g7",
        "toNodeId": "dm8-y7",
        "toPin": 0
      }
    ]
  },
  {
    "id": "demux-1to16",
    "name": "1:16 Demultiplexer (DEMUX)",
    "tag": "Hierarchical DEMUX",
    "category": "Demultiplexers (DEMUX)",
    "description": "Routes Din to 1 of 16 outputs (Y0\u2013Y15) using a 2-stage 1:4 DEMUX tree (S3, S2 then S1, S0).",
    "nodes": [
      {
        "id": "dm16-d",
        "type": "INPUT",
        "label": "Din",
        "value": 1,
        "x": 40,
        "y": 60
      },
      {
        "id": "dm16-s3",
        "type": "INPUT",
        "label": "S3",
        "value": 1,
        "x": 40,
        "y": 210
      },
      {
        "id": "dm16-ns3",
        "type": "NOT",
        "x": 200,
        "y": 240
      },
      {
        "id": "dm16-s2",
        "type": "INPUT",
        "label": "S2",
        "value": 0,
        "x": 40,
        "y": 460
      },
      {
        "id": "dm16-ns2",
        "type": "NOT",
        "x": 200,
        "y": 490
      },
      {
        "id": "dm16-s1",
        "type": "INPUT",
        "label": "S1",
        "value": 1,
        "x": 40,
        "y": 710
      },
      {
        "id": "dm16-ns1",
        "type": "NOT",
        "x": 200,
        "y": 740
      },
      {
        "id": "dm16-s0",
        "type": "INPUT",
        "label": "S0",
        "value": 1,
        "x": 40,
        "y": 960
      },
      {
        "id": "dm16-ns0",
        "type": "NOT",
        "x": 200,
        "y": 990
      },
      {
        "id": "dm16-grp0",
        "type": "AND",
        "x": 430,
        "y": 140,
        "inputCount": 3
      },
      {
        "id": "dm16-grp1",
        "type": "AND",
        "x": 430,
        "y": 520,
        "inputCount": 3
      },
      {
        "id": "dm16-grp2",
        "type": "AND",
        "x": 430,
        "y": 900,
        "inputCount": 3
      },
      {
        "id": "dm16-grp3",
        "type": "AND",
        "x": 430,
        "y": 1280,
        "inputCount": 3
      },
      {
        "id": "dm16-a0",
        "type": "AND",
        "x": 700,
        "y": 30,
        "inputCount": 3
      },
      {
        "id": "dm16-y0",
        "type": "OUTPUT",
        "label": "Y0",
        "x": 930,
        "y": 42
      },
      {
        "id": "dm16-a1",
        "type": "AND",
        "x": 700,
        "y": 125,
        "inputCount": 3
      },
      {
        "id": "dm16-y1",
        "type": "OUTPUT",
        "label": "Y1",
        "x": 930,
        "y": 137
      },
      {
        "id": "dm16-a2",
        "type": "AND",
        "x": 700,
        "y": 220,
        "inputCount": 3
      },
      {
        "id": "dm16-y2",
        "type": "OUTPUT",
        "label": "Y2",
        "x": 930,
        "y": 232
      },
      {
        "id": "dm16-a3",
        "type": "AND",
        "x": 700,
        "y": 315,
        "inputCount": 3
      },
      {
        "id": "dm16-y3",
        "type": "OUTPUT",
        "label": "Y3",
        "x": 930,
        "y": 327
      },
      {
        "id": "dm16-a4",
        "type": "AND",
        "x": 700,
        "y": 410,
        "inputCount": 3
      },
      {
        "id": "dm16-y4",
        "type": "OUTPUT",
        "label": "Y4",
        "x": 930,
        "y": 422
      },
      {
        "id": "dm16-a5",
        "type": "AND",
        "x": 700,
        "y": 505,
        "inputCount": 3
      },
      {
        "id": "dm16-y5",
        "type": "OUTPUT",
        "label": "Y5",
        "x": 930,
        "y": 517
      },
      {
        "id": "dm16-a6",
        "type": "AND",
        "x": 700,
        "y": 600,
        "inputCount": 3
      },
      {
        "id": "dm16-y6",
        "type": "OUTPUT",
        "label": "Y6",
        "x": 930,
        "y": 612
      },
      {
        "id": "dm16-a7",
        "type": "AND",
        "x": 700,
        "y": 695,
        "inputCount": 3
      },
      {
        "id": "dm16-y7",
        "type": "OUTPUT",
        "label": "Y7",
        "x": 930,
        "y": 707
      },
      {
        "id": "dm16-a8",
        "type": "AND",
        "x": 700,
        "y": 790,
        "inputCount": 3
      },
      {
        "id": "dm16-y8",
        "type": "OUTPUT",
        "label": "Y8",
        "x": 930,
        "y": 802
      },
      {
        "id": "dm16-a9",
        "type": "AND",
        "x": 700,
        "y": 885,
        "inputCount": 3
      },
      {
        "id": "dm16-y9",
        "type": "OUTPUT",
        "label": "Y9",
        "x": 930,
        "y": 897
      },
      {
        "id": "dm16-a10",
        "type": "AND",
        "x": 700,
        "y": 980,
        "inputCount": 3
      },
      {
        "id": "dm16-y10",
        "type": "OUTPUT",
        "label": "Y10",
        "x": 930,
        "y": 992
      },
      {
        "id": "dm16-a11",
        "type": "AND",
        "x": 700,
        "y": 1075,
        "inputCount": 3
      },
      {
        "id": "dm16-y11",
        "type": "OUTPUT",
        "label": "Y11",
        "x": 930,
        "y": 1087
      },
      {
        "id": "dm16-a12",
        "type": "AND",
        "x": 700,
        "y": 1170,
        "inputCount": 3
      },
      {
        "id": "dm16-y12",
        "type": "OUTPUT",
        "label": "Y12",
        "x": 930,
        "y": 1182
      },
      {
        "id": "dm16-a13",
        "type": "AND",
        "x": 700,
        "y": 1265,
        "inputCount": 3
      },
      {
        "id": "dm16-y13",
        "type": "OUTPUT",
        "label": "Y13",
        "x": 930,
        "y": 1277
      },
      {
        "id": "dm16-a14",
        "type": "AND",
        "x": 700,
        "y": 1360,
        "inputCount": 3
      },
      {
        "id": "dm16-y14",
        "type": "OUTPUT",
        "label": "Y14",
        "x": 930,
        "y": 1372
      },
      {
        "id": "dm16-a15",
        "type": "AND",
        "x": 700,
        "y": 1455,
        "inputCount": 3
      },
      {
        "id": "dm16-y15",
        "type": "OUTPUT",
        "label": "Y15",
        "x": 930,
        "y": 1467
      }
    ],
    "wires": [
      {
        "id": "demux-1to16-w1",
        "fromNodeId": "dm16-s3",
        "toNodeId": "dm16-ns3",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w2",
        "fromNodeId": "dm16-s2",
        "toNodeId": "dm16-ns2",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w3",
        "fromNodeId": "dm16-s1",
        "toNodeId": "dm16-ns1",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w4",
        "fromNodeId": "dm16-s0",
        "toNodeId": "dm16-ns0",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w5",
        "fromNodeId": "dm16-d",
        "toNodeId": "dm16-grp0",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w6",
        "fromNodeId": "dm16-ns3",
        "toNodeId": "dm16-grp0",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w7",
        "fromNodeId": "dm16-ns2",
        "toNodeId": "dm16-grp0",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w8",
        "fromNodeId": "dm16-d",
        "toNodeId": "dm16-grp1",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w9",
        "fromNodeId": "dm16-ns3",
        "toNodeId": "dm16-grp1",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w10",
        "fromNodeId": "dm16-s2",
        "toNodeId": "dm16-grp1",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w11",
        "fromNodeId": "dm16-d",
        "toNodeId": "dm16-grp2",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w12",
        "fromNodeId": "dm16-s3",
        "toNodeId": "dm16-grp2",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w13",
        "fromNodeId": "dm16-ns2",
        "toNodeId": "dm16-grp2",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w14",
        "fromNodeId": "dm16-d",
        "toNodeId": "dm16-grp3",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w15",
        "fromNodeId": "dm16-s3",
        "toNodeId": "dm16-grp3",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w16",
        "fromNodeId": "dm16-s2",
        "toNodeId": "dm16-grp3",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w17",
        "fromNodeId": "dm16-grp0",
        "toNodeId": "dm16-a0",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w18",
        "fromNodeId": "dm16-ns1",
        "toNodeId": "dm16-a0",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w19",
        "fromNodeId": "dm16-ns0",
        "toNodeId": "dm16-a0",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w20",
        "fromNodeId": "dm16-a0",
        "toNodeId": "dm16-y0",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w21",
        "fromNodeId": "dm16-grp0",
        "toNodeId": "dm16-a1",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w22",
        "fromNodeId": "dm16-ns1",
        "toNodeId": "dm16-a1",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w23",
        "fromNodeId": "dm16-s0",
        "toNodeId": "dm16-a1",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w24",
        "fromNodeId": "dm16-a1",
        "toNodeId": "dm16-y1",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w25",
        "fromNodeId": "dm16-grp0",
        "toNodeId": "dm16-a2",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w26",
        "fromNodeId": "dm16-s1",
        "toNodeId": "dm16-a2",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w27",
        "fromNodeId": "dm16-ns0",
        "toNodeId": "dm16-a2",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w28",
        "fromNodeId": "dm16-a2",
        "toNodeId": "dm16-y2",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w29",
        "fromNodeId": "dm16-grp0",
        "toNodeId": "dm16-a3",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w30",
        "fromNodeId": "dm16-s1",
        "toNodeId": "dm16-a3",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w31",
        "fromNodeId": "dm16-s0",
        "toNodeId": "dm16-a3",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w32",
        "fromNodeId": "dm16-a3",
        "toNodeId": "dm16-y3",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w33",
        "fromNodeId": "dm16-grp1",
        "toNodeId": "dm16-a4",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w34",
        "fromNodeId": "dm16-ns1",
        "toNodeId": "dm16-a4",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w35",
        "fromNodeId": "dm16-ns0",
        "toNodeId": "dm16-a4",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w36",
        "fromNodeId": "dm16-a4",
        "toNodeId": "dm16-y4",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w37",
        "fromNodeId": "dm16-grp1",
        "toNodeId": "dm16-a5",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w38",
        "fromNodeId": "dm16-ns1",
        "toNodeId": "dm16-a5",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w39",
        "fromNodeId": "dm16-s0",
        "toNodeId": "dm16-a5",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w40",
        "fromNodeId": "dm16-a5",
        "toNodeId": "dm16-y5",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w41",
        "fromNodeId": "dm16-grp1",
        "toNodeId": "dm16-a6",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w42",
        "fromNodeId": "dm16-s1",
        "toNodeId": "dm16-a6",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w43",
        "fromNodeId": "dm16-ns0",
        "toNodeId": "dm16-a6",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w44",
        "fromNodeId": "dm16-a6",
        "toNodeId": "dm16-y6",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w45",
        "fromNodeId": "dm16-grp1",
        "toNodeId": "dm16-a7",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w46",
        "fromNodeId": "dm16-s1",
        "toNodeId": "dm16-a7",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w47",
        "fromNodeId": "dm16-s0",
        "toNodeId": "dm16-a7",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w48",
        "fromNodeId": "dm16-a7",
        "toNodeId": "dm16-y7",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w49",
        "fromNodeId": "dm16-grp2",
        "toNodeId": "dm16-a8",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w50",
        "fromNodeId": "dm16-ns1",
        "toNodeId": "dm16-a8",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w51",
        "fromNodeId": "dm16-ns0",
        "toNodeId": "dm16-a8",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w52",
        "fromNodeId": "dm16-a8",
        "toNodeId": "dm16-y8",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w53",
        "fromNodeId": "dm16-grp2",
        "toNodeId": "dm16-a9",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w54",
        "fromNodeId": "dm16-ns1",
        "toNodeId": "dm16-a9",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w55",
        "fromNodeId": "dm16-s0",
        "toNodeId": "dm16-a9",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w56",
        "fromNodeId": "dm16-a9",
        "toNodeId": "dm16-y9",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w57",
        "fromNodeId": "dm16-grp2",
        "toNodeId": "dm16-a10",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w58",
        "fromNodeId": "dm16-s1",
        "toNodeId": "dm16-a10",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w59",
        "fromNodeId": "dm16-ns0",
        "toNodeId": "dm16-a10",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w60",
        "fromNodeId": "dm16-a10",
        "toNodeId": "dm16-y10",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w61",
        "fromNodeId": "dm16-grp2",
        "toNodeId": "dm16-a11",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w62",
        "fromNodeId": "dm16-s1",
        "toNodeId": "dm16-a11",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w63",
        "fromNodeId": "dm16-s0",
        "toNodeId": "dm16-a11",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w64",
        "fromNodeId": "dm16-a11",
        "toNodeId": "dm16-y11",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w65",
        "fromNodeId": "dm16-grp3",
        "toNodeId": "dm16-a12",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w66",
        "fromNodeId": "dm16-ns1",
        "toNodeId": "dm16-a12",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w67",
        "fromNodeId": "dm16-ns0",
        "toNodeId": "dm16-a12",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w68",
        "fromNodeId": "dm16-a12",
        "toNodeId": "dm16-y12",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w69",
        "fromNodeId": "dm16-grp3",
        "toNodeId": "dm16-a13",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w70",
        "fromNodeId": "dm16-ns1",
        "toNodeId": "dm16-a13",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w71",
        "fromNodeId": "dm16-s0",
        "toNodeId": "dm16-a13",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w72",
        "fromNodeId": "dm16-a13",
        "toNodeId": "dm16-y13",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w73",
        "fromNodeId": "dm16-grp3",
        "toNodeId": "dm16-a14",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w74",
        "fromNodeId": "dm16-s1",
        "toNodeId": "dm16-a14",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w75",
        "fromNodeId": "dm16-ns0",
        "toNodeId": "dm16-a14",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w76",
        "fromNodeId": "dm16-a14",
        "toNodeId": "dm16-y14",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w77",
        "fromNodeId": "dm16-grp3",
        "toNodeId": "dm16-a15",
        "toPin": 0
      },
      {
        "id": "demux-1to16-w78",
        "fromNodeId": "dm16-s1",
        "toNodeId": "dm16-a15",
        "toPin": 1
      },
      {
        "id": "demux-1to16-w79",
        "fromNodeId": "dm16-s0",
        "toNodeId": "dm16-a15",
        "toPin": 2
      },
      {
        "id": "demux-1to16-w80",
        "fromNodeId": "dm16-a15",
        "toNodeId": "dm16-y15",
        "toPin": 0
      }
    ]
  },
  {
    "id": "bcd-7segment",
    "name": "BCD to 7-Segment Display",
    "tag": "7-Seg LED",
    "category": "Displays",
    "description": "Decodes 4-bit BCD (A=8, B=4, C=2, D=1) to drive segments a\u2013g and a live 7-Segment LED Display (digits 0\u20139).",
    "nodes": [
      {
        "id": "s7-a",
        "type": "INPUT",
        "label": "A",
        "value": 0,
        "x": 40,
        "y": 80
      },
      {
        "id": "s7-b",
        "type": "INPUT",
        "label": "B",
        "value": 1,
        "x": 40,
        "y": 240
      },
      {
        "id": "s7-c",
        "type": "INPUT",
        "label": "C",
        "value": 0,
        "x": 40,
        "y": 410
      },
      {
        "id": "s7-d",
        "type": "INPUT",
        "label": "D",
        "value": 1,
        "x": 40,
        "y": 580
      },
      {
        "id": "s7-nb",
        "type": "NOT",
        "x": 210,
        "y": 220
      },
      {
        "id": "s7-nc",
        "type": "NOT",
        "x": 210,
        "y": 390
      },
      {
        "id": "s7-nd",
        "type": "NOT",
        "x": 210,
        "y": 560
      },
      {
        "id": "s7-xnor-bd",
        "type": "XNOR",
        "x": 210,
        "y": 50,
        "inputCount": 2
      },
      {
        "id": "s7-xnor-cd",
        "type": "XNOR",
        "x": 210,
        "y": 135,
        "inputCount": 2
      },
      {
        "id": "s7-xor-bc",
        "type": "XOR",
        "x": 210,
        "y": 650,
        "inputCount": 2
      },
      {
        "id": "s7-p-nbnd",
        "type": "AND",
        "x": 410,
        "y": 290,
        "inputCount": 2
      },
      {
        "id": "s7-p-cnd",
        "type": "AND",
        "x": 410,
        "y": 375,
        "inputCount": 2
      },
      {
        "id": "s7-p-nbc",
        "type": "AND",
        "x": 410,
        "y": 460,
        "inputCount": 2
      },
      {
        "id": "s7-p-bncd",
        "type": "AND",
        "x": 410,
        "y": 545,
        "inputCount": 3
      },
      {
        "id": "s7-p-ncnd",
        "type": "AND",
        "x": 410,
        "y": 645,
        "inputCount": 2
      },
      {
        "id": "s7-p-bnc",
        "type": "AND",
        "x": 410,
        "y": 730,
        "inputCount": 2
      },
      {
        "id": "s7-p-bnd",
        "type": "AND",
        "x": 410,
        "y": 815,
        "inputCount": 2
      },
      {
        "id": "s7-ga",
        "type": "OR",
        "x": 640,
        "y": 50,
        "inputCount": 3
      },
      {
        "id": "s7-gb",
        "type": "OR",
        "x": 640,
        "y": 155,
        "inputCount": 2
      },
      {
        "id": "s7-gc",
        "type": "OR",
        "x": 640,
        "y": 245,
        "inputCount": 3
      },
      {
        "id": "s7-ge",
        "type": "OR",
        "x": 640,
        "y": 360,
        "inputCount": 2
      },
      {
        "id": "s7-gd",
        "type": "OR",
        "x": 810,
        "y": 430,
        "inputCount": 4
      },
      {
        "id": "s7-gf",
        "type": "OR",
        "x": 640,
        "y": 595,
        "inputCount": 4
      },
      {
        "id": "s7-gg",
        "type": "OR",
        "x": 640,
        "y": 725,
        "inputCount": 3
      },
      {
        "id": "s7-out-a",
        "type": "OUTPUT",
        "label": "a",
        "x": 1020,
        "y": 60
      },
      {
        "id": "s7-out-b",
        "type": "OUTPUT",
        "label": "b",
        "x": 1020,
        "y": 155
      },
      {
        "id": "s7-out-c",
        "type": "OUTPUT",
        "label": "c",
        "x": 1020,
        "y": 250
      },
      {
        "id": "s7-out-d",
        "type": "OUTPUT",
        "label": "d",
        "x": 1020,
        "y": 345
      },
      {
        "id": "s7-out-e",
        "type": "OUTPUT",
        "label": "e",
        "x": 1020,
        "y": 440
      },
      {
        "id": "s7-out-f",
        "type": "OUTPUT",
        "label": "f",
        "x": 1020,
        "y": 535
      },
      {
        "id": "s7-out-g",
        "type": "OUTPUT",
        "label": "g",
        "x": 1020,
        "y": 630
      },
      {
        "id": "s7-disp",
        "type": "SEVEN_SEG",
        "label": "7-SEG",
        "x": 1170,
        "y": 250
      }
    ],
    "wires": [
      {
        "id": "bcd-7segment-w1",
        "fromNodeId": "s7-ga",
        "toNodeId": "s7-out-a",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w2",
        "fromNodeId": "s7-gb",
        "toNodeId": "s7-out-b",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w3",
        "fromNodeId": "s7-gc",
        "toNodeId": "s7-out-c",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w4",
        "fromNodeId": "s7-gd",
        "toNodeId": "s7-out-d",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w5",
        "fromNodeId": "s7-ge",
        "toNodeId": "s7-out-e",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w6",
        "fromNodeId": "s7-gf",
        "toNodeId": "s7-out-f",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w7",
        "fromNodeId": "s7-gg",
        "toNodeId": "s7-out-g",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w8",
        "fromNodeId": "s7-ga",
        "toNodeId": "s7-disp",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w9",
        "fromNodeId": "s7-gb",
        "toNodeId": "s7-disp",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w10",
        "fromNodeId": "s7-gc",
        "toNodeId": "s7-disp",
        "toPin": 2
      },
      {
        "id": "bcd-7segment-w11",
        "fromNodeId": "s7-gd",
        "toNodeId": "s7-disp",
        "toPin": 3
      },
      {
        "id": "bcd-7segment-w12",
        "fromNodeId": "s7-ge",
        "toNodeId": "s7-disp",
        "toPin": 4
      },
      {
        "id": "bcd-7segment-w13",
        "fromNodeId": "s7-gf",
        "toNodeId": "s7-disp",
        "toPin": 5
      },
      {
        "id": "bcd-7segment-w14",
        "fromNodeId": "s7-gg",
        "toNodeId": "s7-disp",
        "toPin": 6
      },
      {
        "id": "bcd-7segment-w15",
        "fromNodeId": "s7-b",
        "toNodeId": "s7-nb",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w16",
        "fromNodeId": "s7-c",
        "toNodeId": "s7-nc",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w17",
        "fromNodeId": "s7-d",
        "toNodeId": "s7-nd",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w18",
        "fromNodeId": "s7-b",
        "toNodeId": "s7-xnor-bd",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w19",
        "fromNodeId": "s7-d",
        "toNodeId": "s7-xnor-bd",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w20",
        "fromNodeId": "s7-c",
        "toNodeId": "s7-xnor-cd",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w21",
        "fromNodeId": "s7-d",
        "toNodeId": "s7-xnor-cd",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w22",
        "fromNodeId": "s7-b",
        "toNodeId": "s7-xor-bc",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w23",
        "fromNodeId": "s7-c",
        "toNodeId": "s7-xor-bc",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w24",
        "fromNodeId": "s7-nb",
        "toNodeId": "s7-p-nbnd",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w25",
        "fromNodeId": "s7-nd",
        "toNodeId": "s7-p-nbnd",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w26",
        "fromNodeId": "s7-c",
        "toNodeId": "s7-p-cnd",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w27",
        "fromNodeId": "s7-nd",
        "toNodeId": "s7-p-cnd",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w28",
        "fromNodeId": "s7-nb",
        "toNodeId": "s7-p-nbc",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w29",
        "fromNodeId": "s7-c",
        "toNodeId": "s7-p-nbc",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w30",
        "fromNodeId": "s7-b",
        "toNodeId": "s7-p-bncd",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w31",
        "fromNodeId": "s7-nc",
        "toNodeId": "s7-p-bncd",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w32",
        "fromNodeId": "s7-d",
        "toNodeId": "s7-p-bncd",
        "toPin": 2
      },
      {
        "id": "bcd-7segment-w33",
        "fromNodeId": "s7-nc",
        "toNodeId": "s7-p-ncnd",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w34",
        "fromNodeId": "s7-nd",
        "toNodeId": "s7-p-ncnd",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w35",
        "fromNodeId": "s7-b",
        "toNodeId": "s7-p-bnc",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w36",
        "fromNodeId": "s7-nc",
        "toNodeId": "s7-p-bnc",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w37",
        "fromNodeId": "s7-b",
        "toNodeId": "s7-p-bnd",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w38",
        "fromNodeId": "s7-nd",
        "toNodeId": "s7-p-bnd",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w39",
        "fromNodeId": "s7-a",
        "toNodeId": "s7-ga",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w40",
        "fromNodeId": "s7-c",
        "toNodeId": "s7-ga",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w41",
        "fromNodeId": "s7-xnor-bd",
        "toNodeId": "s7-ga",
        "toPin": 2
      },
      {
        "id": "bcd-7segment-w42",
        "fromNodeId": "s7-nb",
        "toNodeId": "s7-gb",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w43",
        "fromNodeId": "s7-xnor-cd",
        "toNodeId": "s7-gb",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w44",
        "fromNodeId": "s7-b",
        "toNodeId": "s7-gc",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w45",
        "fromNodeId": "s7-nc",
        "toNodeId": "s7-gc",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w46",
        "fromNodeId": "s7-d",
        "toNodeId": "s7-gc",
        "toPin": 2
      },
      {
        "id": "bcd-7segment-w47",
        "fromNodeId": "s7-p-nbnd",
        "toNodeId": "s7-ge",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w48",
        "fromNodeId": "s7-p-cnd",
        "toNodeId": "s7-ge",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w49",
        "fromNodeId": "s7-a",
        "toNodeId": "s7-gd",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w50",
        "fromNodeId": "s7-ge",
        "toNodeId": "s7-gd",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w51",
        "fromNodeId": "s7-p-nbc",
        "toNodeId": "s7-gd",
        "toPin": 2
      },
      {
        "id": "bcd-7segment-w52",
        "fromNodeId": "s7-p-bncd",
        "toNodeId": "s7-gd",
        "toPin": 3
      },
      {
        "id": "bcd-7segment-w53",
        "fromNodeId": "s7-a",
        "toNodeId": "s7-gf",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w54",
        "fromNodeId": "s7-p-ncnd",
        "toNodeId": "s7-gf",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w55",
        "fromNodeId": "s7-p-bnc",
        "toNodeId": "s7-gf",
        "toPin": 2
      },
      {
        "id": "bcd-7segment-w56",
        "fromNodeId": "s7-p-bnd",
        "toNodeId": "s7-gf",
        "toPin": 3
      },
      {
        "id": "bcd-7segment-w57",
        "fromNodeId": "s7-a",
        "toNodeId": "s7-gg",
        "toPin": 0
      },
      {
        "id": "bcd-7segment-w58",
        "fromNodeId": "s7-xor-bc",
        "toNodeId": "s7-gg",
        "toPin": 1
      },
      {
        "id": "bcd-7segment-w59",
        "fromNodeId": "s7-p-cnd",
        "toNodeId": "s7-gg",
        "toPin": 2
      }
    ]
  }
];

const stripIscLabel = (str = '') =>
  String(str)
    .replace(/\bISC\s*Class\s*\d+\b/gi, '')
    .replace(/\bISC\b\s*[-–—:•|]*\s*/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

const cleanPreset = (p, fallbackCategory) => {
  const cleanedTag = stripIscLabel(p.tag || '');
  const cleanedName = stripIscLabel(p.name || '');
  return {
    category: fallbackCategory,
    ...p,
    name: cleanedName || p.name,
    tag: cleanedTag || 'Circuit',
  };
};

export const mergeCircuitPresets = (basePresets = []) => {
  const seenIds = new Set();
  const merged = [];
  basePresets.forEach((p) => {
    if (!p || !p.id || seenIds.has(p.id)) return;
    seenIds.add(p.id);
    merged.push(cleanPreset(p, 'Core Presets'));
  });
  EXTRA_CIRCUIT_PRESETS.forEach((p) => {
    if (!p || !p.id || seenIds.has(p.id)) return;
    seenIds.add(p.id);
    merged.push(cleanPreset(p, p.category || 'Combinational'));
  });
  return merged;
};
