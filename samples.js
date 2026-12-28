const SAMPLES = {
  "arm": {
    "close": {
      "row": 0,
      "winner": 13,
      "command": [
        0.0,
        0.75
      ],
      "legal": [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24
      ],
      "scored": [
        13
      ]
    },
    "far": {
      "row": 0,
      "winner": 0,
      "command": [
        -1.5,
        -1.5
      ],
      "legal": [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24
      ],
      "scored": [
        0,
        1,
        5,
        10,
        15,
        20,
        21
      ]
    },
    "obstructed": {
      "row": 5,
      "winner": 7,
      "command": [
        -0.75,
        0.0
      ],
      "legal": [
        1,
        2,
        3,
        4,
        7,
        8,
        9,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24
      ],
      "scored": [
        7,
        8
      ]
    },
    "near-boundary": {
      "row": 319,
      "winner": 12,
      "command": [
        0.0,
        0.0
      ],
      "legal": [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        10,
        11,
        12
      ],
      "scored": [
        12
      ]
    }
  },
  "heat": {
    "95": {
      "room": {
        "events": [
          false,
          true,
          false,
          false,
          false,
          false
        ],
        "starts": 6,
        "threshold": 0.608,
        "hours": 325.25
      },
      "coil": {
        "events": [
          true,
          true,
          true,
          true,
          true,
          true
        ],
        "starts": 5,
        "threshold": 1.0,
        "hours": 325.25
      }
    },
    "97": {
      "room": {
        "events": [
          false,
          true,
          false,
          false,
          false,
          false
        ],
        "starts": 2,
        "threshold": 0.673,
        "hours": 325.25
      },
      "coil": {
        "events": [
          true,
          true,
          true,
          true,
          true,
          true
        ],
        "starts": 1,
        "threshold": 1.155,
        "hours": 325.25
      }
    },
    "99": {
      "room": {
        "events": [
          false,
          true,
          false,
          false,
          false,
          false
        ],
        "starts": 1,
        "threshold": 0.775,
        "hours": 325.25
      },
      "coil": {
        "events": [
          true,
          true,
          true,
          true,
          true,
          true
        ],
        "starts": 0,
        "threshold": 1.301,
        "hours": 325.25
      }
    }
  }
};
