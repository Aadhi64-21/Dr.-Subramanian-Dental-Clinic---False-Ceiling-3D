var APP_DATA = {
  "scenes": [
    {
      "id": "0-entry",
      "name": "ENTRY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.0209779945853672,
          "pitch": 0.0779320588434409,
          "rotation": 3.141592653589793,
          "target": "3-waiting"
        },
        {
          "yaw": -0.02097794059299929,
          "pitch": -0.005856696397962935,
          "rotation": 0,
          "target": "4-reception"
        },
        {
          "yaw": -0.7604357421397197,
          "pitch": 0.05044056207928449,
          "rotation": 3.141592653589793,
          "target": "1-basement-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-basement-",
      "name": "BASEMENT ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.03539395150768598,
        "pitch": 0.0032668577312122693,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": 0.4197208189831141,
          "pitch": -0.04429594660361147,
          "rotation": 0.7853981633974483,
          "target": "0-entry"
        },
        {
          "yaw": -0.1877902070226618,
          "pitch": 0.03256915118380377,
          "rotation": 0,
          "target": "2-basement-dental-op"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-basement-dental-op",
      "name": "BASEMENT DENTAL OP",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": -2.50269949033283,
          "pitch": 0.014455006682418059,
          "rotation": 0,
          "target": "1-basement-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-waiting",
      "name": "WAITING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0,
          "pitch": 0,
          "rotation": 0,
          "target": "4-reception"
        },
        {
          "yaw": -2.5388278018817836,
          "pitch": -0.06846903455452313,
          "rotation": 0,
          "target": "6-first-floor-stairs"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-reception",
      "name": "RECEPTION",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.060966304803852,
          "pitch": 0.021709249912735373,
          "rotation": 0,
          "target": "3-waiting"
        },
        {
          "yaw": 0.24869501015394846,
          "pitch": 0.046555600080374404,
          "rotation": 0,
          "target": "5-mrd"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-mrd",
      "name": "MRD",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.1396773326303666,
          "pitch": 0.17677418064402417,
          "rotation": 3.141592653589793,
          "target": "4-reception"
        },
        {
          "yaw": -1.5139950182825572,
          "pitch": -0.01306179072963154,
          "rotation": 0,
          "target": "3-waiting"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-first-floor-stairs",
      "name": "FIRST FLOOR STAIRS",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.03897967430262028,
        "pitch": 0.0468261561369232,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": 0.3431771556494443,
          "pitch": 0.012335757147937443,
          "rotation": 1.5707963267948966,
          "target": "7-first-floor-lobby"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-first-floor-lobby",
      "name": "FIRST FLOOR LOBBY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -1.4414880590000756,
        "pitch": -0.02564649559944243,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": -1.3538099932853527,
          "pitch": -0.01854383356086231,
          "rotation": 0,
          "target": "8-dental-op-01"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-dental-op-01",
      "name": "DENTAL OP 01",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": 3.0872740679960247,
          "pitch": 0.09985093111693644,
          "rotation": 0.7853981633974483,
          "target": "9-dental-op-02"
        },
        {
          "yaw": 2.88013933049098,
          "pitch": 0.07897573701498217,
          "rotation": 0,
          "target": "10-dental-op-03"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-dental-op-02",
      "name": "DENTAL OP 02",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": -1.2212339442380902,
          "pitch": -0.030178557907051484,
          "rotation": 0,
          "target": "8-dental-op-01"
        },
        {
          "yaw": 0.10112902634917198,
          "pitch": -0.003356522824702779,
          "rotation": 0,
          "target": "10-dental-op-03"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-dental-op-03",
      "name": "DENTAL OP 03",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": 1.2527936326815858,
          "pitch": 0.15250410176495244,
          "rotation": 0,
          "target": "9-dental-op-02"
        },
        {
          "yaw": 2.181403008052545,
          "pitch": 0.15864730904706192,
          "rotation": 3.141592653589793,
          "target": "7-first-floor-lobby"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-second-floor-lobby",
      "name": "SECOND FLOOR LOBBY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.9159031596478684,
          "pitch": 0.00868581660817469,
          "rotation": 0,
          "target": "13-pediatric"
        },
        {
          "yaw": 1.7834528893373012,
          "pitch": 0.00817853588416284,
          "rotation": 0,
          "target": "14-office"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-second-floor-lobby",
      "name": "SECOND FLOOR LOBBY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -2.9503038480496677,
        "pitch": 0.021093443775251686,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": -2.6692356361722105,
          "pitch": 0.06545539394776156,
          "rotation": 0.7853981633974483,
          "target": "14-office"
        },
        {
          "yaw": 3.106917898803907,
          "pitch": 0.047013138488326334,
          "rotation": 0,
          "target": "13-pediatric"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-pediatric",
      "name": "PEDIATRIC",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.5382221029815817,
          "pitch": 0.01894411264559892,
          "rotation": 5.497787143782138,
          "target": "14-office"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-office",
      "name": "OFFICE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.642847577057138,
          "pitch": 0.0016357071768329234,
          "rotation": 0.7853981633974483,
          "target": "15-md-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-md-room",
      "name": "MD ROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.62745988326793,
          "pitch": -0.004406997691695835,
          "rotation": 0,
          "target": "16-autoclave"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-autoclave",
      "name": "AUTOCLAVE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [],
      "infoHotspots": []
    }
  ],
  "name": "DR. SUBRAMANIAN DENTAL CLINIC - FALSE CEILING",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
