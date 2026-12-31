import {cwClassify,cwParseControlRows,cwShouldScan,cwRepairKey,cwBenign} from "./continuity-policy.mjs";
const cases=[
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "ACTIVE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "CHECKPOINT_PRESENT"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": null,
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "MISSING_DAY_STATE"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "03:00",
      "state": null,
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "QUIET_BEFORE_PLAN"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "PANEL_EXPECTED",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "PANEL_NOT_VERIFIED"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "ACTIVE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T12:03:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "TRANSITION_GRACE"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "AWAITING_CHOICE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "WAITING_FOR_OWNER"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "ACTIVE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "PANEL_GAP"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "ACTIVE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ],
        [
          "T2",
          "Extra",
          "2027-01-01",
          "needsAction"
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "PANEL_EXTRA"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "ACTIVE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ],
        [
          "T2",
          "Old",
          "2026-12-31",
          "needsAction"
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "STALE_DAY_ROW"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "ACTIVE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": []
    },
    "CHECKPOINT_MISSING"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "ACTIVE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T11:50:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "MIRROR_STALE"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "ACTIVE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "T",
          "2027-01-01",
          "completed",
          "2027-01-01T11:59:00.000Z"
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "RESPONSE_GRACE"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "ACTIVE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "T",
          "2027-01-01",
          "completed",
          "2027-01-01T11:50:00.000Z"
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "UNPROCESSED_RESPONSE"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "ACTIVE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T11:50:00.000Z",
          "",
          "POSTED",
          "2027-01-01T11:50:00.000Z",
          "2027-01-01T11:50:00.000Z"
        ]
      ]
    },
    "CHECKPOINT_NOT_RECONCILED"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "ACTIVE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [
        [
          "P",
          "PAUSE_SET",
          "2027-01-01",
          "HOUSEHOLD",
          "2027-01-01T10:00:00.000Z",
          "2027-01-02T06:00:00.000Z",
          "",
          "owner"
        ]
      ],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "PAUSE_SCOPE_ACTIVE"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "ACTIVE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [
        [
          "P",
          "PAUSE_SET",
          "2026-12-31",
          "HOUSEHOLD",
          "2026-12-31T10:00:00.000Z",
          "2027-01-01T06:00:00.000Z",
          "",
          "owner"
        ]
      ],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "CHECKPOINT_PRESENT"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "ACTIVE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "not json",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "MALFORMED_STATE"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "ACTIVE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-01T11:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "STATE_EXPIRED"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "WAKE_READY",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "WAITING_FOR_OWNER"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "QUIET",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "owner paused",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T12:05:00.000Z",
          "",
          "READY",
          "2027-01-01T12:05:00.000Z",
          "",
          "",
          ""
        ]
      ]
    },
    "INTENTIONAL_QUIET"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "ACTIVE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T11:50:00.000Z",
          "",
          "READY",
          "2027-01-01T11:50:00.000Z"
        ]
      ]
    },
    "CHECKPOINT_LATE"
  ],
  [
    {
      "now": "2027-01-01T12:00:00.000Z",
      "day": "2027-01-01",
      "localTime": "06:00",
      "state": [
        "STATE-1",
        "2027-01-01",
        "PANEL-1",
        "ACTIVE",
        "HOUSEHOLD",
        "2027-01-01T11:50:00.000Z",
        "2027-01-01T11:53:00.000Z",
        "[\"T1\"]",
        "TM1",
        "",
        "OWNER-1",
        "2027-01-02T06:00:00.000Z"
      ],
      "mirrorAt": "2027-01-01T12:00:00.000Z",
      "overrides": [],
      "tasks": [
        [
          "T1",
          "Test",
          "2027-01-01",
          "needsAction",
          "",
          "",
          ""
        ]
      ],
      "timers": [
        [
          "TM1",
          "AT",
          "",
          "2027-01-01T11:59:00.000Z",
          "",
          "POSTED",
          "2027-01-01T11:59:00.000Z",
          "2027-01-01T11:59:00.000Z"
        ]
      ]
    },
    "CHECKPOINT_PROCESSING"
  ]
];
const controlCases=[
  [
    [
      [
        "mode",
        "ARMED"
      ],
      [
        "scan_interval_minutes",
        "5"
      ],
      [
        "repair_grace_seconds",
        "240"
      ],
      [
        "check_request_id",
        ""
      ],
      [
        "schema_version",
        "1"
      ]
    ],
    "ARMED"
  ],
  [
    [
      [
        "mode",
        "OFF"
      ],
      [
        "scan_interval_minutes",
        "5"
      ],
      [
        "repair_grace_seconds",
        "240"
      ],
      [
        "check_request_id",
        ""
      ],
      [
        "schema_version",
        "1"
      ]
    ],
    "OFF"
  ],
  [
    [
      [
        "mode",
        "ARMED"
      ],
      [
        "scan_interval_minutes",
        "1"
      ],
      [
        "repair_grace_seconds",
        "240"
      ],
      [
        "check_request_id",
        ""
      ],
      [
        "schema_version",
        "1"
      ]
    ],
    null
  ],
  [
    [
      [
        "mode",
        "ARMED"
      ],
      [
        "scan_interval_minutes",
        "5"
      ],
      [
        "repair_grace_seconds",
        "5"
      ],
      [
        "check_request_id",
        ""
      ],
      [
        "schema_version",
        "1"
      ]
    ],
    null
  ],
  [
    [
      [
        "mode",
        "ARMED"
      ],
      [
        "scan_interval_minutes",
        "5"
      ],
      [
        "repair_grace_seconds",
        "240"
      ],
      [
        "check_request_id",
        ""
      ],
      [
        "schema_version",
        "1"
      ],
      [
        "mode",
        "OFF"
      ]
    ],
    null
  ],
  [
    [
      [
        "mode",
        "ARMED"
      ],
      [
        "scan_interval_minutes",
        "5"
      ],
      [
        "repair_grace_seconds",
        "240"
      ],
      [
        "check_request_id",
        "bad string"
      ],
      [
        "schema_version",
        "1"
      ]
    ],
    null
  ]
];
const scanCases=[
  [
    {
      "mode": "ARMED",
      "interval": 5,
      "graceMs": 240000,
      "request": ""
    },
    [],
    "SCAN"
  ],
  [
    {
      "mode": "OFF",
      "interval": 5,
      "graceMs": 240000,
      "request": ""
    },
    [],
    "CONTROL_OFF"
  ],
  [
    null,
    [],
    "CONTROL_INVALID"
  ],
  [
    {
      "mode": "ARMED",
      "interval": 10,
      "graceMs": 240000,
      "request": ""
    },
    [
      "2027-01-01T11:55:00Z",
      "OK",
      "",
      "",
      "",
      ""
    ],
    "WAIT_INTERVAL"
  ],
  [
    {
      "mode": "ARMED",
      "interval": 10,
      "graceMs": 240000,
      "request": "NEW"
    },
    [
      "2027-01-01T11:55:00Z",
      "OK",
      "",
      "",
      "",
      "OLD"
    ],
    "SCAN"
  ],
  [
    {
      "mode": "ARMED",
      "interval": 10,
      "graceMs": 240000,
      "request": "SAME"
    },
    [
      "2027-01-01T11:55:00Z",
      "OK",
      "",
      "",
      "",
      "SAME"
    ],
    "WAIT_INTERVAL"
  ]
];
for(const [x,w] of cases)if(cwClassify(x)!==w)throw Error("Mismatch "+w);
for(const [x,w] of controlCases)if((cwParseControlRows(x)?.mode??null)!==w)throw Error("Control mismatch");
for(const [x,p,w] of scanCases)if(cwShouldScan(x,p,"2027-01-01T12:00:00.000Z")!==w)throw Error("Cadence mismatch");
if(cwRepairKey(cases[0][0],"PANEL_GAP")!==cwRepairKey(cases[0][0],"PANEL_GAP"))throw Error("Repair key unstable");
if(!cwBenign("CHECKPOINT_PRESENT")||cwBenign("PANEL_GAP"))throw Error("Defect classification");
console.log("PASS "+(cases.length+controlCases.length+scanCases.length+2)+" reference checks");
