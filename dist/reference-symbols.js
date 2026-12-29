export const referenceSymbols = {
  arrowDestination: {
    info: {
      category: 'others',
      type: 'arrow',
      tagType: 'arrows',
      duplicateTag: 'true',
      iconY: '15',
      iconX: '0',
      width: '60',
      height: '120',
      isTappedOnSimulation: 'false',
      name: 'Destination Arrow',
      description: 'Destination Arrow',
      tagSize: '18',
      marginV: '-10',
      marginH: '0',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [{ id: '0', tag: '', direction: '0', type: 'arrow', dx: '0.0', dy: '-60.0' }],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'fillPath1', type: 'main', style: 'fill' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 30,0 L 30,93.5 M 30,93.5 L 40,120 L 20,120 Z' },
        styles: {},
      },
      fillPath1: { tag: 'path', attrs: { d: 'M 30,93.5 L 40,120 L 20,120 Z' }, styles: {} },
    },
  },
  arrowSource: {
    info: {
      category: 'others',
      type: 'arrow',
      tagType: 'arrows',
      duplicateTag: 'false',
      iconY: '15',
      iconX: '0',
      width: '60',
      height: '120',
      isTappedOnSimulation: 'false',
      name: 'Source Arrow',
      description: 'Source Arrow',
      tagSize: '18',
      marginV: '-10',
      marginH: '0',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [{ id: '0', tag: '', direction: '0', type: 'arrow', dx: '0.0', dy: '-60.0' }],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'fillPath1', type: 'main', style: 'fill' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 30,0 L 30,93.5 M 20,93.5 L 40,93.5 L 30,120 Z' },
        styles: {},
      },
      fillPath1: { tag: 'path', attrs: { d: 'M 20,93.5 L 40,93.5 L 30,120 Z' }, styles: {} },
    },
  },
  battery: {
    info: {
      category: 'sources',
      type: 'source',
      tagType: 'powerSupply',
      width: '60',
      height: '120',
      name: 'Battery',
      description: 'Battery',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          {
            id: '0',
            tag: '+',
            direction: '0',
            type: 'source',
            value: 'plus',
            dx: '0.0',
            dy: '-60.0',
          },
          {
            id: '1',
            tag: '-',
            direction: '2',
            type: 'source',
            value: 'negative',
            dx: '0.0',
            dy: '60.0',
          },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [{ id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] }],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 30,0 L 30,52.5 M 2,52.5 L 58,52.5 M 16,67.5 L 44,67.5 M 30,67.5 L 30,120' },
        styles: {},
      },
    },
  },
  breaker1p: {
    info: {
      category: 'protections',
      type: 'switch',
      tagType: 'breakers',
      width: '120',
      height: '120',
      name: 'Circuit Breaker 1P',
      description: 'Circuit Breaker 1P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 55,32 L 65,42 M 65,32 L 55,42',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 55,32 L 65,42 M 65,32 L 55,42',
        },
        styles: {},
      },
    },
  },
  breaker2p: {
    info: {
      category: 'protections',
      duplicateTag: 'false',
      type: 'switch',
      width: '120',
      height: '120',
      tagType: 'breakers',
      name: 'Circuit Breaker 2P',
      description: 'Circuit Breaker 2P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 85,32 L 95,42 M 95,32 L 85,42',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.13,60 L 30.63,60 M 27.13,60 L 23.53,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 85,32 L 95,42 M 95,32 L 85,42',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.03,60 L 37.53,60 M 34.03,60 L 30.43,60',
      },
    },
  },
  breaker3p: {
    info: {
      category: 'protections',
      duplicateTag: 'false',
      type: 'switch',
      width: '180',
      height: '120',
      tagType: 'breakers',
      name: 'Circuit Breaker 3P',
      description: 'Circuit Breaker 3P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 180 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-60.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-60.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '60.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '60.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 85,32 L 95,42 M 95,32 L 85,42 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 145,32 L 155,42 M 155,32 L 145,42',
        },
        styles: {},
        fine: 'M 141.13,60 L 135.63,60 M 132.13,60 L 126.63,60 M 123.13,60 L 117.63,60 M 114.13,60 L 108.63,60 M 105.13,60 L 99.63,60 M 96.13,60 L 90.63,60 M 87.13,60 L 81.63,60 M 78.13,60 L 72.63,60 M 69.13,60 L 63.63,60 M 60.13,60 L 54.63,60 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 85,32 L 95,42 M 95,32 L 85,42 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 145,32 L 155,42 M 155,32 L 145,42',
        },
        styles: {},
        fine: 'M 148.03,60 L 142.53,60 M 139.03,60 L 133.53,60 M 130.03,60 L 124.53,60 M 121.03,60 L 115.53,60 M 112.03,60 L 106.53,60 M 103.03,60 L 97.53,60 M 94.03,60 L 88.53,60 M 85.03,60 L 79.53,60 M 76.03,60 L 70.53,60 M 67.03,60 L 61.53,60 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60',
      },
    },
  },
  breaker4p: {
    info: {
      category: 'protections',
      duplicateTag: 'false',
      type: 'switch',
      width: '240',
      height: '120',
      tagType: 'breakers',
      name: 'Circuit Breaker 4P',
      description: 'Circuit Breaker 4P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 240 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-90.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-90.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
          { id: '6', tag: '7', direction: '0', type: 'contact', dx: '90.0', dy: '-60.0' },
          { id: '7', tag: '8', direction: '2', type: 'contact', dx: '90.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '0,1' },
      { id: '3', nodeId1: '6', nodeId2: '7', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 85,32 L 95,42 M 95,32 L 85,42 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 145,32 L 155,42 M 155,32 L 145,42 M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 195,38 M 205,32 L 215,42 M 215,32 L 205,42',
        },
        styles: {},
        fine: 'M 201.13,60 L 195.63,60 M 192.13,60 L 186.63,60 M 183.13,60 L 177.63,60 M 174.13,60 L 168.63,60 M 165.13,60 L 159.63,60 M 156.13,60 L 150.63,60 M 147.13,60 L 141.63,60 M 138.13,60 L 132.63,60 M 129.13,60 L 123.63,60 M 120.13,60 L 114.63,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 85,32 L 95,42 M 95,32 L 85,42 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 145,32 L 155,42 M 155,32 L 145,42 M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 208.4,35 M 205,32 L 215,42 M 215,32 L 205,42',
        },
        styles: {},
        fine: 'M 208.03,60 L 202.53,60 M 199.03,60 L 193.53,60 M 190.03,60 L 184.53,60 M 181.03,60 L 175.53,60 M 172.03,60 L 166.53,60 M 163.03,60 L 157.53,60 M 154.03,60 L 148.53,60 M 145.03,60 L 139.53,60 M 136.03,60 L 130.53,60 M 127.03,60 L 121.53,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60',
      },
    },
  },
  buttonCON: {
    info: {
      category: 'switches',
      type: 'button',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Push Button CON',
      description: 'Push Button CON',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' },
      { id: '0', nodeId1: '0', nodeId2: '2', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 49.3,60 L 43.8,60 M 40.3,60 L 34.8,60 M 31.3,60 L 25.8,60 M 22.3,60 L 20.5,60 M 29.5,50 L 20.5,50 L 20.5,70 L 29.5,70',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 68.3,60 L 62.8,60 M 59.3,60 L 53.8,60 M 50.3,60 L 44.8,60 M 41.3,60 L 39.5,60 M 48.5,50 L 39.5,50 L 39.5,70 L 48.5,70',
      },
    },
  },
  buttonCrossover: {
    info: {
      category: 'switches',
      duplicateTag: 'false',
      type: 'button',
      width: '120',
      height: '120',
      tagType: 'switches',
      name: 'Push Button Crossover',
      description: 'Push Button Crossover',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '3', type: 'nc', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '1', type: 'nc', enableFrames: '1,0' },
      { id: '2', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '3', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,38 L 44,38 M 90,0 L 90,38 L 76,38 M 30,120 L 30,82 L 44,82 M 90,120 L 90,82 L 76,82 M 42,33 L 78,87 M 78,33 L 42,87',
        },
        styles: {},
        fine: 'M 58.8,60 L 53.3,60 M 49.8,60 L 44.3,60 M 40.8,60 L 35.3,60 M 31.8,60 L 26.3,60 M 31,50 L 22,50 L 22,70 L 31,70',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,120 M 90,0 L 90,120 M 25,38 L 35,38 M 25,82 L 35,82 M 85,38 L 95,38 M 85,82 L 95,82',
        },
        styles: {},
        fine: 'M 28.8,60 L 23.3,60 M 19.8,60 L 14.3,60 M 10.8,60 L 5.3,60 M 1.8,60 L 0,60 M 9,50 L 0,50 L 0,70 L 9,70',
      },
    },
  },
  buttonNC: {
    info: {
      category: 'switches',
      type: 'button',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Push Button NC',
      description: 'Push Button NC',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5' },
        styles: {},
        fine: 'M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60 M 39.55,60 L 37.75,60 M 46.75,50 L 37.75,50 L 37.75,70 L 46.75,70',
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5' },
        styles: {},
        fine: 'M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60 M 46.08,60 L 44.28,60 M 53.28,50 L 44.28,50 L 44.28,70 L 53.28,70',
      },
    },
  },
  buttonNO: {
    info: {
      category: 'switches',
      type: 'button',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Push Button NO',
      description: 'Push Button NO',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '13', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '14', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38' },
        styles: {},
        fine: 'M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 24.13,60 L 22.33,60 M 31.33,50 L 22.33,50 L 22.33,70 L 31.33,70',
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35' },
        styles: {},
        fine: 'M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 31.03,60 L 29.23,60 M 38.23,50 L 29.23,50 L 29.23,70 L 38.23,70',
      },
    },
  },
  buttonNONC: {
    info: {
      category: 'switches',
      type: 'button',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Push Button NCNO',
      description: 'Push Button NCNO',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '13', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.55,60 L 31.05,60 M 27.55,60 L 22.05,60 M 18.55,60 L 13.05,60 M 9.55,60 L 7.75,60 M 16.75,50 L 7.75,50 L 7.75,70 L 16.75,70',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.08,60 L 37.58,60 M 34.08,60 L 28.58,60 M 25.08,60 L 19.58,60 M 16.08,60 L 14.28,60 M 23.28,50 L 14.28,50 L 14.28,70 L 23.28,70',
      },
    },
  },
  buzzer: {
    info: {
      category: 'loads',
      type: 'load',
      tagType: 'loads',
      width: '60',
      height: '120',
      name: 'Buzzer',
      description: 'Buzzer',
      marginH: '0',
      marginV: '28',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'X1', direction: '0', type: 'load', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: 'X2', direction: '2', type: 'load', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          {
            id: '1',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '1' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '2',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '1' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '3',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '1' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '4',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '5',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '6',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,48 L 42,48 M 30,120 L 30,72 L 42,72 M 62,38.5 A 21.5,21.5 0 0 0 62,81.5 Z',
        },
        styles: {},
      },
      mainFill1: { tag: 'path', attrs: { d: 'M 62,38.5 A 21.5,21.5 0 0 0 62,81.5 Z' }, styles: {} },
    },
  },
  coil: {
    info: {
      indexAuxFrame: '0',
      category: 'coils',
      tagType: 'coils',
      type: 'coil',
      width: '120',
      height: '120',
      name: 'Coil',
      description: 'Coil',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'A1', direction: '0', type: 'load', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: 'A2', direction: '2', type: 'load', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          {
            id: '1',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 36,48 L 84,48 L 84,72 L 36,72 Z M 60,0 L 60,48 M 60,72 L 60,120' },
        styles: {},
      },
      mainFill1: { tag: 'path', attrs: { d: 'M 36,48 L 84,48 L 84,72 L 36,72 Z' }, styles: {} },
    },
  },
  coilDelayOff: {
    info: {
      indexAuxFrame: '2',
      isPaid: 'true',
      category: 'coils',
      tagType: 'timerCoils',
      timerType: 'delayOff',
      type: 'coil',
      width: '120',
      height: '120',
      name: 'Off-Delay Relay Coil',
      description: 'Off-Delay Relay Coil',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'A1', direction: '0', type: 'load', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: 'A2', direction: '2', type: 'load', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainFill2', type: 'main', style: 'fill' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill' },
              { id: 'mainFill2', type: 'main', style: 'fill' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 36,48 L 84,48 L 84,72 L 36,72 Z M 60,0 L 60,48 M 60,72 L 60,120 M 50,48 L 50,72',
        },
        styles: {},
      },
      mainFill1: { tag: 'path', attrs: { d: 'M 36,48 L 84,48 L 84,72 L 36,72 Z' }, styles: {} },
      mainFill2: { tag: 'path', attrs: { d: 'M 36,48 L 50,48 L 50,72 L 36,72 Z' }, styles: {} },
    },
  },
  coilDelayOn: {
    info: {
      indexAuxFrame: '1',
      isPaid: 'true',
      category: 'coils',
      tagType: 'timerCoils',
      timerType: 'delayOn',
      type: 'coil',
      width: '120',
      height: '120',
      name: 'On-Delay Relay Coil',
      description: 'On-Delay Relay Coil',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'A1', direction: '0', type: 'load', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: 'A2', direction: '2', type: 'load', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          {
            id: '1',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 36,48 L 84,48 L 84,72 L 36,72 Z M 60,0 L 60,48 M 60,72 L 60,120 M 50,48 L 50,72',
        },
        styles: {},
        fine: 'M 36,48 L 50,72 M 50,48 L 36,72',
      },
      mainFill1: { tag: 'path', attrs: { d: 'M 36,48 L 84,48 L 84,72 L 36,72 Z' }, styles: {} },
    },
  },
  coilDelayOnOff: {
    info: {
      indexAuxFrame: '3',
      isPaid: 'true',
      category: 'coils',
      tagType: 'timerCoils',
      timerType: 'delayOnOff',
      type: 'coil',
      width: '120',
      height: '120',
      name: 'On-Off-Delay Relay Coil',
      description: 'On-Off-Delay Relay Coil',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'A1', direction: '0', type: 'load', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: 'A2', direction: '2', type: 'load', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainFill2', type: 'main', style: 'fill' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill' },
              { id: 'mainFill2', type: 'main', style: 'fill' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 22,48 L 98,48 L 98,72 L 22,72 Z M 60,0 L 60,48 M 60,72 L 60,120 M 36,48 L 36,72 M 50,48 L 50,72',
        },
        styles: {},
        fine: 'M 36,48 L 50,72 M 50,48 L 36,72',
      },
      mainFill1: { tag: 'path', attrs: { d: 'M 22,48 L 98,48 L 98,72 L 22,72 Z' }, styles: {} },
      mainFill2: { tag: 'path', attrs: { d: 'M 22,48 L 36,48 L 36,72 L 22,72 Z' }, styles: {} },
    },
  },
  coilFlasher: {
    info: {
      isPaid: 'true',
      category: 'coils',
      tagType: 'timerCoils',
      timerType: 'flash',
      type: 'coil',
      width: '120',
      height: '120',
      name: 'Flasher Relay Coil',
      description: 'Flasher Relay Coil',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'A1', direction: '0', type: 'load', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: 'A2', direction: '2', type: 'load', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          {
            id: '1',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 36,48 L 84,48 L 84,72 L 36,72 Z M 60,0 L 60,48 M 60,72 L 60,120 M 50,48 L 50,72',
        },
        styles: {},
        fine: 'M 38.5,63 L 40.8,63 L 40.8,57 L 45.2,57 L 45.2,63 L 47.5,63',
      },
      mainFill1: { tag: 'path', attrs: { d: 'M 36,48 L 84,48 L 84,72 L 36,72 Z' }, styles: {} },
    },
  },
  coilLatch: {
    info: {
      category: 'coils',
      timerType: 'latch',
      tagType: 'coils',
      type: 'coil',
      width: '120',
      height: '120',
      name: 'Impulse Relay Coil',
      description: 'Impulse Relay Coil',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'A1', direction: '0', type: 'load', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: 'A2', direction: '2', type: 'load', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          {
            id: '1',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 36,48 L 84,48 L 84,72 L 36,72 Z M 60,0 L 60,48 M 60,72 L 60,120' },
        styles: {},
        fine: 'M 45,65 L 60,65 L 60,55 L 75,55',
      },
      mainFill1: { tag: 'path', attrs: { d: 'M 36,48 L 84,48 L 84,72 L 36,72 Z' }, styles: {} },
    },
  },
  coilSolenoid: {
    info: {
      indexAuxFrame: '0',
      category: 'coils',
      tagType: 'coilsSolenoid',
      type: 'coil',
      width: '120',
      height: '120',
      name: 'Solenoid Coil',
      description: 'Solenoid Coil',
      marginV: '0',
      marginH: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'A1', direction: '0', type: 'load', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: 'A2', direction: '2', type: 'load', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          {
            id: '1',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 36,48 L 84,48 L 84,72 L 36,72 Z M 60,0 L 60,48 M 60,72 L 60,120' },
        styles: {},
        fine: 'M 84,60 L 97,60 M 91,48 L 103,48 L 91,72 L 103,72 Z',
      },
      mainFill1: { tag: 'path', attrs: { d: 'M 36,48 L 84,48 L 84,72 L 36,72 Z' }, styles: {} },
    },
  },
  contactCON: {
    info: {
      category: 'auxiliaries',
      duplicateTag: 'true',
      type: 'relayContact',
      width: '120',
      height: '120',
      tagType: 'contacts',
      name: 'Contact CON',
      description: 'Contact CON',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '1',
        nodes: [
          { id: '0', tag: '15', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '16', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '18', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '2',
        nodes: [
          { id: '0', tag: '15', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '16', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '18', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '3',
        nodes: [
          { id: '0', tag: '15', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '16', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '18', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '4',
        nodes: [
          { id: '0', tag: '95', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '96', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '98', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' },
      { id: '0', nodeId1: '0', nodeId2: '2', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '1',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_2', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_2', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '2',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_3', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_3', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '3',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_4', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_4', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '4',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_5', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_5', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
      },
      mainPath1_2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 49.5,57.5 L 12.5,57.5 M 49.5,62.5 L 12.5,62.5 M 22,50.5 A 9.5,9.5 0 0 0 22,69.5',
      },
      mainPath2_2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 68.5,57.5 L 31.5,57.5 M 68.5,62.5 L 31.5,62.5 M 41,50.5 A 9.5,9.5 0 0 0 41,69.5',
      },
      mainPath1_3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 49.5,57.5 L 20.5,57.5 M 49.5,62.5 L 20.5,62.5 M 11,50.5 A 9.5,9.5 0 0 1 11,69.5',
      },
      mainPath2_3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 68.5,57.5 L 39.5,57.5 M 68.5,62.5 L 39.5,62.5 M 30,50.5 A 9.5,9.5 0 0 1 30,69.5',
      },
      mainPath1_4: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 49.5,57.5 L 16.5,57.5 M 49.5,62.5 L 16.5,62.5 M 7,50.5 A 9.5,9.5 0 0 1 7,69.5 M 26,50.5 A 9.5,9.5 0 0 0 26,69.5',
      },
      mainPath2_4: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 68.5,57.5 L 35.5,57.5 M 68.5,62.5 L 35.5,62.5 M 26,50.5 A 9.5,9.5 0 0 1 26,69.5 M 45,50.5 A 9.5,9.5 0 0 0 45,69.5',
      },
      mainPath1_5: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 49.5,60 L 41.5,60 L 41.5,49 L 29.5,49 L 29.5,60 L 21.5,60',
      },
      mainPath2_5: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 68.5,60 L 60.5,60 L 60.5,49 L 48.5,49 L 48.5,60 L 40.5,60',
      },
    },
  },
  contactCONDelayOff: {
    info: {
      tagIndex: '2',
      isPaid: 'true',
      category: 'auxiliaries',
      duplicateTag: 'false',
      type: 'relayContact',
      tagType: 'contactors',
      timerType: 'delayOff',
      width: '120',
      height: '120',
      name: 'Off-Delay Contact CON for Contactors',
      description: 'Off-Delay Contact CON for Contactors',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '55', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '56', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '58', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' },
      { id: '0', nodeId1: '0', nodeId2: '2', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 49.5,57.5 L 20.5,57.5 M 49.5,62.5 L 20.5,62.5 M 11,50.5 A 9.5,9.5 0 0 1 11,69.5',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 68.5,57.5 L 39.5,57.5 M 68.5,62.5 L 39.5,62.5 M 30,50.5 A 9.5,9.5 0 0 1 30,69.5',
      },
    },
  },
  contactCONDelayOn: {
    info: {
      tagIndex: '2',
      isPaid: 'true',
      category: 'auxiliaries',
      duplicateTag: 'false',
      type: 'relayContact',
      tagType: 'contactors',
      timerType: 'delayOn',
      width: '120',
      height: '120',
      name: 'On-Delay Contact CON for Contactors',
      description: 'On-Delay Contact CON for Contactors',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '55', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '56', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '58', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' },
      { id: '0', nodeId1: '0', nodeId2: '2', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 49.5,57.5 L 12.5,57.5 M 49.5,62.5 L 12.5,62.5 M 22,50.5 A 9.5,9.5 0 0 0 22,69.5',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 68.5,57.5 L 31.5,57.5 M 68.5,62.5 L 31.5,62.5 M 41,50.5 A 9.5,9.5 0 0 0 41,69.5',
      },
    },
  },
  contactNC: {
    info: {
      category: 'auxiliaries',
      duplicateTag: 'true',
      type: 'relayContact',
      width: '120',
      height: '120',
      tagType: 'contacts',
      name: 'Contact NC',
      description: 'Contact NC',
      marginV: '12',
      marginH: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '1',
        nodes: [
          { id: '0', tag: '15', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '16', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '2',
        nodes: [
          { id: '0', tag: '15', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '16', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '3',
        nodes: [
          { id: '0', tag: '15', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '16', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '4',
        nodes: [
          { id: '0', tag: '95', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '96', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '1,0' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '1',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_2', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_2', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '2',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_3', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_3', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '3',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_4', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_4', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '4',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_5', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_5', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5' },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5' },
        styles: {},
      },
      mainPath1_2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5' },
        styles: {},
        fine: 'M 66.75,57.5 L 29.75,57.5 M 66.75,62.5 L 29.75,62.5 M 39.25,50.5 A 9.5,9.5 0 0 0 39.25,69.5',
      },
      mainPath2_2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5' },
        styles: {},
        fine: 'M 73.28,57.5 L 36.28,57.5 M 73.28,62.5 L 36.28,62.5 M 45.78,50.5 A 9.5,9.5 0 0 0 45.78,69.5',
      },
      mainPath1_3: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5' },
        styles: {},
        fine: 'M 66.75,57.5 L 37.75,57.5 M 66.75,62.5 L 37.75,62.5 M 28.25,50.5 A 9.5,9.5 0 0 1 28.25,69.5',
      },
      mainPath2_3: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5' },
        styles: {},
        fine: 'M 73.28,57.5 L 44.28,57.5 M 73.28,62.5 L 44.28,62.5 M 34.78,50.5 A 9.5,9.5 0 0 1 34.78,69.5',
      },
      mainPath1_4: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5' },
        styles: {},
        fine: 'M 66.75,57.5 L 33.75,57.5 M 66.75,62.5 L 33.75,62.5 M 24.25,50.5 A 9.5,9.5 0 0 1 24.25,69.5 M 43.25,50.5 A 9.5,9.5 0 0 0 43.25,69.5',
      },
      mainPath2_4: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5' },
        styles: {},
        fine: 'M 73.28,57.5 L 40.28,57.5 M 73.28,62.5 L 40.28,62.5 M 30.78,50.5 A 9.5,9.5 0 0 1 30.78,69.5 M 49.78,50.5 A 9.5,9.5 0 0 0 49.78,69.5',
      },
      mainPath1_5: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5' },
        styles: {},
        fine: 'M 66.75,60 L 58.75,60 L 58.75,49 L 46.75,49 L 46.75,60 L 38.75,60',
      },
      mainPath2_5: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5' },
        styles: {},
        fine: 'M 73.28,60 L 65.28,60 L 65.28,49 L 53.28,49 L 53.28,60 L 45.28,60',
      },
    },
  },
  contactNCDelayOff: {
    info: {
      tagIndex: '2',
      isPaid: 'true',
      category: 'auxiliaries',
      duplicateTag: 'false',
      type: 'relayContact',
      tagType: 'contactors',
      timerType: 'delayOff',
      width: '120',
      height: '120',
      name: 'Off-Delay Contact NC for Contactors',
      description: 'Off-Delay Contact NC for Contactors',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '55', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '56', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5' },
        styles: {},
        fine: 'M 66.75,57.5 L 37.75,57.5 M 66.75,62.5 L 37.75,62.5 M 28.25,50.5 A 9.5,9.5 0 0 1 28.25,69.5',
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5' },
        styles: {},
        fine: 'M 73.28,57.5 L 44.28,57.5 M 73.28,62.5 L 44.28,62.5 M 34.78,50.5 A 9.5,9.5 0 0 1 34.78,69.5',
      },
    },
  },
  contactNCDelayOn: {
    info: {
      tagIndex: '2',
      isPaid: 'true',
      category: 'auxiliaries',
      duplicateTag: 'false',
      type: 'relayContact',
      tagType: 'contactors',
      timerType: 'delayOn',
      width: '120',
      height: '120',
      name: 'On-Delay Contact NC for Contactors',
      description: 'On-Delay Contact NC for Contactors',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '55', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '56', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5' },
        styles: {},
        fine: 'M 66.75,57.5 L 29.75,57.5 M 66.75,62.5 L 29.75,62.5 M 39.25,50.5 A 9.5,9.5 0 0 0 39.25,69.5',
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5' },
        styles: {},
        fine: 'M 73.28,57.5 L 36.28,57.5 M 73.28,62.5 L 36.28,62.5 M 45.78,50.5 A 9.5,9.5 0 0 0 45.78,69.5',
      },
    },
  },
  contactNO: {
    info: {
      category: 'auxiliaries',
      duplicateTag: 'true',
      type: 'relayContact',
      width: '120',
      height: '120',
      tagType: 'contacts',
      name: 'Contact NO',
      description: 'Contact NO',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '13', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '14', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '1',
        nodes: [
          { id: '0', tag: '17', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '18', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '2',
        nodes: [
          { id: '0', tag: '17', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '18', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '3',
        nodes: [
          { id: '0', tag: '17', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '18', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '4',
        nodes: [
          { id: '0', tag: '97', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '98', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '1',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_2', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_2', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '2',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_3', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_3', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '3',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_4', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_4', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '4',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_5', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_5', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38' },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35' },
        styles: {},
      },
      mainPath1_2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38' },
        styles: {},
        fine: 'M 51.33,57.5 L 14.33,57.5 M 51.33,62.5 L 14.33,62.5 M 23.83,50.5 A 9.5,9.5 0 0 0 23.83,69.5',
      },
      mainPath2_2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35' },
        styles: {},
        fine: 'M 58.23,57.5 L 21.23,57.5 M 58.23,62.5 L 21.23,62.5 M 30.73,50.5 A 9.5,9.5 0 0 0 30.73,69.5',
      },
      mainPath1_3: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38' },
        styles: {},
        fine: 'M 51.33,57.5 L 22.33,57.5 M 51.33,62.5 L 22.33,62.5 M 12.83,50.5 A 9.5,9.5 0 0 1 12.83,69.5',
      },
      mainPath2_3: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35' },
        styles: {},
        fine: 'M 58.23,57.5 L 29.23,57.5 M 58.23,62.5 L 29.23,62.5 M 19.73,50.5 A 9.5,9.5 0 0 1 19.73,69.5',
      },
      mainPath1_4: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38' },
        styles: {},
        fine: 'M 51.33,57.5 L 18.33,57.5 M 51.33,62.5 L 18.33,62.5 M 8.83,50.5 A 9.5,9.5 0 0 1 8.83,69.5 M 27.83,50.5 A 9.5,9.5 0 0 0 27.83,69.5',
      },
      mainPath2_4: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35' },
        styles: {},
        fine: 'M 58.23,57.5 L 25.23,57.5 M 58.23,62.5 L 25.23,62.5 M 15.73,50.5 A 9.5,9.5 0 0 1 15.73,69.5 M 34.73,50.5 A 9.5,9.5 0 0 0 34.73,69.5',
      },
      mainPath1_5: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38' },
        styles: {},
        fine: 'M 51.33,60 L 43.33,60 L 43.33,49 L 31.33,49 L 31.33,60 L 23.33,60',
      },
      mainPath2_5: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35' },
        styles: {},
        fine: 'M 58.23,60 L 50.23,60 L 50.23,49 L 38.23,49 L 38.23,60 L 30.23,60',
      },
    },
  },
  contactNODelayOff: {
    info: {
      tagIndex: '2',
      isPaid: 'true',
      duplicateTag: 'false',
      category: 'auxiliaries',
      timerType: 'delayOff',
      type: 'relayContact',
      width: '120',
      height: '120',
      tagType: 'contactors',
      name: 'Off-Delay Contact NO for Contactors',
      description: 'Off-Delay Contact NO for Contactors',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '67', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '68', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38' },
        styles: {},
        fine: 'M 51.33,57.5 L 22.33,57.5 M 51.33,62.5 L 22.33,62.5 M 12.83,50.5 A 9.5,9.5 0 0 1 12.83,69.5',
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35' },
        styles: {},
        fine: 'M 58.23,57.5 L 29.23,57.5 M 58.23,62.5 L 29.23,62.5 M 19.73,50.5 A 9.5,9.5 0 0 1 19.73,69.5',
      },
    },
  },
  contactNODelayOn: {
    info: {
      tagIndex: '2',
      isPaid: 'true',
      duplicateTag: 'false',
      category: 'auxiliaries',
      tagType: 'contactors',
      timerType: 'delayOn',
      type: 'relayContact',
      width: '120',
      height: '120',
      name: 'On-Delay Contact NO for Contactors',
      description: 'On-Delay Contact NO for Contactors',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '67', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '68', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38' },
        styles: {},
        fine: 'M 51.33,57.5 L 14.33,57.5 M 51.33,62.5 L 14.33,62.5 M 23.83,50.5 A 9.5,9.5 0 0 0 23.83,69.5',
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35' },
        styles: {},
        fine: 'M 58.23,57.5 L 21.23,57.5 M 58.23,62.5 L 21.23,62.5 M 30.73,50.5 A 9.5,9.5 0 0 0 30.73,69.5',
      },
    },
  },
  contactNONC: {
    info: {
      category: 'auxiliaries',
      duplicateTag: 'true',
      type: 'relayContact',
      width: '120',
      height: '120',
      tagType: 'contacts',
      name: 'Contact NCNO',
      description: 'Contact NCNO',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '13', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '1',
        nodes: [
          { id: '0', tag: '15', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '16', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '17', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '18', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '2',
        nodes: [
          { id: '0', tag: '15', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '16', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '17', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '18', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '3',
        nodes: [
          { id: '0', tag: '15', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '16', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '17', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '18', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '4',
        nodes: [
          { id: '0', tag: '95', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '96', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '97', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '98', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '1',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_2', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_2', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '2',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_3', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_3', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '3',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_4', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_4', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '4',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_5', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_5', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60',
      },
      mainPath1_2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.75,57.5 L -0.25,57.5 M 36.75,62.5 L -0.25,62.5 M 9.25,50.5 A 9.5,9.5 0 0 0 9.25,69.5',
      },
      mainPath2_2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.28,57.5 L 6.28,57.5 M 43.28,62.5 L 6.28,62.5 M 15.78,50.5 A 9.5,9.5 0 0 0 15.78,69.5',
      },
      mainPath1_3: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.75,57.5 L 7.75,57.5 M 36.75,62.5 L 7.75,62.5 M -1.75,50.5 A 9.5,9.5 0 0 1 -1.75,69.5',
      },
      mainPath2_3: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.28,57.5 L 14.28,57.5 M 43.28,62.5 L 14.28,62.5 M 4.78,50.5 A 9.5,9.5 0 0 1 4.78,69.5',
      },
      mainPath1_4: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.75,57.5 L 3.75,57.5 M 36.75,62.5 L 3.75,62.5 M -5.75,50.5 A 9.5,9.5 0 0 1 -5.75,69.5 M 13.25,50.5 A 9.5,9.5 0 0 0 13.25,69.5',
      },
      mainPath2_4: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.28,57.5 L 10.28,57.5 M 43.28,62.5 L 10.28,62.5 M 0.78,50.5 A 9.5,9.5 0 0 1 0.78,69.5 M 19.78,50.5 A 9.5,9.5 0 0 0 19.78,69.5',
      },
      mainPath1_5: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.75,60 L 28.75,60 L 28.75,49 L 16.75,49 L 16.75,60 L 8.75,60',
      },
      mainPath2_5: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.28,60 L 35.28,60 L 35.28,49 L 23.28,49 L 23.28,60 L 15.28,60',
      },
    },
  },
  contactNONCDelayOff: {
    info: {
      tagIndex: '2',
      isPaid: 'true',
      category: 'auxiliaries',
      duplicateTag: 'false',
      type: 'relayContact',
      tagType: 'contactors',
      timerType: 'delayOff',
      width: '120',
      height: '120',
      name: 'Off-Delay Contact NCNO for Contactors',
      description: 'Off-Delay Contact NCNO for Contactors',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '55', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '56', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '67', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '68', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.75,57.5 L 7.75,57.5 M 36.75,62.5 L 7.75,62.5 M -1.75,50.5 A 9.5,9.5 0 0 1 -1.75,69.5',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.28,57.5 L 14.28,57.5 M 43.28,62.5 L 14.28,62.5 M 4.78,50.5 A 9.5,9.5 0 0 1 4.78,69.5',
      },
    },
  },
  contactNONCDelayOn: {
    info: {
      tagIndex: '2',
      isPaid: 'true',
      category: 'auxiliaries',
      duplicateTag: 'false',
      type: 'relayContact',
      tagType: 'contactors',
      timerType: 'delayOn',
      width: '120',
      height: '120',
      name: 'On-Delay Contact NCNO for Contactors',
      description: 'On-Delay Contact NCNO for Contactors',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '55', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '56', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '67', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '68', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.75,57.5 L -0.25,57.5 M 36.75,62.5 L -0.25,62.5 M 9.25,50.5 A 9.5,9.5 0 0 0 9.25,69.5',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.28,57.5 L 6.28,57.5 M 43.28,62.5 L 6.28,62.5 M 15.78,50.5 A 9.5,9.5 0 0 0 15.78,69.5',
      },
    },
  },
  contactor1p: {
    info: {
      tagIndex: '2',
      category: 'contactors',
      duplicateTag: 'false',
      type: 'relayContact',
      width: '60',
      height: '120',
      tagType: 'contactors',
      name: 'Contactor 1P',
      description: 'Contactor 1P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 30,29 A 5,5 0 0 0 30,39 Z' },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 30,29 A 5,5 0 0 0 30,39 Z',
        },
        styles: {},
      },
    },
  },
  contactor2p: {
    info: {
      tagIndex: '2',
      category: 'contactors',
      duplicateTag: 'false',
      type: 'relayContact',
      width: '120',
      height: '120',
      tagType: 'contactors',
      name: 'Contactor 2P',
      description: 'Contactor 2P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 30,29 A 5,5 0 0 0 30,39 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 90,29 A 5,5 0 0 0 90,39 Z',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.13,60 L 30.63,60 M 27.13,60 L 23.53,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 30,29 A 5,5 0 0 0 30,39 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 90,29 A 5,5 0 0 0 90,39 Z',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.03,60 L 37.53,60 M 34.03,60 L 30.43,60',
      },
    },
  },
  contactor3p: {
    info: {
      tagIndex: '2',
      category: 'contactors',
      duplicateTag: 'false',
      type: 'relayContact',
      width: '180',
      height: '120',
      tagType: 'contactors',
      name: 'Contactor 3P',
      description: 'Contactor 3P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 180 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-60.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-60.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '60.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '60.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 30,29 A 5,5 0 0 0 30,39 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 90,29 A 5,5 0 0 0 90,39 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 150,29 A 5,5 0 0 0 150,39 Z',
        },
        styles: {},
        fine: 'M 141.13,60 L 135.63,60 M 132.13,60 L 126.63,60 M 123.13,60 L 117.63,60 M 114.13,60 L 108.63,60 M 105.13,60 L 99.63,60 M 96.13,60 L 90.63,60 M 87.13,60 L 81.63,60 M 78.13,60 L 72.63,60 M 69.13,60 L 63.63,60 M 60.13,60 L 54.63,60 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 30,29 A 5,5 0 0 0 30,39 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 90,29 A 5,5 0 0 0 90,39 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 150,29 A 5,5 0 0 0 150,39 Z',
        },
        styles: {},
        fine: 'M 148.03,60 L 142.53,60 M 139.03,60 L 133.53,60 M 130.03,60 L 124.53,60 M 121.03,60 L 115.53,60 M 112.03,60 L 106.53,60 M 103.03,60 L 97.53,60 M 94.03,60 L 88.53,60 M 85.03,60 L 79.53,60 M 76.03,60 L 70.53,60 M 67.03,60 L 61.53,60 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60',
      },
    },
  },
  contactor4p: {
    info: {
      tagIndex: '2',
      category: 'contactors',
      duplicateTag: 'false',
      type: 'relayContact',
      width: '240',
      height: '120',
      tagType: 'contactors',
      name: 'Contactor 4P',
      description: 'Contactor 4P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 240 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-90.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-90.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
          { id: '6', tag: '7', direction: '0', type: 'contact', dx: '90.0', dy: '-60.0' },
          { id: '7', tag: '8', direction: '2', type: 'contact', dx: '90.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '0,1' },
      { id: '3', nodeId1: '6', nodeId2: '7', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 30,29 A 5,5 0 0 0 30,39 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 90,29 A 5,5 0 0 0 90,39 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 150,29 A 5,5 0 0 0 150,39 Z M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 195,38 M 210,29 A 5,5 0 0 0 210,39 Z',
        },
        styles: {},
        fine: 'M 201.13,60 L 195.63,60 M 192.13,60 L 186.63,60 M 183.13,60 L 177.63,60 M 174.13,60 L 168.63,60 M 165.13,60 L 159.63,60 M 156.13,60 L 150.63,60 M 147.13,60 L 141.63,60 M 138.13,60 L 132.63,60 M 129.13,60 L 123.63,60 M 120.13,60 L 114.63,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 30,29 A 5,5 0 0 0 30,39 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 90,29 A 5,5 0 0 0 90,39 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 150,29 A 5,5 0 0 0 150,39 Z M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 208.4,35 M 210,29 A 5,5 0 0 0 210,39 Z',
        },
        styles: {},
        fine: 'M 208.03,60 L 202.53,60 M 199.03,60 L 193.53,60 M 190.03,60 L 184.53,60 M 181.03,60 L 175.53,60 M 172.03,60 L 166.53,60 M 163.03,60 L 157.53,60 M 154.03,60 L 148.53,60 M 145.03,60 L 139.53,60 M 136.03,60 L 130.53,60 M 127.03,60 L 121.53,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60',
      },
    },
  },
  contactorNC1p: {
    info: {
      tagIndex: '2',
      category: 'contactors',
      duplicateTag: 'false',
      type: 'relayContact',
      width: '60',
      height: '120',
      tagType: 'contactors',
      name: 'Contactor NC 1P',
      description: 'Contactor NC 1P',
      marginV: '12',
      marginH: '0',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '1,0' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 30,31 A 5,5 0 0 1 30,41 Z',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 30,31 A 5,5 0 0 1 30,41 Z',
        },
        styles: {},
      },
    },
  },
  contactorNC2p: {
    info: {
      tagIndex: '2',
      category: 'contactors',
      duplicateTag: 'false',
      type: 'relayContact',
      width: '120',
      height: '120',
      tagType: 'contactors',
      name: 'Contactor NC 2P',
      description: 'Contactor NC 2P',
      marginV: '12',
      marginH: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '1,0' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 30,31 A 5,5 0 0 1 30,41 Z M 90,0 L 90,41 L 107,41 M 90,83 L 90,120 M 90,83 L 106,35.5 M 90,31 A 5,5 0 0 1 90,41 Z',
        },
        styles: {},
        fine: 'M 96.55,60 L 91.05,60 M 87.55,60 L 82.05,60 M 78.55,60 L 73.05,60 M 69.55,60 L 64.05,60 M 60.55,60 L 55.05,60 M 51.55,60 L 46.05,60 M 42.55,60 L 38.95,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 30,31 A 5,5 0 0 1 30,41 Z M 90,0 L 90,41 L 107,41 M 90,83 L 90,120 M 90,83 L 117,39.5 M 90,31 A 5,5 0 0 1 90,41 Z',
        },
        styles: {},
        fine: 'M 103.08,60 L 97.58,60 M 94.08,60 L 88.58,60 M 85.08,60 L 79.58,60 M 76.08,60 L 70.58,60 M 67.08,60 L 61.58,60 M 58.08,60 L 52.58,60 M 49.08,60 L 45.48,60',
      },
    },
  },
  contactorNC3p: {
    info: {
      tagIndex: '2',
      category: 'contactors',
      duplicateTag: 'false',
      type: 'relayContact',
      width: '180',
      height: '120',
      tagType: 'contactors',
      name: 'Contactor NC 3P',
      description: 'Contactor NC 3P',
      marginV: '12',
      marginH: '0',
    },
    viewBox: '0 0 180 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-60.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-60.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '60.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '60.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '1,0' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '1,0' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 30,31 A 5,5 0 0 1 30,41 Z M 90,0 L 90,41 L 107,41 M 90,83 L 90,120 M 90,83 L 106,35.5 M 90,31 A 5,5 0 0 1 90,41 Z M 150,0 L 150,41 L 167,41 M 150,83 L 150,120 M 150,83 L 166,35.5 M 150,31 A 5,5 0 0 1 150,41 Z',
        },
        styles: {},
        fine: 'M 156.55,60 L 151.05,60 M 147.55,60 L 142.05,60 M 138.55,60 L 133.05,60 M 129.55,60 L 124.05,60 M 120.55,60 L 115.05,60 M 111.55,60 L 106.05,60 M 102.55,60 L 97.05,60 M 93.55,60 L 88.05,60 M 84.55,60 L 79.05,60 M 75.55,60 L 70.05,60 M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 30,31 A 5,5 0 0 1 30,41 Z M 90,0 L 90,41 L 107,41 M 90,83 L 90,120 M 90,83 L 117,39.5 M 90,31 A 5,5 0 0 1 90,41 Z M 150,0 L 150,41 L 167,41 M 150,83 L 150,120 M 150,83 L 177,39.5 M 150,31 A 5,5 0 0 1 150,41 Z',
        },
        styles: {},
        fine: 'M 163.08,60 L 157.58,60 M 154.08,60 L 148.58,60 M 145.08,60 L 139.58,60 M 136.08,60 L 130.58,60 M 127.08,60 L 121.58,60 M 118.08,60 L 112.58,60 M 109.08,60 L 103.58,60 M 100.08,60 L 94.58,60 M 91.08,60 L 85.58,60 M 82.08,60 L 76.58,60 M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60',
      },
    },
  },
  contactorNC4p: {
    info: {
      tagIndex: '2',
      category: 'contactors',
      duplicateTag: 'false',
      type: 'relayContact',
      width: '240',
      height: '120',
      tagType: 'contactors',
      name: 'Contactor NC 4P',
      description: 'Contactor NC 4P',
      marginV: '12',
      marginH: '0',
    },
    viewBox: '0 0 240 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-90.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-90.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
          { id: '6', tag: '7', direction: '0', type: 'contact', dx: '90.0', dy: '-60.0' },
          { id: '7', tag: '8', direction: '2', type: 'contact', dx: '90.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '1,0' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '1,0' },
      { id: '3', nodeId1: '6', nodeId2: '7', type: 'no', enableFrames: '1,0' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 30,31 A 5,5 0 0 1 30,41 Z M 90,0 L 90,41 L 107,41 M 90,83 L 90,120 M 90,83 L 106,35.5 M 90,31 A 5,5 0 0 1 90,41 Z M 150,0 L 150,41 L 167,41 M 150,83 L 150,120 M 150,83 L 166,35.5 M 150,31 A 5,5 0 0 1 150,41 Z M 210,0 L 210,41 L 227,41 M 210,83 L 210,120 M 210,83 L 226,35.5 M 210,31 A 5,5 0 0 1 210,41 Z',
        },
        styles: {},
        fine: 'M 216.55,60 L 211.05,60 M 207.55,60 L 202.05,60 M 198.55,60 L 193.05,60 M 189.55,60 L 184.05,60 M 180.55,60 L 175.05,60 M 171.55,60 L 166.05,60 M 162.55,60 L 157.05,60 M 153.55,60 L 148.05,60 M 144.55,60 L 139.05,60 M 135.55,60 L 130.05,60 M 126.55,60 L 121.05,60 M 117.55,60 L 112.05,60 M 108.55,60 L 103.05,60 M 99.55,60 L 94.05,60 M 90.55,60 L 85.05,60 M 81.55,60 L 76.05,60 M 72.55,60 L 67.05,60 M 63.55,60 L 58.05,60 M 54.55,60 L 49.05,60 M 45.55,60 L 40.05,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 30,31 A 5,5 0 0 1 30,41 Z M 90,0 L 90,41 L 107,41 M 90,83 L 90,120 M 90,83 L 117,39.5 M 90,31 A 5,5 0 0 1 90,41 Z M 150,0 L 150,41 L 167,41 M 150,83 L 150,120 M 150,83 L 177,39.5 M 150,31 A 5,5 0 0 1 150,41 Z M 210,0 L 210,41 L 227,41 M 210,83 L 210,120 M 210,83 L 237,39.5 M 210,31 A 5,5 0 0 1 210,41 Z',
        },
        styles: {},
        fine: 'M 223.08,60 L 217.58,60 M 214.08,60 L 208.58,60 M 205.08,60 L 199.58,60 M 196.08,60 L 190.58,60 M 187.08,60 L 181.58,60 M 178.08,60 L 172.58,60 M 169.08,60 L 163.58,60 M 160.08,60 L 154.58,60 M 151.08,60 L 145.58,60 M 142.08,60 L 136.58,60 M 133.08,60 L 127.58,60 M 124.08,60 L 118.58,60 M 115.08,60 L 109.58,60 M 106.08,60 L 100.58,60 M 97.08,60 L 91.58,60 M 88.08,60 L 82.58,60 M 79.08,60 L 73.58,60 M 70.08,60 L 64.58,60 M 61.08,60 L 55.58,60 M 52.08,60 L 46.58,60',
      },
    },
  },
  diode: {
    info: {
      category: 'others',
      type: 'diode',
      duplicateTag: 'false',
      tagType: 'diodes',
      width: '60',
      height: '120',
      name: 'Diode',
      description: 'Diode',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '', direction: '0', type: 'diodePositive', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '', direction: '2', type: 'diodeNegative', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [{ id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] }],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 30,0 L 30,40 M 30,80 L 30,120 M 15,40 L 45,40 L 30,80 Z M 15,80 L 45,80' },
        styles: {},
      },
    },
  },
  emergencyCON: {
    info: {
      category: 'switches',
      type: 'switch',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Switch CON',
      description: 'Switch CON',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' },
      { id: '0', nodeId1: '0', nodeId2: '2', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 49.3,60 L 45.5,60 M 43,60 L 39.5,60 M 39.5,60 L 34.5,67 L 29.5,60 M 29.5,60 L 24,60 M 20.5,60 L 15,60 M 14.5,50 L 14.5,70 M 14.5,50 A 10,10 0 0 0 14.5,70 Z M 19.5,43 A 8,8 0 1 0 35.5,43 A 8,8 0 1 0 19.5,43 M 23,43 L 32,43 M 28.5,39.8 L 32,43 L 28.5,46.2',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 68.3,60 L 64.5,60 M 62,60 L 58.5,60 M 58.5,60 L 53.5,67 L 48.5,60 M 48.5,60 L 43,60 M 39.5,60 L 34,60 M 33.5,50 L 33.5,70 M 33.5,50 A 10,10 0 0 0 33.5,70 Z M 38.5,43 A 8,8 0 1 0 54.5,43 A 8,8 0 1 0 38.5,43 M 42,43 L 51,43 M 47.5,39.8 L 51,43 L 47.5,46.2',
      },
    },
  },
  emergencyNC: {
    info: {
      category: 'switches',
      type: 'switch',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Switch NC',
      description: 'Switch NC',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5' },
        styles: {},
        fine: 'M 66.55,60 L 62.75,60 M 60.25,60 L 56.75,60 M 56.75,60 L 51.75,67 L 46.75,60 M 46.75,60 L 41.25,60 M 37.75,60 L 32.25,60 M 31.75,50 L 31.75,70 M 31.75,50 A 10,10 0 0 0 31.75,70 Z M 36.75,43 A 8,8 0 1 0 52.75,43 A 8,8 0 1 0 36.75,43 M 40.25,43 L 49.25,43 M 45.75,39.8 L 49.25,43 L 45.75,46.2',
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5' },
        styles: {},
        fine: 'M 73.08,60 L 69.28,60 M 66.78,60 L 63.28,60 M 63.28,60 L 58.28,67 L 53.28,60 M 53.28,60 L 47.78,60 M 44.28,60 L 38.78,60 M 38.28,50 L 38.28,70 M 38.28,50 A 10,10 0 0 0 38.28,70 Z M 43.28,43 A 8,8 0 1 0 59.28,43 A 8,8 0 1 0 43.28,43 M 46.78,43 L 55.78,43 M 52.28,39.8 L 55.78,43 L 52.28,46.2',
      },
    },
  },
  emergencyNO: {
    info: {
      category: 'switches',
      type: 'switch',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Switch NO',
      description: 'Switch NO',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '13', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '14', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38' },
        styles: {},
        fine: 'M 51.13,60 L 47.33,60 M 44.83,60 L 41.33,60 M 41.33,60 L 36.33,67 L 31.33,60 M 31.33,60 L 25.83,60 M 22.33,60 L 16.83,60 M 16.33,50 L 16.33,70 M 16.33,50 A 10,10 0 0 0 16.33,70 Z',
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35' },
        styles: {},
        fine: 'M 58.03,60 L 54.23,60 M 51.73,60 L 48.23,60 M 48.23,60 L 43.23,67 L 38.23,60 M 38.23,60 L 32.73,60 M 29.23,60 L 23.73,60 M 23.23,50 L 23.23,70 M 23.23,50 A 10,10 0 0 0 23.23,70 Z',
      },
    },
  },
  emergencyNONC: {
    info: {
      category: 'switches',
      type: 'switch',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Switch NCNO',
      description: 'Switch NCNO',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '13', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.55,60 L 32.75,60 M 30.25,60 L 26.75,60 M 26.75,60 L 21.75,67 L 16.75,60 M 16.75,60 L 11.25,60 M 7.75,60 L 2.25,60 M 1.75,50 L 1.75,70 M 1.75,50 A 10,10 0 0 0 1.75,70 Z M 6.75,43 A 8,8 0 1 0 22.75,43 A 8,8 0 1 0 6.75,43 M 10.25,43 L 19.25,43 M 15.75,39.8 L 19.25,43 L 15.75,46.2',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.08,60 L 39.28,60 M 36.78,60 L 33.28,60 M 33.28,60 L 28.28,67 L 23.28,60 M 23.28,60 L 17.78,60 M 14.28,60 L 8.78,60 M 8.28,50 L 8.28,70 M 8.28,50 A 10,10 0 0 0 8.28,70 Z M 13.28,43 A 8,8 0 1 0 29.28,43 A 8,8 0 1 0 13.28,43 M 16.78,43 L 25.78,43 M 22.28,39.8 L 25.78,43 L 22.28,46.2',
      },
    },
  },
  fuse1p: {
    info: {
      category: 'protections',
      type: 'switch',
      hasAux: 'false',
      tagType: 'fuses',
      width: '60',
      height: '120',
      name: 'Fuse 1P',
      description: 'Fuse 1P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '1,0' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 30,0 L 30,120 M 23.5,44 L 36.5,44 L 36.5,76 L 23.5,76 Z' },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 30,0 L 30,120 M 23.5,44 L 36.5,44 L 36.5,76 L 23.5,76 Z' },
        styles: {},
      },
    },
  },
  fuse2p: {
    info: {
      category: 'protections',
      hasAux: 'false',
      duplicateTag: 'false',
      type: 'switch',
      width: '120',
      height: '120',
      tagType: 'fuses',
      name: 'Fuse 2P',
      description: 'Fuse 2P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '1,0' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,120 M 23.5,44 L 36.5,44 L 36.5,76 L 23.5,76 Z M 90,0 L 90,120 M 83.5,44 L 96.5,44 L 96.5,76 L 83.5,76 Z',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,120 M 23.5,44 L 36.5,44 L 36.5,76 L 23.5,76 Z M 90,0 L 90,120 M 83.5,44 L 96.5,44 L 96.5,76 L 83.5,76 Z',
        },
        styles: {},
      },
    },
  },
  fuse3p: {
    info: {
      category: 'protections',
      hasAux: 'false',
      duplicateTag: 'false',
      type: 'switch',
      width: '180',
      height: '120',
      tagType: 'fuses',
      name: 'Fuse 3P',
      description: 'Fuse 3P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 180 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-60.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-60.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '60.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '60.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '1,0' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '1,0' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,120 M 23.5,44 L 36.5,44 L 36.5,76 L 23.5,76 Z M 90,0 L 90,120 M 83.5,44 L 96.5,44 L 96.5,76 L 83.5,76 Z M 150,0 L 150,120 M 143.5,44 L 156.5,44 L 156.5,76 L 143.5,76 Z',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,120 M 23.5,44 L 36.5,44 L 36.5,76 L 23.5,76 Z M 90,0 L 90,120 M 83.5,44 L 96.5,44 L 96.5,76 L 83.5,76 Z M 150,0 L 150,120 M 143.5,44 L 156.5,44 L 156.5,76 L 143.5,76 Z',
        },
        styles: {},
      },
    },
  },
  fuse4p: {
    info: {
      category: 'protections',
      hasAux: 'false',
      duplicateTag: 'false',
      type: 'switch',
      width: '240',
      height: '120',
      tagType: 'fuses',
      name: 'Fuse 4P',
      description: 'Fuse 4P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 240 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-90.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-90.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
          { id: '6', tag: '7', direction: '0', type: 'contact', dx: '90.0', dy: '-60.0' },
          { id: '7', tag: '8', direction: '2', type: 'contact', dx: '90.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '1,0' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '1,0' },
      { id: '3', nodeId1: '6', nodeId2: '7', type: 'no', enableFrames: '1,0' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,120 M 23.5,44 L 36.5,44 L 36.5,76 L 23.5,76 Z M 90,0 L 90,120 M 83.5,44 L 96.5,44 L 96.5,76 L 83.5,76 Z M 150,0 L 150,120 M 143.5,44 L 156.5,44 L 156.5,76 L 143.5,76 Z M 210,0 L 210,120 M 203.5,44 L 216.5,44 L 216.5,76 L 203.5,76 Z',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,120 M 23.5,44 L 36.5,44 L 36.5,76 L 23.5,76 Z M 90,0 L 90,120 M 83.5,44 L 96.5,44 L 96.5,76 L 83.5,76 Z M 150,0 L 150,120 M 143.5,44 L 156.5,44 L 156.5,76 L 143.5,76 Z M 210,0 L 210,120 M 203.5,44 L 216.5,44 L 216.5,76 L 203.5,76 Z',
        },
        styles: {},
      },
    },
  },
  fuseSwitch1p: {
    info: {
      category: 'protections',
      type: 'switch',
      tagType: 'fuses',
      width: '120',
      height: '120',
      name: 'Fuse Switch 1P',
      description: 'Fuse Switch 1P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 54,37 L 66,37 M 49.93,73.36 L 42.73,51.76 L 55.07,47.64 L 62.27,69.24 Z',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 54,37 L 66,37 M 53.09,70.74 L 52.32,47.7 L 65.31,47.26 L 66.08,70.3 Z',
        },
        styles: {},
      },
    },
  },
  fuseSwitch1pn: {
    info: {
      category: 'protections',
      duplicateTag: 'false',
      type: 'switch',
      width: '120',
      height: '120',
      tagType: 'fuses',
      name: 'Fuse Switch 1P+N',
      description: 'Fuse Switch 1P+N',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 19.93,73.36 L 12.73,51.76 L 25.07,47.64 L 32.27,69.24 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.13,60 L 30.63,60 M 27.13,60 L 23.53,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 23.09,70.74 L 22.32,47.7 L 35.31,47.26 L 36.08,70.3 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.03,60 L 37.53,60 M 34.03,60 L 30.43,60',
      },
    },
  },
  fuseSwitch2p: {
    info: {
      category: 'protections',
      duplicateTag: 'false',
      type: 'switch',
      width: '120',
      height: '120',
      tagType: 'fuses',
      name: 'Fuse Switch 2P',
      description: 'Fuse Switch 2P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 19.93,73.36 L 12.73,51.76 L 25.07,47.64 L 32.27,69.24 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37 M 79.93,73.36 L 72.73,51.76 L 85.07,47.64 L 92.27,69.24 Z',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.13,60 L 30.63,60 M 27.13,60 L 23.53,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 23.09,70.74 L 22.32,47.7 L 35.31,47.26 L 36.08,70.3 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37 M 83.09,70.74 L 82.32,47.7 L 95.31,47.26 L 96.08,70.3 Z',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.03,60 L 37.53,60 M 34.03,60 L 30.43,60',
      },
    },
  },
  fuseSwitch3p: {
    info: {
      category: 'protections',
      duplicateTag: 'false',
      type: 'switch',
      width: '180',
      height: '120',
      tagType: 'fuses',
      name: 'Fuse Switch 3P',
      description: 'Fuse Switch 3P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 180 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-60.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-60.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '60.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '60.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 19.93,73.36 L 12.73,51.76 L 25.07,47.64 L 32.27,69.24 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37 M 79.93,73.36 L 72.73,51.76 L 85.07,47.64 L 92.27,69.24 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 144,37 L 156,37 M 139.93,73.36 L 132.73,51.76 L 145.07,47.64 L 152.27,69.24 Z',
        },
        styles: {},
        fine: 'M 141.13,60 L 135.63,60 M 132.13,60 L 126.63,60 M 123.13,60 L 117.63,60 M 114.13,60 L 108.63,60 M 105.13,60 L 99.63,60 M 96.13,60 L 90.63,60 M 87.13,60 L 81.63,60 M 78.13,60 L 72.63,60 M 69.13,60 L 63.63,60 M 60.13,60 L 54.63,60 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 23.09,70.74 L 22.32,47.7 L 35.31,47.26 L 36.08,70.3 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37 M 83.09,70.74 L 82.32,47.7 L 95.31,47.26 L 96.08,70.3 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 144,37 L 156,37 M 143.09,70.74 L 142.32,47.7 L 155.31,47.26 L 156.08,70.3 Z',
        },
        styles: {},
        fine: 'M 148.03,60 L 142.53,60 M 139.03,60 L 133.53,60 M 130.03,60 L 124.53,60 M 121.03,60 L 115.53,60 M 112.03,60 L 106.53,60 M 103.03,60 L 97.53,60 M 94.03,60 L 88.53,60 M 85.03,60 L 79.53,60 M 76.03,60 L 70.53,60 M 67.03,60 L 61.53,60 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60',
      },
    },
  },
  fuseSwitch3pn: {
    info: {
      category: 'protections',
      duplicateTag: 'false',
      type: 'switch',
      width: '240',
      height: '120',
      tagType: 'fuses',
      name: 'Fuse Switch 3P+N',
      description: 'Fuse Switch 3P+N',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 240 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-90.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-90.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
          { id: '6', tag: '7', direction: '0', type: 'contact', dx: '90.0', dy: '-60.0' },
          { id: '7', tag: '8', direction: '2', type: 'contact', dx: '90.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '0,1' },
      { id: '3', nodeId1: '6', nodeId2: '7', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 19.93,73.36 L 12.73,51.76 L 25.07,47.64 L 32.27,69.24 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37 M 79.93,73.36 L 72.73,51.76 L 85.07,47.64 L 92.27,69.24 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 144,37 L 156,37 M 139.93,73.36 L 132.73,51.76 L 145.07,47.64 L 152.27,69.24 Z M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 195,38 M 204,37 L 216,37',
        },
        styles: {},
        fine: 'M 201.13,60 L 195.63,60 M 192.13,60 L 186.63,60 M 183.13,60 L 177.63,60 M 174.13,60 L 168.63,60 M 165.13,60 L 159.63,60 M 156.13,60 L 150.63,60 M 147.13,60 L 141.63,60 M 138.13,60 L 132.63,60 M 129.13,60 L 123.63,60 M 120.13,60 L 114.63,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 23.09,70.74 L 22.32,47.7 L 35.31,47.26 L 36.08,70.3 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37 M 83.09,70.74 L 82.32,47.7 L 95.31,47.26 L 96.08,70.3 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 144,37 L 156,37 M 143.09,70.74 L 142.32,47.7 L 155.31,47.26 L 156.08,70.3 Z M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 208.4,35 M 204,37 L 216,37',
        },
        styles: {},
        fine: 'M 208.03,60 L 202.53,60 M 199.03,60 L 193.53,60 M 190.03,60 L 184.53,60 M 181.03,60 L 175.53,60 M 172.03,60 L 166.53,60 M 163.03,60 L 157.53,60 M 154.03,60 L 148.53,60 M 145.03,60 L 139.53,60 M 136.03,60 L 130.53,60 M 127.03,60 L 121.53,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60',
      },
    },
  },
  fuseSwitch4p: {
    info: {
      category: 'protections',
      duplicateTag: 'false',
      type: 'switch',
      width: '240',
      height: '120',
      tagType: 'fuses',
      name: 'Fuse Switch 4P',
      description: 'Fuse Switch 4P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 240 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-90.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-90.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
          { id: '6', tag: '7', direction: '0', type: 'contact', dx: '90.0', dy: '-60.0' },
          { id: '7', tag: '8', direction: '2', type: 'contact', dx: '90.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '0,1' },
      { id: '3', nodeId1: '6', nodeId2: '7', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 19.93,73.36 L 12.73,51.76 L 25.07,47.64 L 32.27,69.24 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37 M 79.93,73.36 L 72.73,51.76 L 85.07,47.64 L 92.27,69.24 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 144,37 L 156,37 M 139.93,73.36 L 132.73,51.76 L 145.07,47.64 L 152.27,69.24 Z M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 195,38 M 204,37 L 216,37 M 199.93,73.36 L 192.73,51.76 L 205.07,47.64 L 212.27,69.24 Z',
        },
        styles: {},
        fine: 'M 201.13,60 L 195.63,60 M 192.13,60 L 186.63,60 M 183.13,60 L 177.63,60 M 174.13,60 L 168.63,60 M 165.13,60 L 159.63,60 M 156.13,60 L 150.63,60 M 147.13,60 L 141.63,60 M 138.13,60 L 132.63,60 M 129.13,60 L 123.63,60 M 120.13,60 L 114.63,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 23.09,70.74 L 22.32,47.7 L 35.31,47.26 L 36.08,70.3 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37 M 83.09,70.74 L 82.32,47.7 L 95.31,47.26 L 96.08,70.3 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 144,37 L 156,37 M 143.09,70.74 L 142.32,47.7 L 155.31,47.26 L 156.08,70.3 Z M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 208.4,35 M 204,37 L 216,37 M 203.09,70.74 L 202.32,47.7 L 215.31,47.26 L 216.08,70.3 Z',
        },
        styles: {},
        fine: 'M 208.03,60 L 202.53,60 M 199.03,60 L 193.53,60 M 190.03,60 L 184.53,60 M 181.03,60 L 175.53,60 M 172.03,60 L 166.53,60 M 163.03,60 L 157.53,60 M 154.03,60 L 148.53,60 M 145.03,60 L 139.53,60 M 136.03,60 L 130.53,60 M 127.03,60 L 121.53,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60',
      },
    },
  },
  generator3ph: {
    info: {
      category: 'sources',
      type: 'generator',
      positions: 'AUTO,ON,OFF',
      width: '240',
      height: '180',
      tagType: 'generators',
      tapOnSimulation: 'switch',
      name: 'Three-Phase Generator (C1-C2 for Auto Mode)',
      description: 'Three-Phase Generator (C1-C2 for Auto Mode)',
      marginV: '0',
      marginH: '0',
    },
    viewBox: '0 0 240 180',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'L1', direction: '0', type: 'none', dx: '-90.0', dy: '-90.0' },
          { id: '1', tag: 'L2', direction: '0', type: 'none', dx: '-30', dy: '-90.0' },
          { id: '2', tag: 'L3', direction: '0', type: 'none', dx: '30.0', dy: '-90.0' },
          { id: '3', tag: 'N', direction: '0', type: 'none', dx: '90.0', dy: '-90.0' },
          {
            id: '4',
            tag: 'C1',
            direction: '2',
            type: 'source',
            value: 'c1',
            dx: '-60.0',
            dy: '90.0',
          },
          { id: '5', tag: 'C2', direction: '2', type: 'load', dx: '0', dy: '90.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', color: '1' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,53.94 M 90,0 L 90,20 M 150,0 L 150,53.94 M 210,0 L 210,20 M 210,20 L 160,90 M 60,180 L 60,153.25 M 120,180 L 120,153.25 M 20,90 A 70,70 0 1 0 160,90 A 70,70 0 1 0 20,90',
        },
        styles: {},
      },
      fillPath1: {
        tag: 'path',
        attrs: { d: 'M 20,90 A 70,70 0 1 0 160,90 A 70,70 0 1 0 20,90 Z' },
        styles: {},
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M81.2 88.27C86.31 88.27 89.99 85.03 89.99 79.69V77.14H81.51V80.32H85.94C85.87 82.93 84.12 84.57 81.22 84.57C77.96 84.57 75.85 82.12 75.85 77.8C75.85 73.48 78.02 71.06 81.17 71.06C83.44 71.06 84.97 72.25 85.54 74.19H89.78C89.21 70.17 85.68 67.36 81.1 67.36C75.74 67.36 71.61 71.24 71.61 77.84C71.61 84.28 75.48 88.27 81.2 88.27Z M100.65 88.3C105.6 88.3 108.51 85.91 108.51 82.2C108.51 78.79 105.86 77.04 102.43 76.24L100.58 75.79C98.86 75.38 97.33 74.74 97.33 73.22C97.33 71.85 98.53 70.87 100.66 70.87C102.76 70.87 104.05 71.81 104.21 73.44H108.24C108.17 69.86 105.22 67.36 100.71 67.36C96.28 67.36 93.05 69.82 93.05 73.49C93.05 76.46 95.11 78.2 98.56 79.03L100.8 79.59C103.02 80.14 104.31 80.78 104.31 82.18C104.31 83.72 102.84 84.77 100.61 84.77C98.35 84.77 96.7 83.75 96.56 81.68H92.5C92.62 86.02 95.76 88.3 100.65 88.3Z M77.94 115.68C81.84 115.68 84.63 113.52 84.63 110.54C84.63 108.36 83.26 106.8 80.71 106.46V106.33C82.65 105.95 83.99 104.56 83.99 102.6C83.99 99.86 81.59 97.69 78 97.69C74.43 97.69 71.74 99.78 71.69 102.78H75.15C75.19 101.41 76.44 100.55 77.97 100.55C79.49 100.55 80.51 101.47 80.51 102.82C80.51 104.22 79.32 105.18 77.62 105.18H76V107.84H77.62C79.65 107.84 80.89 108.86 80.89 110.3C80.89 111.72 79.68 112.7 77.95 112.7C76.29 112.7 75.02 111.84 74.96 110.53H71.35C71.4 113.57 74.13 115.68 77.94 115.68Z M 88.84,107.55 L 89.39,106.92 L 89.93,106.32 L 90.45,105.76 L 90.95,105.27 L 91.42,104.85 L 91.86,104.51 L 92.27,104.27 L 92.62,104.11 L 92.92,104.03 L 93.2,104 L 93.47,104.03 L 93.78,104.11 L 94.13,104.27 L 94.53,104.51 L 94.97,104.85 L 95.45,105.27 L 95.95,105.76 L 96.47,106.32 L 97,106.92 L 97.55,107.55 L 98.11,108.2 L 98.68,108.85 L 99.27,109.48 L 99.88,110.08 L 100.51,110.63 L 101.18,111.14 L 101.88,111.56 L 102.64,111.9 L 103.44,112.11 L 104.27,112.19 L 105.11,112.11 L 105.91,111.9 L 106.66,111.56 L 107.37,111.14 L 108.04,110.63 L 108.67,110.08 L 109.28,109.48 L 109.86,108.85 L 110.44,108.2 L 111,107.55 L 108.63,105.51 L 108.08,106.14 L 107.54,106.74 L 107.03,107.3 L 106.52,107.8 L 106.05,108.22 L 105.61,108.55 L 105.21,108.79 L 104.85,108.95 L 104.55,109.03 L 104.27,109.06 L 104,109.03 L 103.69,108.95 L 103.34,108.79 L 102.94,108.55 L 102.5,108.22 L 102.02,107.8 L 101.52,107.3 L 101,106.74 L 100.47,106.14 L 99.92,105.51 L 99.36,104.86 L 98.79,104.21 L 98.2,103.58 L 97.59,102.98 L 96.96,102.43 L 96.29,101.93 L 95.59,101.5 L 94.83,101.16 L 94.03,100.95 L 93.2,100.87 L 92.36,100.95 L 91.56,101.16 L 90.81,101.5 L 90.1,101.93 L 89.43,102.43 L 88.8,102.98 L 88.19,103.58 L 87.61,104.21 L 87.03,104.86 L 86.47,105.51 Z',
        },
        styles: {},
      },
    },
  },
  isolator1p: {
    info: {
      category: 'protections',
      type: 'switch',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Isolator 1P',
      description: 'Isolator 1P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '13', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '14', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 54,37 L 66,37' },
        styles: {},
        fine: 'M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 24.13,60 L 22.33,60 M 31.33,50 L 22.33,50 L 22.33,70 L 13.33,70',
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 54,37 L 66,37' },
        styles: {},
        fine: 'M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 31.03,60 L 29.23,60 M 38.23,50 L 29.23,50 L 29.23,70 L 20.23,70',
      },
    },
  },
  isolator2p: {
    info: {
      category: 'protections',
      duplicateTag: 'false',
      type: 'switch',
      width: '120',
      height: '120',
      tagType: 'switches',
      name: 'Isolator 2P',
      description: 'Isolator 2P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37',
        },
        styles: {},
        fine: 'M 21.13,60 L 15.63,60 M 12.13,60 L 6.63,60 M 3.13,60 L -2.37,60 M -5.87,60 L -7.67,60 M 1.33,50 L -7.67,50 L -7.67,70 L -16.67,70 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.13,60 L 30.63,60 M 27.13,60 L 23.53,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37',
        },
        styles: {},
        fine: 'M 28.03,60 L 22.53,60 M 19.03,60 L 13.53,60 M 10.03,60 L 4.53,60 M 1.03,60 L -0.77,60 M 8.23,50 L -0.77,50 L -0.77,70 L -9.77,70 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.03,60 L 37.53,60 M 34.03,60 L 30.43,60',
      },
    },
  },
  isolator3p: {
    info: {
      category: 'protections',
      duplicateTag: 'false',
      type: 'switch',
      width: '180',
      height: '120',
      tagType: 'switches',
      name: 'Isolator 3P',
      description: 'Isolator 3P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 180 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-60.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-60.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '60.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '60.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 144,37 L 156,37',
        },
        styles: {},
        fine: 'M 21.13,60 L 15.63,60 M 12.13,60 L 6.63,60 M 3.13,60 L -2.37,60 M -5.87,60 L -7.67,60 M 1.33,50 L -7.67,50 L -7.67,70 L -16.67,70 M 141.13,60 L 135.63,60 M 132.13,60 L 126.63,60 M 123.13,60 L 117.63,60 M 114.13,60 L 108.63,60 M 105.13,60 L 99.63,60 M 96.13,60 L 90.63,60 M 87.13,60 L 81.63,60 M 78.13,60 L 72.63,60 M 69.13,60 L 63.63,60 M 60.13,60 L 54.63,60 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 144,37 L 156,37',
        },
        styles: {},
        fine: 'M 28.03,60 L 22.53,60 M 19.03,60 L 13.53,60 M 10.03,60 L 4.53,60 M 1.03,60 L -0.77,60 M 8.23,50 L -0.77,50 L -0.77,70 L -9.77,70 M 148.03,60 L 142.53,60 M 139.03,60 L 133.53,60 M 130.03,60 L 124.53,60 M 121.03,60 L 115.53,60 M 112.03,60 L 106.53,60 M 103.03,60 L 97.53,60 M 94.03,60 L 88.53,60 M 85.03,60 L 79.53,60 M 76.03,60 L 70.53,60 M 67.03,60 L 61.53,60 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60',
      },
    },
  },
  isolator4p: {
    info: {
      category: 'protections',
      duplicateTag: 'false',
      type: 'switch',
      width: '240',
      height: '120',
      tagType: 'switches',
      name: 'Isolator 4P',
      description: 'Isolator 4P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 240 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-90.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-90.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
          { id: '6', tag: '7', direction: '0', type: 'contact', dx: '90.0', dy: '-60.0' },
          { id: '7', tag: '8', direction: '2', type: 'contact', dx: '90.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '0,1' },
      { id: '3', nodeId1: '6', nodeId2: '7', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 144,37 L 156,37 M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 195,38 M 204,37 L 216,37',
        },
        styles: {},
        fine: 'M 21.13,60 L 15.63,60 M 12.13,60 L 6.63,60 M 3.13,60 L -2.37,60 M -5.87,60 L -7.67,60 M 1.33,50 L -7.67,50 L -7.67,70 L -16.67,70 M 201.13,60 L 195.63,60 M 192.13,60 L 186.63,60 M 183.13,60 L 177.63,60 M 174.13,60 L 168.63,60 M 165.13,60 L 159.63,60 M 156.13,60 L 150.63,60 M 147.13,60 L 141.63,60 M 138.13,60 L 132.63,60 M 129.13,60 L 123.63,60 M 120.13,60 L 114.63,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 144,37 L 156,37 M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 208.4,35 M 204,37 L 216,37',
        },
        styles: {},
        fine: 'M 28.03,60 L 22.53,60 M 19.03,60 L 13.53,60 M 10.03,60 L 4.53,60 M 1.03,60 L -0.77,60 M 8.23,50 L -0.77,50 L -0.77,70 L -9.77,70 M 208.03,60 L 202.53,60 M 199.03,60 L 193.53,60 M 190.03,60 L 184.53,60 M 181.03,60 L 175.53,60 M 172.03,60 L 166.53,60 M 163.03,60 L 157.53,60 M 154.03,60 L 148.53,60 M 145.03,60 L 139.53,60 M 136.03,60 L 130.53,60 M 127.03,60 L 121.53,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60',
      },
    },
  },
  junction2p: {
    info: {
      category: 'others',
      type: 'junction',
      duplicateTag: 'true',
      tagType: 'junctions',
      width: '60',
      height: '120',
      tagSize: '20',
      name: 'Connection 2P',
      description: 'Connection 2P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '', direction: '0', type: 'junction', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '', direction: '2', type: 'junction', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [{ id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] }],
      },
    ],
    shapes: { mainPath1: { tag: 'path', attrs: { d: 'M 30,0 L 30,120' }, styles: {} } },
  },
  junction2p90: {
    info: {
      category: 'others',
      type: 'junction',
      duplicateTag: 'true',
      tagType: 'junctions',
      width: '60',
      height: '60',
      name: 'Connection 2P 90°',
      description: 'Connection 2P 90°',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 60 60',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '', direction: '0', type: 'junction', dx: '-30.0', dy: '-30.0' },
          { id: '1', tag: '', direction: '1', type: 'junction', dx: '30.0', dy: '30.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              { id: 'mainFill1', type: 'main', style: 'fill' },
            ],
          },
        ],
      },
    ],
    shapes: { mainPath1: { tag: 'path', attrs: { d: 'M 0,0 L 0,60 L 60,60' }, styles: {} } },
  },
  junction3p: {
    info: {
      category: 'others',
      type: 'junction',
      duplicateTag: 'true',
      tagType: 'junctions',
      width: '60',
      height: '120',
      name: 'Connection 3P',
      description: 'Connection 3P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '', direction: '0', type: 'junction', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '', direction: '2', type: 'junction', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '', direction: '1', type: 'junction', dx: '30.0', dy: '0.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              { id: 'mainFill1', type: 'main', style: 'fill' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: { tag: 'path', attrs: { d: 'M 0,0 L 0,120 M 0,60 L 60,60' }, styles: {} },
      mainFill1: {
        tag: 'path',
        attrs: { d: 'M -7.5,60 A 7.5,7.5 0 1 0 7.5,60 A 7.5,7.5 0 1 0 -7.5,60 Z' },
        styles: {},
      },
    },
  },
  junction4p: {
    info: {
      category: 'others',
      type: 'junction',
      duplicateTag: 'true',
      tagType: 'junctions',
      width: '120',
      height: '120',
      name: 'Connection 4P',
      description: 'Connection 4P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '', direction: '0', type: 'junction', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '', direction: '2', type: 'junction', dx: '0.0', dy: '60.0' },
          { id: '2', tag: '', direction: '1', type: 'junction', dx: '60.0', dy: '0.0' },
          { id: '3', tag: '', direction: '3', type: 'junction', dx: '-60.0', dy: '0.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              { id: 'mainFill1', type: 'main', style: 'fill' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: { tag: 'path', attrs: { d: 'M 0,60 L 120,60 M 60,0 L 60,120' }, styles: {} },
      mainFill1: {
        tag: 'path',
        attrs: { d: 'M 52.5,60 A 7.5,7.5 0 1 0 67.5,60 A 7.5,7.5 0 1 0 52.5,60 Z' },
        styles: {},
      },
    },
  },
  junctionPE: {
    info: {
      category: 'others',
      type: 'junction',
      iconY: '-5',
      iconX: '0',
      duplicateTag: 'true',
      tagType: 'junctions',
      width: '60',
      height: '60',
      name: 'Connection Ground',
      description: 'Connection Ground',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 60 60',
    nodes: [
      {
        id: '0',
        nodes: [{ id: '0', tag: 'PE', direction: '2', type: 'junction', dx: '0.0', dy: '30.0' }],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              { id: 'mainFill1', type: 'main', style: 'fill' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: { tag: 'path', attrs: { d: 'M 30,60 L 30,0 M 10,0 L 50,0' }, styles: {} },
    },
  },
  lamp: {
    info: {
      category: 'loads',
      type: 'load',
      tagType: 'loads',
      colorType: 'light',
      width: '60',
      height: '120',
      name: 'Light',
      description: 'Light',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'X1', direction: '0', type: 'load', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: 'X2', direction: '2', type: 'load', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          {
            id: '1',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '1' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '2',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '1' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '3',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '1' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '4',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '5',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '6',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,36 M 30,84 L 30,120 M 6,60 A 24,24 0 1 0 54,60 A 24,24 0 1 0 6,60',
        },
        styles: {},
        fine: 'M 13,43 L 47,77 M 47,43 L 13,77',
      },
      mainFill1: {
        tag: 'path',
        attrs: { d: 'M 6,60 A 24,24 0 1 0 54,60 A 24,24 0 1 0 6,60 Z' },
        styles: {},
      },
    },
  },
  lampBlink: {
    info: {
      category: 'loads',
      type: 'load',
      tagType: 'loads',
      colorType: 'light',
      timerType: 'flashLight',
      width: '60',
      height: '120',
      name: 'Light Blink',
      description: 'Light Blink',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'X1', direction: '0', type: 'load', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: 'X2', direction: '2', type: 'load', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          {
            id: '1',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '1' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '2',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '1' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '3',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '1' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '4',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '5',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '6',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,36 M 30,84 L 30,120 M 6,60 A 24,24 0 1 0 54,60 A 24,24 0 1 0 6,60',
        },
        styles: {},
        fine: 'M 13,43 L 47,77 M 47,43 L 13,77 M 57.5,64 L 61,64 L 61,56 L 68,56 L 68,64 L 71.5,64',
      },
      mainFill1: {
        tag: 'path',
        attrs: { d: 'M 6,60 A 24,24 0 1 0 54,60 A 24,24 0 1 0 6,60 Z' },
        styles: {},
      },
    },
  },
  motor1ph: {
    info: {
      category: 'motors',
      type: 'motor3ph',
      iconY: '5',
      iconX: '0',
      motorType: 'singleMotor',
      tagType: 'motors',
      width: '180',
      height: '180',
      name: 'Single-Phase Motor',
      description: 'Single-Phase Motor',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 180 180',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'load', dx: '-30.0', dy: '-90.0' },
          { id: '1', tag: '2', direction: '0', type: 'load', dx: '30.0', dy: '-90.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '0' },
              { id: 'mainPath', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '2',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '0' },
              { id: 'mainPath', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,26.75 M 120,0 L 120,26.75 M 20,90 A 70,70 0 1 0 160,90 A 70,70 0 1 0 20,90',
        },
        styles: {},
      },
      fillPath1: {
        tag: 'path',
        attrs: { d: 'M 20,90 A 70,70 0 1 0 160,90 A 70,70 0 1 0 20,90 Z' },
        styles: {},
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M78 88H82.44V77.7C82.44 76.06 82.32 72.85 82.28 70.2C83.06 73.13 83.94 76.19 84.45 77.7L88.12 88H91.89L95.51 77.7C96.02 76.15 96.94 72.97 97.68 70.03C97.63 72.78 97.51 76.06 97.51 77.7V88H102.01V66.17H95.13L91.64 76.19C91.2 77.58 90.53 80.5 90.03 82.86C89.52 80.49 88.84 77.57 88.4 76.19L84.86 66.17H78Z M80.97 98.63H76.85L72.71 101.54V105.05L77.01 102.02H77.13V117.4H80.97Z M 86,108.95 L 86.58,108.27 L 87.16,107.62 L 87.71,107.03 L 88.25,106.5 L 88.76,106.05 L 89.23,105.69 L 89.66,105.43 L 90.04,105.26 L 90.37,105.17 L 90.66,105.15 L 90.95,105.17 L 91.28,105.26 L 91.66,105.43 L 92.09,105.69 L 92.56,106.05 L 93.07,106.5 L 93.61,107.03 L 94.16,107.62 L 94.74,108.27 L 95.32,108.95 L 95.92,109.64 L 96.54,110.34 L 97.17,111.01 L 97.82,111.65 L 98.5,112.25 L 99.21,112.79 L 99.97,113.25 L 100.77,113.6 L 101.63,113.84 L 102.53,113.92 L 103.42,113.84 L 104.28,113.6 L 105.09,113.25 L 105.85,112.79 L 106.56,112.25 L 107.24,111.65 L 107.89,111.01 L 108.52,110.34 L 109.13,109.64 L 109.73,108.95 L 107.19,106.76 L 106.6,107.44 L 106.03,108.08 L 105.48,108.68 L 104.94,109.21 L 104.43,109.66 L 103.96,110.02 L 103.53,110.28 L 103.15,110.45 L 102.82,110.54 L 102.53,110.56 L 102.23,110.54 L 101.91,110.45 L 101.53,110.28 L 101.1,110.02 L 100.62,109.66 L 100.12,109.21 L 99.58,108.68 L 99.02,108.08 L 98.45,107.44 L 97.86,106.76 L 97.26,106.07 L 96.65,105.37 L 96.02,104.7 L 95.37,104.05 L 94.69,103.46 L 93.98,102.92 L 93.22,102.46 L 92.41,102.1 L 91.55,101.87 L 90.66,101.79 L 89.77,101.87 L 88.91,102.1 L 88.1,102.46 L 87.34,102.92 L 86.63,103.46 L 85.95,104.05 L 85.3,104.7 L 84.67,105.37 L 84.06,106.07 L 83.46,106.76 Z',
        },
        styles: {},
      },
    },
  },
  motor3ph: {
    info: {
      category: 'motors',
      type: 'motor3ph',
      motorType: 'threePhaseMotor',
      iconY: '5',
      iconX: '0',
      tagType: 'motors',
      width: '180',
      height: '180',
      name: 'Three-Phase Motor',
      description: 'Three-Phase Motor',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 180 180',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'U', direction: '0', type: 'load', dx: '-60.0', dy: '-90.0' },
          { id: '1', tag: 'V', direction: '0', type: 'load', dx: '0', dy: '-90.0' },
          { id: '2', tag: 'W', direction: '0', type: 'load', dx: '60.0', dy: '-90.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '0' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              { id: 'pathFill2', type: 'main', style: 'fill' },
              {
                id: 'pathFill3',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath1',
                strokeWidth: '10',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
            ],
          },
          {
            id: '2',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '0' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              { id: 'pathFill2', type: 'main', style: 'fill' },
              {
                id: 'pathFill4',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath1',
                strokeWidth: '10',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,53.94 M 90,0 L 90,20 M 150,0 L 150,53.94 M 20,90 A 70,70 0 1 0 160,90 A 70,70 0 1 0 20,90',
        },
        styles: {},
      },
      fillPath1: {
        tag: 'path',
        attrs: { d: 'M 20,90 A 70,70 0 1 0 160,90 A 70,70 0 1 0 20,90 Z' },
        styles: {},
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M78 88H82.44V77.7C82.44 76.06 82.32 72.85 82.28 70.2C83.06 73.13 83.94 76.19 84.45 77.7L88.12 88H91.89L95.51 77.7C96.02 76.15 96.94 72.97 97.68 70.03C97.63 72.78 97.51 76.06 97.51 77.7V88H102.01V66.17H95.13L91.64 76.19C91.2 77.58 90.53 80.5 90.03 82.86C89.52 80.49 88.84 77.57 88.4 76.19L84.86 66.17H78Z M77.07 117.65C81.26 117.65 84.24 115.35 84.24 112.15C84.24 109.82 82.78 108.14 80.05 107.78V107.64C82.13 107.23 83.56 105.75 83.56 103.64C83.56 100.71 80.99 98.38 77.14 98.38C73.32 98.38 70.44 100.62 70.39 103.83H74.09C74.13 102.37 75.47 101.45 77.11 101.45C78.74 101.45 79.83 102.43 79.83 103.88C79.83 105.38 78.56 106.4 76.73 106.4H75V109.26H76.73C78.91 109.26 80.24 110.35 80.24 111.89C80.24 113.42 78.94 114.46 77.09 114.46C75.31 114.46 73.95 113.55 73.89 112.13H70.02C70.07 115.4 72.99 117.65 77.07 117.65Z M 88.76,108.95 L 89.35,108.27 L 89.92,107.62 L 90.48,107.03 L 91.01,106.5 L 91.52,106.05 L 92,105.69 L 92.43,105.43 L 92.8,105.26 L 93.13,105.17 L 93.43,105.15 L 93.72,105.17 L 94.05,105.26 L 94.42,105.43 L 94.85,105.69 L 95.33,106.05 L 95.84,106.5 L 96.37,107.03 L 96.93,107.62 L 97.5,108.27 L 98.09,108.95 L 98.69,109.64 L 99.3,110.34 L 99.93,111.01 L 100.58,111.65 L 101.26,112.25 L 101.97,112.79 L 102.73,113.25 L 103.54,113.6 L 104.4,113.84 L 105.29,113.92 L 106.19,113.84 L 107.05,113.6 L 107.86,113.25 L 108.61,112.79 L 109.32,112.25 L 110,111.65 L 110.65,111.01 L 111.28,110.34 L 111.9,109.64 L 112.5,108.95 L 109.96,106.76 L 109.37,107.44 L 108.8,108.08 L 108.24,108.68 L 107.71,109.21 L 107.2,109.66 L 106.72,110.02 L 106.29,110.28 L 105.91,110.45 L 105.59,110.54 L 105.29,110.56 L 105,110.54 L 104.67,110.45 L 104.29,110.28 L 103.86,110.02 L 103.39,109.66 L 102.88,109.21 L 102.34,108.68 L 101.79,108.08 L 101.22,107.44 L 100.63,106.76 L 100.03,106.07 L 99.42,105.37 L 98.78,104.7 L 98.13,104.05 L 97.46,103.46 L 96.74,102.92 L 95.99,102.46 L 95.18,102.1 L 94.32,101.87 L 93.43,101.79 L 92.53,101.87 L 91.67,102.1 L 90.86,102.46 L 90.11,102.92 L 89.39,103.46 L 88.72,104.05 L 88.07,104.7 L 87.43,105.37 L 86.82,106.07 L 86.22,106.76 Z',
        },
        styles: {},
      },
      strokePath1: {
        tag: 'path',
        attrs: { d: 'M 16.5,90 A 73.5,73.5 0 0 1 163.5,90 L 156.5,90 A 66.5,66.5 0 0 0 23.5,90 Z' },
        styles: {},
      },
      pathFill3: { tag: 'path', attrs: { d: 'M 142,76 L 174,76 L 158,104 Z' }, styles: {} },
      pathFill4: { tag: 'path', attrs: { d: 'M 6,76 L 38,76 L 22,104 Z' }, styles: {} },
    },
  },
  motorBreaker1p: {
    info: {
      category: 'protections',
      type: 'switch',
      tagType: 'breakers',
      width: '120',
      height: '240',
      name: 'Motor-Breaker 1P',
      description: 'Motor-Breaker 1P',
    },
    viewBox: '0 0 120 240',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '0.0', dy: '-120.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '0.0', dy: '120.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 45,38 M 55,32 L 65,42 M 65,32 L 55,42 M 60,83 L 60,126 M 60,126 L 60,133 L 74,133 L 74,144 L 60,144 L 60,154 M 60,188 L 60,240',
        },
        styles: {},
        fine: 'M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 24.13,60 L 18.63,60 M 15.13,60 L 9.63,60 M 20,126 L 100,126 L 100,188 L 20,188 Z M 20,154 L 100,154 M 50,162 L 50,180 M 46,162 L 54,162 M 46,180 L 54,180 M 61,163 L 74,171 L 61,179 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M -6,156 L -6,161.5 M -6,165 L -6,170.5 M 19,140 L 13.5,140 M 10,140 L 4.5,140 M 1,140 L -4.5,140 M 19,171 L 13.5,171 M 10,171 L 4.5,171 M 1,171 L -4.5,171',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 58.4,35 M 55,32 L 65,42 M 65,32 L 55,42 M 60,83 L 60,126 M 60,126 L 60,133 L 74,133 L 74,144 L 60,144 L 60,154 M 60,188 L 60,240',
        },
        styles: {},
        fine: 'M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 31.03,60 L 25.53,60 M 22.03,60 L 16.53,60 M 13.03,60 L 9,60 M 20,126 L 100,126 L 100,188 L 20,188 Z M 20,154 L 100,154 M 50,162 L 50,180 M 46,162 L 54,162 M 46,180 L 54,180 M 61,163 L 74,171 L 61,179 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M -6,156 L -6,161.5 M -6,165 L -6,170.5 M 19,140 L 13.5,140 M 10,140 L 4.5,140 M 1,140 L -4.5,140 M 19,171 L 13.5,171 M 10,171 L 4.5,171 M 1,171 L -4.5,171',
      },
    },
  },
  motorBreaker2p: {
    info: {
      category: 'protections',
      type: 'switch',
      tagType: 'breakers',
      width: '180',
      height: '240',
      name: 'Motor-Breaker 2P',
      description: 'Motor-Breaker 2P',
    },
    viewBox: '0 0 180 240',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-30.0', dy: '-120.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-30.0', dy: '120.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '30.0', dy: '-120.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '30.0', dy: '120.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 45,38 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 105,38 M 115,32 L 125,42 M 125,32 L 115,42 M 60,83 L 60,126 M 60,126 L 60,133 L 74,133 L 74,144 L 60,144 L 60,154 M 60,188 L 60,240 M 120,83 L 120,126 M 120,126 L 120,133 L 134,133 L 134,144 L 120,144 L 120,154 M 120,188 L 120,240',
        },
        styles: {},
        fine: 'M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60 M 21.13,60 L 15.63,60 M 12.13,60 L 9,60 M 20,126 L 160,126 L 160,188 L 20,188 Z M 20,154 L 160,154 M 50,162 L 50,180 M 46,162 L 54,162 M 46,180 L 54,180 M 61,163 L 74,171 L 61,179 M 110,162 L 110,180 M 106,162 L 114,162 M 106,180 L 114,180 M 121,163 L 134,171 L 121,179 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M -6,156 L -6,161.5 M -6,165 L -6,170.5 M 19,140 L 13.5,140 M 10,140 L 4.5,140 M 1,140 L -4.5,140 M 19,171 L 13.5,171 M 10,171 L 4.5,171 M 1,171 L -4.5,171',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 58.4,35 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 118.4,35 M 115,32 L 125,42 M 125,32 L 115,42 M 60,83 L 60,126 M 60,126 L 60,133 L 74,133 L 74,144 L 60,144 L 60,154 M 60,188 L 60,240 M 120,83 L 120,126 M 120,126 L 120,133 L 134,133 L 134,144 L 120,144 L 120,154 M 120,188 L 120,240',
        },
        styles: {},
        fine: 'M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60 M 28.03,60 L 22.53,60 M 19.03,60 L 13.53,60 M 20,126 L 160,126 L 160,188 L 20,188 Z M 20,154 L 160,154 M 50,162 L 50,180 M 46,162 L 54,162 M 46,180 L 54,180 M 61,163 L 74,171 L 61,179 M 110,162 L 110,180 M 106,162 L 114,162 M 106,180 L 114,180 M 121,163 L 134,171 L 121,179 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M -6,156 L -6,161.5 M -6,165 L -6,170.5 M 19,140 L 13.5,140 M 10,140 L 4.5,140 M 1,140 L -4.5,140 M 19,171 L 13.5,171 M 10,171 L 4.5,171 M 1,171 L -4.5,171',
      },
    },
  },
  motorBreaker3p: {
    info: {
      category: 'protections',
      type: 'switch',
      tagType: 'breakers',
      width: '240',
      height: '240',
      name: 'Motor-Breaker 3P',
      description: 'Motor-Breaker 3P',
    },
    viewBox: '0 0 240 240',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-60.0', dy: '-120.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-60.0', dy: '120.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '0.0', dy: '-120.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '0.0', dy: '120.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '60.0', dy: '-120.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '60.0', dy: '120.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 45,38 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 105,38 M 115,32 L 125,42 M 125,32 L 115,42 M 180,0 L 180,37 M 180,83 L 165,38 M 175,32 L 185,42 M 185,32 L 175,42 M 60,83 L 60,126 M 60,126 L 60,133 L 74,133 L 74,144 L 60,144 L 60,154 M 60,188 L 60,240 M 120,83 L 120,126 M 120,126 L 120,133 L 134,133 L 134,144 L 120,144 L 120,154 M 120,188 L 120,240 M 180,83 L 180,126 M 180,126 L 180,133 L 194,133 L 194,144 L 180,144 L 180,154 M 180,188 L 180,240',
        },
        styles: {},
        fine: 'M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 171.13,60 L 165.63,60 M 162.13,60 L 156.63,60 M 153.13,60 L 147.63,60 M 144.13,60 L 138.63,60 M 135.13,60 L 129.63,60 M 126.13,60 L 120.63,60 M 117.13,60 L 111.63,60 M 108.13,60 L 102.63,60 M 99.13,60 L 93.63,60 M 90.13,60 L 84.63,60 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.13,60 L 30.63,60 M 27.13,60 L 21.63,60 M 18.13,60 L 12.63,60 M 20,126 L 220,126 L 220,188 L 20,188 Z M 20,154 L 220,154 M 50,162 L 50,180 M 46,162 L 54,162 M 46,180 L 54,180 M 61,163 L 74,171 L 61,179 M 110,162 L 110,180 M 106,162 L 114,162 M 106,180 L 114,180 M 121,163 L 134,171 L 121,179 M 170,162 L 170,180 M 166,162 L 174,162 M 166,180 L 174,180 M 181,163 L 194,171 L 181,179 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M -6,156 L -6,161.5 M -6,165 L -6,170.5 M 19,140 L 13.5,140 M 10,140 L 4.5,140 M 1,140 L -4.5,140 M 19,171 L 13.5,171 M 10,171 L 4.5,171 M 1,171 L -4.5,171',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 58.4,35 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 118.4,35 M 115,32 L 125,42 M 125,32 L 115,42 M 180,0 L 180,37 M 180,83 L 178.4,35 M 175,32 L 185,42 M 185,32 L 175,42 M 60,83 L 60,126 M 60,126 L 60,133 L 74,133 L 74,144 L 60,144 L 60,154 M 60,188 L 60,240 M 120,83 L 120,126 M 120,126 L 120,133 L 134,133 L 134,144 L 120,144 L 120,154 M 120,188 L 120,240 M 180,83 L 180,126 M 180,126 L 180,133 L 194,133 L 194,144 L 180,144 L 180,154 M 180,188 L 180,240',
        },
        styles: {},
        fine: 'M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 178.03,60 L 172.53,60 M 169.03,60 L 163.53,60 M 160.03,60 L 154.53,60 M 151.03,60 L 145.53,60 M 142.03,60 L 136.53,60 M 133.03,60 L 127.53,60 M 124.03,60 L 118.53,60 M 115.03,60 L 109.53,60 M 106.03,60 L 100.53,60 M 97.03,60 L 91.53,60 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.03,60 L 37.53,60 M 34.03,60 L 28.53,60 M 25.03,60 L 19.53,60 M 16.03,60 L 10.53,60 M 20,126 L 220,126 L 220,188 L 20,188 Z M 20,154 L 220,154 M 50,162 L 50,180 M 46,162 L 54,162 M 46,180 L 54,180 M 61,163 L 74,171 L 61,179 M 110,162 L 110,180 M 106,162 L 114,162 M 106,180 L 114,180 M 121,163 L 134,171 L 121,179 M 170,162 L 170,180 M 166,162 L 174,162 M 166,180 L 174,180 M 181,163 L 194,171 L 181,179 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M -6,156 L -6,161.5 M -6,165 L -6,170.5 M 19,140 L 13.5,140 M 10,140 L 4.5,140 M 1,140 L -4.5,140 M 19,171 L 13.5,171 M 10,171 L 4.5,171 M 1,171 L -4.5,171',
      },
    },
  },
  motorBreaker4p: {
    info: {
      category: 'protections',
      type: 'switch',
      tagType: 'breakers',
      width: '300',
      height: '240',
      name: 'Motor-Breaker 4P',
      description: 'Motor-Breaker 4P',
    },
    viewBox: '0 0 300 240',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-90.0', dy: '-120.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-90.0', dy: '120.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '-30.0', dy: '-120.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '-30.0', dy: '120.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '30.0', dy: '-120.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '30.0', dy: '120.0' },
          { id: '6', tag: '7', direction: '0', type: 'contact', dx: '90.0', dy: '-120.0' },
          { id: '7', tag: '8', direction: '2', type: 'contact', dx: '90.0', dy: '120.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '0,1' },
      { id: '3', nodeId1: '6', nodeId2: '7', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 45,38 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 105,38 M 115,32 L 125,42 M 125,32 L 115,42 M 180,0 L 180,37 M 180,83 L 165,38 M 175,32 L 185,42 M 185,32 L 175,42 M 240,0 L 240,37 M 240,83 L 225,38 M 235,32 L 245,42 M 245,32 L 235,42 M 60,83 L 60,126 M 60,126 L 60,133 L 74,133 L 74,144 L 60,144 L 60,154 M 60,188 L 60,240 M 120,83 L 120,126 M 120,126 L 120,133 L 134,133 L 134,144 L 120,144 L 120,154 M 120,188 L 120,240 M 180,83 L 180,126 M 180,126 L 180,133 L 194,133 L 194,144 L 180,144 L 180,154 M 180,188 L 180,240 M 240,83 L 240,126 M 240,126 L 240,133 L 254,133 L 254,144 L 240,144 L 240,154 M 240,188 L 240,240',
        },
        styles: {},
        fine: 'M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 231.13,60 L 225.63,60 M 222.13,60 L 216.63,60 M 213.13,60 L 207.63,60 M 204.13,60 L 198.63,60 M 195.13,60 L 189.63,60 M 186.13,60 L 180.63,60 M 177.13,60 L 171.63,60 M 168.13,60 L 162.63,60 M 159.13,60 L 153.63,60 M 150.13,60 L 144.63,60 M 141.13,60 L 135.63,60 M 132.13,60 L 126.63,60 M 123.13,60 L 117.63,60 M 114.13,60 L 108.63,60 M 105.13,60 L 99.63,60 M 96.13,60 L 90.63,60 M 87.13,60 L 81.63,60 M 78.13,60 L 72.63,60 M 69.13,60 L 63.63,60 M 60.13,60 L 54.63,60 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 24.13,60 L 18.63,60 M 15.13,60 L 9.63,60 M 20,126 L 280,126 L 280,188 L 20,188 Z M 20,154 L 280,154 M 50,162 L 50,180 M 46,162 L 54,162 M 46,180 L 54,180 M 61,163 L 74,171 L 61,179 M 110,162 L 110,180 M 106,162 L 114,162 M 106,180 L 114,180 M 121,163 L 134,171 L 121,179 M 170,162 L 170,180 M 166,162 L 174,162 M 166,180 L 174,180 M 181,163 L 194,171 L 181,179 M 230,162 L 230,180 M 226,162 L 234,162 M 226,180 L 234,180 M 241,163 L 254,171 L 241,179 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M -6,156 L -6,161.5 M -6,165 L -6,170.5 M 19,140 L 13.5,140 M 10,140 L 4.5,140 M 1,140 L -4.5,140 M 19,171 L 13.5,171 M 10,171 L 4.5,171 M 1,171 L -4.5,171',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 58.4,35 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 118.4,35 M 115,32 L 125,42 M 125,32 L 115,42 M 180,0 L 180,37 M 180,83 L 178.4,35 M 175,32 L 185,42 M 185,32 L 175,42 M 240,0 L 240,37 M 240,83 L 238.4,35 M 235,32 L 245,42 M 245,32 L 235,42 M 60,83 L 60,126 M 60,126 L 60,133 L 74,133 L 74,144 L 60,144 L 60,154 M 60,188 L 60,240 M 120,83 L 120,126 M 120,126 L 120,133 L 134,133 L 134,144 L 120,144 L 120,154 M 120,188 L 120,240 M 180,83 L 180,126 M 180,126 L 180,133 L 194,133 L 194,144 L 180,144 L 180,154 M 180,188 L 180,240 M 240,83 L 240,126 M 240,126 L 240,133 L 254,133 L 254,144 L 240,144 L 240,154 M 240,188 L 240,240',
        },
        styles: {},
        fine: 'M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 238.03,60 L 232.53,60 M 229.03,60 L 223.53,60 M 220.03,60 L 214.53,60 M 211.03,60 L 205.53,60 M 202.03,60 L 196.53,60 M 193.03,60 L 187.53,60 M 184.03,60 L 178.53,60 M 175.03,60 L 169.53,60 M 166.03,60 L 160.53,60 M 157.03,60 L 151.53,60 M 148.03,60 L 142.53,60 M 139.03,60 L 133.53,60 M 130.03,60 L 124.53,60 M 121.03,60 L 115.53,60 M 112.03,60 L 106.53,60 M 103.03,60 L 97.53,60 M 94.03,60 L 88.53,60 M 85.03,60 L 79.53,60 M 76.03,60 L 70.53,60 M 67.03,60 L 61.53,60 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 31.03,60 L 25.53,60 M 22.03,60 L 16.53,60 M 13.03,60 L 9,60 M 20,126 L 280,126 L 280,188 L 20,188 Z M 20,154 L 280,154 M 50,162 L 50,180 M 46,162 L 54,162 M 46,180 L 54,180 M 61,163 L 74,171 L 61,179 M 110,162 L 110,180 M 106,162 L 114,162 M 106,180 L 114,180 M 121,163 L 134,171 L 121,179 M 170,162 L 170,180 M 166,162 L 174,162 M 166,180 L 174,180 M 181,163 L 194,171 L 181,179 M 230,162 L 230,180 M 226,162 L 234,162 M 226,180 L 234,180 M 241,163 L 254,171 L 241,179 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M -6,156 L -6,161.5 M -6,165 L -6,170.5 M 19,140 L 13.5,140 M 10,140 L 4.5,140 M 1,140 L -4.5,140 M 19,171 L 13.5,171 M 10,171 L 4.5,171 M 1,171 L -4.5,171',
      },
    },
  },
  motorDC: {
    info: {
      category: 'motors',
      type: 'motorDc',
      tagType: 'loads',
      width: '120',
      height: '180',
      name: 'DC Motor',
      description: 'DC Motor',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 180',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'X1', direction: '0', type: 'load', dx: '0.0', dy: '-90.0' },
          { id: '1', tag: 'X2', direction: '2', type: 'load', dx: '0.0', dy: '90.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'pathFill2', type: 'main', style: 'fill' },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '0' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              { id: 'pathFill2', type: 'main', style: 'fill' },
              {
                id: 'pathFill3',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath1',
                strokeWidth: '7',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
            ],
          },
          {
            id: '2',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '0' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              { id: 'pathFill2', type: 'main', style: 'fill' },
              {
                id: 'pathFill4',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath1',
                strokeWidth: '7',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,25 M 60,155 L 60,180 M 15,90 A 45,45 0 1 0 105,90 A 45,45 0 1 0 15,90',
        },
        styles: {},
      },
      fillPath1: {
        tag: 'path',
        attrs: { d: 'M 15,90 A 45,45 0 1 0 105,90 A 45,45 0 1 0 15,90 Z' },
        styles: {},
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M48.8 93H52.95V83.39C52.95 81.86 52.84 78.86 52.79 76.39C53.52 79.12 54.34 81.98 54.82 83.39L58.25 93H61.76L65.14 83.39C65.62 81.94 66.48 78.97 67.16 76.22C67.12 78.79 67.01 81.86 67.01 83.39V93H71.21V72.63H64.79L61.53 81.98C61.12 83.28 60.49 86 60.03 88.2C59.55 85.99 58.92 83.27 58.51 81.98L55.2 72.63H48.8Z M 49,99 L 71,99 L 71,102 L 49,102 Z M 49,105.5 L 54,105.5 L 54,108.5 L 49,108.5 Z M 57.5,105.5 L 62.5,105.5 L 62.5,108.5 L 57.5,108.5 Z M 66,105.5 L 71,105.5 L 71,108.5 L 66,108.5 Z',
        },
        styles: {},
      },
      pathFill2: {
        tag: 'path',
        attrs: {
          d: 'M 45,25 H 75 V 47.5 Q 60,43 45,47.5 Z M 45,155 H 75 V 132.5 Q 60,137 45,132.5 Z',
        },
        styles: {},
      },
      strokePath1: {
        tag: 'path',
        attrs: { d: 'M 11.5,90 A 48.5,48.5 0 0 1 108.5,90 L 101.5,90 A 41.5,41.5 0 0 0 18.5,90 Z' },
        styles: {},
      },
      pathFill3: { tag: 'path', attrs: { d: 'M 4.5,76 L 34.5,76 L 19.5,102 Z' }, styles: {} },
      pathFill4: { tag: 'path', attrs: { d: 'M 85.5,76 L 115.5,76 L 100.5,102 Z' }, styles: {} },
    },
  },
  motorDhalander: {
    info: {
      category: 'motors',
      type: 'motor3ph',
      motorType: 'dahlander',
      tagType: 'motors',
      width: '180',
      height: '180',
      name: 'Three-Phase Motor Dahlander',
      description: 'Three-Phase Motor Dahlander',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 180 180',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'U1', direction: '0', type: 'load', dx: '-60.0', dy: '-90.0' },
          { id: '1', tag: 'V1', direction: '0', type: 'load', dx: '0', dy: '-90.0' },
          { id: '2', tag: 'W1', direction: '0', type: 'load', dx: '60.0', dy: '-90.0' },
          { id: '3', tag: 'U2', direction: '2', type: 'load', dx: '-60.0', dy: '90.0' },
          { id: '4', tag: 'V2', direction: '2', type: 'load', dx: '0', dy: '90.0' },
          { id: '5', tag: 'W2', direction: '2', type: 'load', dx: '60.0', dy: '90.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '1' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              { id: 'pathFill2', type: 'main', style: 'fill' },
              {
                id: 'pathFill3',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath1',
                strokeWidth: '10',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath2',
                strokeWidth: '8',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
            ],
          },
          {
            id: '2',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '1' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              { id: 'pathFill2', type: 'main', style: 'fill' },
              {
                id: 'pathFill4',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath1',
                strokeWidth: '10',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath2',
                strokeWidth: '8',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
            ],
          },
          {
            id: '3',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '0' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              {
                id: 'pathFill3',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath1',
                strokeWidth: '10',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath3',
                strokeWidth: '8',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
            ],
          },
          {
            id: '4',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '0' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              {
                id: 'pathFill4',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath1',
                strokeWidth: '10',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath3',
                strokeWidth: '8',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
            ],
          },
          {
            id: '5',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '2' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,53.94 M 90,0 L 90,20 M 150,0 L 150,53.94 M 30,180 L 30,126.06 M 90,180 L 90,160 M 150,180 L 150,126.06 M 20,90 A 70,70 0 1 0 160,90 A 70,70 0 1 0 20,90',
        },
        styles: {},
      },
      fillPath1: {
        tag: 'path',
        attrs: { d: 'M 20,90 A 70,70 0 1 0 160,90 A 70,70 0 1 0 20,90 Z' },
        styles: {},
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M79.2 65H83.2V55.73C83.2 54.26 83.09 51.37 83.05 48.98C83.75 51.62 84.54 54.37 85 55.73L88.31 65H91.7L94.96 55.73C95.42 54.33 96.25 51.47 96.91 48.82C96.87 51.3 96.76 54.26 96.76 55.73V65H100.81V45.36H94.61L91.48 54.37C91.08 55.63 90.47 58.25 90.03 60.37C89.56 58.24 88.96 55.61 88.56 54.37L85.37 45.36H79.2Z M78.37 91.69C82.13 91.69 84.82 89.61 84.82 86.73C84.82 84.63 83.5 83.13 81.04 82.8V82.67C82.91 82.31 84.21 80.97 84.21 79.08C84.21 76.44 81.89 74.34 78.42 74.34C74.99 74.34 72.39 76.36 72.35 79.25H75.68C75.71 77.93 76.93 77.11 78.4 77.11C79.86 77.11 80.85 77.99 80.85 79.29C80.85 80.64 79.71 81.56 78.06 81.56H76.5V84.14H78.06C80.02 84.14 81.21 85.11 81.21 86.51C81.21 87.88 80.05 88.82 78.38 88.82C76.78 88.82 75.56 87.99 75.5 86.72H72.02C72.06 89.66 74.69 91.69 78.37 91.69Z M 88.89,83.85 L 89.41,83.24 L 89.93,82.66 L 90.43,82.13 L 90.91,81.65 L 91.37,81.24 L 91.8,80.92 L 92.18,80.69 L 92.52,80.54 L 92.82,80.45 L 93.08,80.43 L 93.35,80.45 L 93.64,80.54 L 93.98,80.69 L 94.37,80.92 L 94.8,81.24 L 95.25,81.65 L 95.74,82.13 L 96.24,82.66 L 96.75,83.24 L 97.28,83.85 L 97.82,84.48 L 98.37,85.1 L 98.94,85.71 L 99.53,86.29 L 100.14,86.83 L 100.78,87.31 L 101.46,87.72 L 102.19,88.04 L 102.96,88.25 L 103.76,88.33 L 104.57,88.25 L 105.34,88.04 L 106.07,87.72 L 106.75,87.31 L 107.39,86.83 L 108,86.29 L 108.59,85.71 L 109.15,85.1 L 109.71,84.48 L 110.25,83.85 L 107.96,81.88 L 107.43,82.49 L 106.92,83.08 L 106.42,83.61 L 105.93,84.09 L 105.48,84.49 L 105.05,84.82 L 104.66,85.05 L 104.32,85.2 L 104.03,85.28 L 103.76,85.31 L 103.5,85.28 L 103.21,85.2 L 102.87,85.05 L 102.48,84.82 L 102.05,84.49 L 101.59,84.09 L 101.11,83.61 L 100.61,83.08 L 100.09,82.49 L 99.57,81.88 L 99.03,81.26 L 98.47,80.64 L 97.91,80.03 L 97.32,79.45 L 96.71,78.91 L 96.07,78.43 L 95.39,78.02 L 94.66,77.69 L 93.89,77.48 L 93.08,77.41 L 92.28,77.48 L 91.5,77.69 L 90.78,78.02 L 90.1,78.43 L 89.45,78.91 L 88.84,79.45 L 88.26,80.03 L 87.69,80.64 L 87.14,81.26 L 86.6,81.88 Z M51.03 115C55.02 115 57.37 112.53 57.37 108.43C57.37 104.37 55.02 101.9 51.12 101.9H46.6V115ZM48.95 112.97V103.93H50.98C53.66 103.93 55.05 105.44 55.05 108.43C55.05 111.46 53.66 112.97 50.92 112.97Z M62.24 115.2C63.76 115.2 64.7 114.49 65.13 113.65H65.21V115H67.4V108.43C67.4 105.82 65.24 105.05 63.4 105.05C61.43 105.05 59.81 105.89 59.23 107.62L61.35 108.05C61.58 107.4 62.26 106.81 63.4 106.81C64.52 106.81 65.12 107.37 65.12 108.33V108.37C65.12 109.05 64.4 109.08 62.69 109.26C60.79 109.46 58.95 110.03 58.95 112.24C58.95 114.17 60.36 115.2 62.24 115.2ZM62.82 113.51C61.86 113.51 61.16 113.07 61.16 112.21C61.16 111.32 61.94 110.94 62.96 110.8C63.55 110.72 64.83 110.56 65.14 110.32V111.48C65.14 112.57 64.23 113.51 62.82 113.51Z M72.11 109.24C72.11 107.82 72.99 106.99 74.21 106.99C75.41 106.99 76.13 107.78 76.13 109.1V115H78.42V108.75C78.42 106.39 77.08 105.05 75.06 105.05C73.66 105.05 72.67 105.7 72.08 106.99V101.9H69.83V115H72.11Z M83.14 101.9H80.85V115H83.14Z M88.3 115.2C89.83 115.2 90.76 114.49 91.2 113.65H91.28V115H93.47V108.43C93.47 105.82 91.31 105.05 89.46 105.05C87.5 105.05 85.88 105.89 85.3 107.62L87.42 108.05C87.65 107.4 88.33 106.81 89.47 106.81C90.59 106.81 91.19 107.37 91.19 108.33V108.37C91.19 109.05 90.47 109.08 88.76 109.26C86.86 109.46 85.02 110.03 85.02 112.24C85.02 114.17 86.43 115.2 88.3 115.2ZM88.89 113.51C87.93 113.51 87.23 113.07 87.23 112.21C87.23 111.32 88 110.94 89.03 110.8C89.62 110.72 90.9 110.56 91.2 110.32V111.48C91.2 112.57 90.3 113.51 88.89 113.51Z M98.18 109.24C98.18 107.82 99.06 106.99 100.28 106.99C101.48 106.99 102.2 107.78 102.2 109.1V115H104.48V108.75C104.48 106.39 103.15 105.05 101.13 105.05C99.69 105.05 98.67 105.75 98.09 107.13L98.06 105.17H95.9V115H98.18Z M110.53 115.18C112.23 115.18 112.98 114.16 113.34 113.44H113.48V115H115.73V101.9H113.44V106.8H113.34C112.99 106.11 112.27 105.05 110.52 105.05C108.25 105.05 106.48 106.83 106.48 110.1C106.48 113.33 108.2 115.18 110.53 115.18ZM111.16 113.29C109.63 113.29 108.82 111.94 108.82 110.1C108.82 108.27 109.61 106.93 111.16 106.93C112.66 106.93 113.48 108.18 113.48 110.1C113.48 112.01 112.64 113.29 111.16 113.29Z M122.48 115.2C124.67 115.2 126.2 114.16 126.68 112.57L124.58 112.13C124.27 112.97 123.51 113.41 122.51 113.41C121.04 113.41 120.05 112.48 119.99 110.73H126.83V110.01C126.83 106.56 124.73 105.05 122.33 105.05C119.52 105.05 117.71 107.12 117.71 110.15C117.71 113.22 119.52 115.2 122.48 115.2ZM120 109.17C120.1 107.86 120.95 106.84 122.34 106.84C123.71 106.84 124.47 107.77 124.6 109.17Z M128.79 115H131.07V109.22C131.07 107.97 132.01 107.09 133.29 107.09C133.69 107.09 134.17 107.15 134.37 107.2V105.1C134.15 105.07 133.79 105.04 133.53 105.04C132.41 105.04 131.46 105.68 131.11 106.82H131V105.17H128.79Z',
        },
        styles: {},
      },
      strokePath1: {
        tag: 'path',
        attrs: { d: 'M 16.5,90 A 73.5,73.5 0 0 1 163.5,90 L 156.5,90 A 66.5,66.5 0 0 0 23.5,90 Z' },
        styles: {},
      },
      strokePath2: {
        tag: 'path',
        attrs: { d: 'M95.71 129.35H89.64L83.53 133.64V138.82L89.86 134.34H90.05V157H95.71Z' },
        styles: {},
      },
      strokePath3: {
        tag: 'path',
        attrs: {
          d: 'M80.33 157H99.89V152.34H88.2V152.14L92.38 148.02C98.03 142.81 99.52 140.25 99.52 137.15C99.52 132.36 95.62 128.98 89.78 128.98C84.04 128.98 80.07 132.45 80.07 137.83H85.49C85.49 135.14 87.16 133.51 89.74 133.51C92.21 133.51 94.03 135.03 94.03 137.5C94.03 139.73 92.63 141.28 90.13 143.73L80.33 152.92Z',
        },
        styles: {},
      },
      pathFill3: { tag: 'path', attrs: { d: 'M 142,76 L 174,76 L 158,104 Z' }, styles: {} },
      pathFill4: { tag: 'path', attrs: { d: 'M 6,76 L 38,76 L 22,104 Z' }, styles: {} },
    },
  },
  motorStarDelta: {
    info: {
      category: 'motors',
      type: 'motor3ph',
      motorType: 'starDelta',
      tagType: 'motors',
      width: '180',
      height: '180',
      name: 'Three-Phase Motor Star/Delta',
      description: 'Three-Phase Motor Star/Delta',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 180 180',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'U1', direction: '0', type: 'load', dx: '-60.0', dy: '-90.0' },
          { id: '1', tag: 'V1', direction: '0', type: 'load', dx: '0', dy: '-90.0' },
          { id: '2', tag: 'W1', direction: '0', type: 'load', dx: '60.0', dy: '-90.0' },
          { id: '3', tag: 'W2', direction: '2', type: 'load', dx: '-60.0', dy: '90.0' },
          { id: '4', tag: 'U2', direction: '2', type: 'load', dx: '0', dy: '90.0' },
          { id: '5', tag: 'V2', direction: '2', type: 'load', dx: '60.0', dy: '90.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '1' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              { id: 'pathFill2', type: 'main', style: 'fill' },
              {
                id: 'pathFill3',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath1',
                strokeWidth: '10',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath2',
                strokeWidth: '8',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
            ],
          },
          {
            id: '2',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '1' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              { id: 'pathFill2', type: 'main', style: 'fill' },
              {
                id: 'pathFill4',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath1',
                strokeWidth: '10',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath2',
                strokeWidth: '8',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
            ],
          },
          {
            id: '3',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '0' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              {
                id: 'pathFill3',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath1',
                strokeWidth: '10',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath3',
                strokeWidth: '8',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
            ],
          },
          {
            id: '4',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '0' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              {
                id: 'pathFill4',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath1',
                strokeWidth: '10',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath3',
                strokeWidth: '8',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
            ],
          },
          {
            id: '5',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '2' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,53.94 M 90,0 L 90,20 M 150,0 L 150,53.94 M 30,180 L 30,126.06 M 90,180 L 90,160 M 150,180 L 150,126.06 M 20,90 A 70,70 0 1 0 160,90 A 70,70 0 1 0 20,90',
        },
        styles: {},
      },
      fillPath1: {
        tag: 'path',
        attrs: { d: 'M 20,90 A 70,70 0 1 0 160,90 A 70,70 0 1 0 20,90 Z' },
        styles: {},
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M79.2 65H83.2V55.73C83.2 54.26 83.09 51.37 83.05 48.98C83.75 51.62 84.54 54.37 85 55.73L88.31 65H91.7L94.96 55.73C95.42 54.33 96.25 51.47 96.91 48.82C96.87 51.3 96.76 54.26 96.76 55.73V65H100.81V45.36H94.61L91.48 54.37C91.08 55.63 90.47 58.25 90.03 60.37C89.56 58.24 88.96 55.61 88.56 54.37L85.37 45.36H79.2Z M78.37 91.69C82.13 91.69 84.82 89.61 84.82 86.73C84.82 84.63 83.5 83.13 81.04 82.8V82.67C82.91 82.31 84.21 80.97 84.21 79.08C84.21 76.44 81.89 74.34 78.42 74.34C74.99 74.34 72.39 76.36 72.35 79.25H75.68C75.71 77.93 76.93 77.11 78.4 77.11C79.86 77.11 80.85 77.99 80.85 79.29C80.85 80.64 79.71 81.56 78.06 81.56H76.5V84.14H78.06C80.02 84.14 81.21 85.11 81.21 86.51C81.21 87.88 80.05 88.82 78.38 88.82C76.78 88.82 75.56 87.99 75.5 86.72H72.02C72.06 89.66 74.69 91.69 78.37 91.69Z M 88.89,83.85 L 89.41,83.24 L 89.93,82.66 L 90.43,82.13 L 90.91,81.65 L 91.37,81.24 L 91.8,80.92 L 92.18,80.69 L 92.52,80.54 L 92.82,80.45 L 93.08,80.43 L 93.35,80.45 L 93.64,80.54 L 93.98,80.69 L 94.37,80.92 L 94.8,81.24 L 95.25,81.65 L 95.74,82.13 L 96.24,82.66 L 96.75,83.24 L 97.28,83.85 L 97.82,84.48 L 98.37,85.1 L 98.94,85.71 L 99.53,86.29 L 100.14,86.83 L 100.78,87.31 L 101.46,87.72 L 102.19,88.04 L 102.96,88.25 L 103.76,88.33 L 104.57,88.25 L 105.34,88.04 L 106.07,87.72 L 106.75,87.31 L 107.39,86.83 L 108,86.29 L 108.59,85.71 L 109.15,85.1 L 109.71,84.48 L 110.25,83.85 L 107.96,81.88 L 107.43,82.49 L 106.92,83.08 L 106.42,83.61 L 105.93,84.09 L 105.48,84.49 L 105.05,84.82 L 104.66,85.05 L 104.32,85.2 L 104.03,85.28 L 103.76,85.31 L 103.5,85.28 L 103.21,85.2 L 102.87,85.05 L 102.48,84.82 L 102.05,84.49 L 101.59,84.09 L 101.11,83.61 L 100.61,83.08 L 100.09,82.49 L 99.57,81.88 L 99.03,81.26 L 98.47,80.64 L 97.91,80.03 L 97.32,79.45 L 96.71,78.91 L 96.07,78.43 L 95.39,78.02 L 94.66,77.69 L 93.89,77.48 L 93.08,77.41 L 92.28,77.48 L 91.5,77.69 L 90.78,78.02 L 90.1,78.43 L 89.45,78.91 L 88.84,79.45 L 88.26,80.03 L 87.69,80.64 L 87.14,81.26 L 86.6,81.88 Z M52.21 115.2C55.34 115.2 57.17 113.63 57.17 111.33C57.17 109.04 55.26 108.03 53.32 107.56L52.1 107.25C51.03 106.98 49.86 106.54 49.86 105.45C49.86 104.45 50.76 103.72 52.24 103.72C53.65 103.72 54.6 104.37 54.72 105.49H56.99C56.93 103.3 55.07 101.73 52.27 101.73C49.53 101.73 47.49 103.28 47.49 105.59C47.49 107.43 48.78 108.54 50.97 109.1L52.46 109.49C53.87 109.86 54.82 110.29 54.82 111.31C54.82 112.43 53.74 113.2 52.19 113.2C50.72 113.2 49.55 112.53 49.44 111.15H47.13C47.24 113.73 49.16 115.2 52.21 115.2Z M63.76 105.17H61.86V102.84H59.58V105.17H58.18V106.97H59.58V112.42C59.58 114.17 60.62 115.13 62.5 115.13C62.99 115.13 63.53 115.07 64.03 114.92L63.67 113.15C63.45 113.21 63.05 113.27 62.84 113.27C62.14 113.27 61.86 112.94 61.86 112.23V106.97H63.76Z M68.31 115.2C69.84 115.2 70.77 114.49 71.2 113.65H71.29V115H73.48V108.43C73.48 105.82 71.32 105.05 69.47 105.05C67.5 105.05 65.89 105.89 65.31 107.62L67.43 108.05C67.66 107.4 68.34 106.81 69.48 106.81C70.6 106.81 71.2 107.37 71.2 108.33V108.37C71.2 109.05 70.48 109.08 68.77 109.26C66.87 109.46 65.03 110.03 65.03 112.24C65.03 114.17 66.44 115.2 68.31 115.2ZM68.9 113.51C67.94 113.51 67.24 113.07 67.24 112.21C67.24 111.32 68.01 110.94 69.04 110.8C69.63 110.72 70.91 110.56 71.21 110.32V111.48C71.21 112.57 70.31 113.51 68.9 113.51Z M75.91 115H78.19V109.22C78.19 107.97 79.13 107.09 80.41 107.09C80.81 107.09 81.29 107.15 81.49 107.2V105.1C81.27 105.07 80.91 105.04 80.65 105.04C79.53 105.04 78.58 105.68 78.23 106.82H78.12V105.17H75.91Z M88.36 101.29H86.36L82.14 116.97H84.14Z M94.41 115C98.4 115 100.74 112.53 100.74 108.43C100.74 104.37 98.4 101.9 94.5 101.9H89.98V115ZM92.32 112.97V103.93H94.35C97.04 103.93 98.43 105.44 98.43 108.43C98.43 111.46 97.04 112.97 94.29 112.97Z M107.21 115.2C109.4 115.2 110.93 114.16 111.41 112.57L109.31 112.13C109 112.97 108.24 113.41 107.24 113.41C105.77 113.41 104.78 112.48 104.72 110.73H111.56V110.01C111.56 106.56 109.46 105.05 107.06 105.05C104.25 105.05 102.44 107.12 102.44 110.15C102.44 113.22 104.25 115.2 107.21 115.2ZM104.73 109.17C104.83 107.86 105.68 106.84 107.07 106.84C108.44 106.84 109.2 107.77 109.33 109.17Z M115.8 101.9H113.52V115H115.8Z M122.77 105.17H120.87V102.84H118.59V105.17H117.19V106.97H118.59V112.42C118.59 114.17 119.63 115.13 121.51 115.13C122 115.13 122.54 115.07 123.04 114.92L122.68 113.15C122.46 113.21 122.06 113.27 121.85 113.27C121.15 113.27 120.87 112.94 120.87 112.23V106.97H122.77Z M127.32 115.2C128.85 115.2 129.78 114.49 130.21 113.65H130.3V115H132.49V108.43C132.49 105.82 130.33 105.05 128.48 105.05C126.51 105.05 124.9 105.89 124.32 107.62L126.44 108.05C126.67 107.4 127.35 106.81 128.49 106.81C129.61 106.81 130.21 107.37 130.21 108.33V108.37C130.21 109.05 129.48 109.08 127.78 109.26C125.88 109.46 124.04 110.03 124.04 112.24C124.04 114.17 125.45 115.2 127.32 115.2ZM127.91 113.51C126.94 113.51 126.25 113.07 126.25 112.21C126.25 111.32 127.02 110.94 128.05 110.8C128.64 110.72 129.92 110.56 130.22 110.32V111.48C130.22 112.57 129.32 113.51 127.91 113.51Z',
        },
        styles: {},
      },
      strokePath1: {
        tag: 'path',
        attrs: { d: 'M 16.5,90 A 73.5,73.5 0 0 1 163.5,90 L 156.5,90 A 66.5,66.5 0 0 0 23.5,90 Z' },
        styles: {},
      },
      strokePath2: {
        tag: 'path',
        attrs: {
          d: 'M87.26 155H92.9V144.61L102.98 127.35H96.37L91.85 135.96C91.2 137.21 90.66 138.36 90.12 139.82C89.56 138.38 89.03 137.22 88.32 135.96L83.65 127.35H77.02L87.26 144.61Z',
        },
        styles: {},
      },
      strokePath3: {
        tag: 'path',
        attrs: {
          d: 'M 90,123.1 L 105.5,149.95 L 74.5,149.95 Z M 90,132.3 L 82.47,145.35 L 97.53,145.35 Z',
        },
        styles: {},
      },
      pathFill3: { tag: 'path', attrs: { d: 'M 142,76 L 174,76 L 158,104 Z' }, styles: {} },
      pathFill4: { tag: 'path', attrs: { d: 'M 6,76 L 38,76 L 22,104 Z' }, styles: {} },
    },
  },
  motorTwoSpeeds: {
    info: {
      category: 'motors',
      type: 'motor3ph',
      motorType: 'twoSpeeds',
      tagType: 'motors',
      width: '180',
      height: '180',
      name: 'Three-Phase Motor Two speeds (Separated Winding)',
      description: 'Three-Phase Motor Two speeds (Separated Winding)',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 180 180',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'U1', direction: '0', type: 'load', dx: '-60.0', dy: '-90.0' },
          { id: '1', tag: 'V1', direction: '0', type: 'load', dx: '0', dy: '-90.0' },
          { id: '2', tag: 'W1', direction: '0', type: 'load', dx: '60.0', dy: '-90.0' },
          { id: '3', tag: 'U2', direction: '2', type: 'load', dx: '-60.0', dy: '90.0' },
          { id: '4', tag: 'V2', direction: '2', type: 'load', dx: '0', dy: '90.0' },
          { id: '5', tag: 'W2', direction: '2', type: 'load', dx: '60.0', dy: '90.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '1' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              { id: 'pathFill2', type: 'main', style: 'fill' },
              {
                id: 'pathFill3',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath1',
                strokeWidth: '10',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath2',
                strokeWidth: '8',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
            ],
          },
          {
            id: '2',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '1' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              { id: 'pathFill2', type: 'main', style: 'fill' },
              {
                id: 'pathFill4',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath1',
                strokeWidth: '10',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath2',
                strokeWidth: '8',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
            ],
          },
          {
            id: '3',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '0' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              {
                id: 'pathFill3',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath1',
                strokeWidth: '10',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath3',
                strokeWidth: '8',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
            ],
          },
          {
            id: '4',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '0' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              {
                id: 'pathFill4',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath1',
                strokeWidth: '10',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
              {
                id: 'strokePath3',
                strokeWidth: '8',
                type: 'simulation',
                style: 'fill',
                indexColor: '2',
                fixedRotation: 'true',
                isCentered: 'true',
              },
            ],
          },
          {
            id: '5',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '2' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,53.94 M 90,0 L 90,20 M 150,0 L 150,53.94 M 30,180 L 30,126.06 M 90,180 L 90,160 M 150,180 L 150,126.06 M 20,90 A 70,70 0 1 0 160,90 A 70,70 0 1 0 20,90',
        },
        styles: {},
      },
      fillPath1: {
        tag: 'path',
        attrs: { d: 'M 20,90 A 70,70 0 1 0 160,90 A 70,70 0 1 0 20,90 Z' },
        styles: {},
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M79.2 65H83.2V55.73C83.2 54.26 83.09 51.37 83.05 48.98C83.75 51.62 84.54 54.37 85 55.73L88.31 65H91.7L94.96 55.73C95.42 54.33 96.25 51.47 96.91 48.82C96.87 51.3 96.76 54.26 96.76 55.73V65H100.81V45.36H94.61L91.48 54.37C91.08 55.63 90.47 58.25 90.03 60.37C89.56 58.24 88.96 55.61 88.56 54.37L85.37 45.36H79.2Z M78.37 91.69C82.13 91.69 84.82 89.61 84.82 86.73C84.82 84.63 83.5 83.13 81.04 82.8V82.67C82.91 82.31 84.21 80.97 84.21 79.08C84.21 76.44 81.89 74.34 78.42 74.34C74.99 74.34 72.39 76.36 72.35 79.25H75.68C75.71 77.93 76.93 77.11 78.4 77.11C79.86 77.11 80.85 77.99 80.85 79.29C80.85 80.64 79.71 81.56 78.06 81.56H76.5V84.14H78.06C80.02 84.14 81.21 85.11 81.21 86.51C81.21 87.88 80.05 88.82 78.38 88.82C76.78 88.82 75.56 87.99 75.5 86.72H72.02C72.06 89.66 74.69 91.69 78.37 91.69Z M 88.89,83.85 L 89.41,83.24 L 89.93,82.66 L 90.43,82.13 L 90.91,81.65 L 91.37,81.24 L 91.8,80.92 L 92.18,80.69 L 92.52,80.54 L 92.82,80.45 L 93.08,80.43 L 93.35,80.45 L 93.64,80.54 L 93.98,80.69 L 94.37,80.92 L 94.8,81.24 L 95.25,81.65 L 95.74,82.13 L 96.24,82.66 L 96.75,83.24 L 97.28,83.85 L 97.82,84.48 L 98.37,85.1 L 98.94,85.71 L 99.53,86.29 L 100.14,86.83 L 100.78,87.31 L 101.46,87.72 L 102.19,88.04 L 102.96,88.25 L 103.76,88.33 L 104.57,88.25 L 105.34,88.04 L 106.07,87.72 L 106.75,87.31 L 107.39,86.83 L 108,86.29 L 108.59,85.71 L 109.15,85.1 L 109.71,84.48 L 110.25,83.85 L 107.96,81.88 L 107.43,82.49 L 106.92,83.08 L 106.42,83.61 L 105.93,84.09 L 105.48,84.49 L 105.05,84.82 L 104.66,85.05 L 104.32,85.2 L 104.03,85.28 L 103.76,85.31 L 103.5,85.28 L 103.21,85.2 L 102.87,85.05 L 102.48,84.82 L 102.05,84.49 L 101.59,84.09 L 101.11,83.61 L 100.61,83.08 L 100.09,82.49 L 99.57,81.88 L 99.03,81.26 L 98.47,80.64 L 97.91,80.03 L 97.32,79.45 L 96.71,78.91 L 96.07,78.43 L 95.39,78.02 L 94.66,77.69 L 93.89,77.48 L 93.08,77.41 L 92.28,77.48 L 91.5,77.69 L 90.78,78.02 L 90.1,78.43 L 89.45,78.91 L 88.84,79.45 L 88.26,80.03 L 87.69,80.64 L 87.14,81.26 L 86.6,81.88 Z M36.81 103.88H40.86V115H43.2V103.88H47.24V101.9H36.81Z M51.28 115H53.59L54.74 110.99C55.01 110.07 55.26 108.9 55.52 107.8C55.77 108.9 56.02 110.06 56.29 110.99L57.44 115H59.75L62.69 105.17H60.26L59.3 109.02C59.03 110.12 58.73 111.37 58.46 112.84C58.17 111.36 57.85 110.11 57.59 109.02L56.62 105.17H54.44L53.45 109.02C53.17 110.13 52.86 111.38 52.57 112.84C52.29 111.34 51.98 110.1 51.73 109.02L50.76 105.17H48.35Z M68.55 115.2C71.42 115.2 73.25 113.16 73.25 110.14C73.25 107.08 71.42 105.05 68.55 105.05C65.69 105.05 63.86 107.08 63.86 110.14C63.86 113.16 65.69 115.2 68.55 115.2ZM68.55 113.35C66.96 113.35 66.19 111.92 66.19 110.13C66.19 108.32 66.96 106.91 68.55 106.91C70.15 106.91 70.93 108.32 70.93 110.13C70.93 111.92 70.15 113.35 68.55 113.35Z M84.48 115.2C87.61 115.2 89.44 113.63 89.44 111.33C89.44 109.04 87.53 108.03 85.59 107.56L84.37 107.25C83.31 106.98 82.14 106.54 82.14 105.45C82.14 104.45 83.03 103.72 84.51 103.72C85.93 103.72 86.88 104.37 86.99 105.49H89.27C89.2 103.3 87.34 101.73 84.55 101.73C81.8 101.73 79.77 103.28 79.77 105.59C79.77 107.43 81.06 108.54 83.25 109.1L84.73 109.49C86.15 109.86 87.1 110.29 87.1 111.31C87.1 112.43 86.01 113.2 84.47 113.2C82.99 113.2 81.82 112.53 81.72 111.15H79.4C79.51 113.73 81.44 115.2 84.48 115.2Z M91.49 118.67H93.77V113.44H93.87C94.22 114.16 94.99 115.18 96.68 115.18C99 115.18 100.74 113.33 100.74 110.1C100.74 106.83 98.95 105.05 96.68 105.05C94.94 105.05 94.21 106.11 93.87 106.8H93.72V105.17H91.49ZM96.06 113.29C94.57 113.29 93.73 112.01 93.73 110.1C93.73 108.18 94.55 106.93 96.06 106.93C97.61 106.93 98.39 108.27 98.39 110.1C98.39 111.94 97.59 113.29 96.06 113.29Z M107.06 115.2C109.25 115.2 110.78 114.16 111.26 112.57L109.16 112.13C108.85 112.97 108.09 113.41 107.09 113.41C105.62 113.41 104.63 112.48 104.57 110.73H111.41V110.01C111.41 106.56 109.31 105.05 106.91 105.05C104.1 105.05 102.29 107.12 102.29 110.15C102.29 113.22 104.1 115.2 107.06 115.2ZM104.58 109.17C104.68 107.86 105.53 106.84 106.92 106.84C108.29 106.84 109.05 107.77 109.18 109.17Z M117.71 115.2C119.9 115.2 121.43 114.16 121.9 112.57L119.8 112.13C119.49 112.97 118.74 113.41 117.73 113.41C116.27 113.41 115.27 112.48 115.21 110.73H122.05V110.01C122.05 106.56 119.96 105.05 117.56 105.05C114.75 105.05 112.94 107.12 112.94 110.15C112.94 113.22 114.75 115.2 117.71 115.2ZM115.22 109.17C115.33 107.86 116.17 106.84 117.57 106.84C118.93 106.84 119.69 107.77 119.83 109.17Z M127.63 115.18C129.33 115.18 130.08 114.16 130.44 113.44H130.58V115H132.82V101.9H130.54V106.8H130.44C130.09 106.11 129.37 105.05 127.62 105.05C125.35 105.05 123.58 106.83 123.58 110.1C123.58 113.33 125.3 115.18 127.63 115.18ZM128.25 113.29C126.73 113.29 125.92 111.94 125.92 110.1C125.92 108.27 126.71 106.93 128.25 106.93C129.76 106.93 130.58 108.18 130.58 110.1C130.58 112.01 129.74 113.29 128.25 113.29Z M138.96 115.2C141.44 115.2 143.18 113.92 143.18 112.06C143.18 110.68 142.29 109.8 140.43 109.4L138.76 109.05C137.76 108.83 137.36 108.47 137.36 107.9C137.36 107.23 138.1 106.76 139.06 106.76C140.12 106.76 140.68 107.3 140.91 107.99L142.95 107.58C142.55 106.06 141.26 105.05 139.04 105.05C136.68 105.05 135.07 106.22 135.07 108.04C135.07 109.48 135.98 110.39 137.83 110.79L139.51 111.15C140.41 111.34 140.84 111.7 140.84 112.28C140.84 112.94 140.13 113.45 139 113.45C137.89 113.45 137.2 112.99 136.94 112.01L134.8 112.42C135.15 114.2 136.7 115.2 138.96 115.2Z',
        },
        styles: {},
      },
      strokePath1: {
        tag: 'path',
        attrs: { d: 'M 16.5,90 A 73.5,73.5 0 0 1 163.5,90 L 156.5,90 A 66.5,66.5 0 0 0 23.5,90 Z' },
        styles: {},
      },
      strokePath2: {
        tag: 'path',
        attrs: { d: 'M95.71 129.35H89.64L83.53 133.64V138.82L89.86 134.34H90.05V157H95.71Z' },
        styles: {},
      },
      strokePath3: {
        tag: 'path',
        attrs: {
          d: 'M80.33 157H99.89V152.34H88.2V152.14L92.38 148.02C98.03 142.81 99.52 140.25 99.52 137.15C99.52 132.36 95.62 128.98 89.78 128.98C84.04 128.98 80.07 132.45 80.07 137.83H85.49C85.49 135.14 87.16 133.51 89.74 133.51C92.21 133.51 94.03 135.03 94.03 137.5C94.03 139.73 92.63 141.28 90.13 143.73L80.33 152.92Z',
        },
        styles: {},
      },
      pathFill3: { tag: 'path', attrs: { d: 'M 142,76 L 174,76 L 158,104 Z' }, styles: {} },
      pathFill4: { tag: 'path', attrs: { d: 'M 6,76 L 38,76 L 22,104 Z' }, styles: {} },
    },
  },
  overload1p: {
    info: {
      indexAuxFrame: '4',
      category: 'protections',
      type: 'switch',
      tagType: 'fuses',
      duplicateTag: 'false',
      width: '60',
      height: '120',
      name: 'Overload Relay 1P',
      description: 'Overload Relay 1P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', enableFrames: '1,0' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          {
            id: '1',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', indexColor: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 30,0 L 30,52 L 42,52 L 42,68 L 30,68 L 30,120' },
        styles: {},
        fine: 'M 10,44 L 50,44 L 50,76 L 10,76 Z',
      },
      mainFill1: { tag: 'path', attrs: { d: 'M 10,44 L 50,44 L 50,76 L 10,76 Z' }, styles: {} },
    },
  },
  overload2p: {
    info: {
      indexAuxFrame: '4',
      category: 'protections',
      type: 'switch',
      tagType: 'fuses',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Overload Relay 2P',
      description: 'Overload Relay 2P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '3', enableFrames: '1,0' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          {
            id: '1',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', indexColor: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,52 L 42,52 L 42,68 L 30,68 L 30,120 M 90,0 L 90,52 L 102,52 L 102,68 L 90,68 L 90,120',
        },
        styles: {},
        fine: 'M 8,44 L 112,44 L 112,76 L 8,76 Z',
      },
      mainFill1: { tag: 'path', attrs: { d: 'M 8,44 L 112,44 L 112,76 L 8,76 Z' }, styles: {} },
    },
  },
  overload3p: {
    info: {
      indexAuxFrame: '4',
      category: 'protections',
      type: 'switch',
      tagType: 'fuses',
      duplicateTag: 'false',
      width: '180',
      height: '120',
      name: 'Overload Relay 3P',
      description: 'Overload Relay 3P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 180 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-60.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-60.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '60.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '60.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '3', enableFrames: '1,0' },
      { id: '2', nodeId1: '4', nodeId2: '5', enableFrames: '1,0' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          {
            id: '1',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', indexColor: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,52 L 42,52 L 42,68 L 30,68 L 30,120 M 90,0 L 90,52 L 102,52 L 102,68 L 90,68 L 90,120 M 150,0 L 150,52 L 162,52 L 162,68 L 150,68 L 150,120',
        },
        styles: {},
        fine: 'M 8,44 L 172,44 L 172,76 L 8,76 Z',
      },
      mainFill1: { tag: 'path', attrs: { d: 'M 8,44 L 172,44 L 172,76 L 8,76 Z' }, styles: {} },
    },
  },
  phaseFailure: {
    info: {
      category: 'protections',
      type: 'coil',
      timerType: 'phase',
      tagType: 'devices',
      width: '180',
      height: '120',
      name: 'Phase Failure Relay',
      description: 'Phase Failure Relay',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 180 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'L1', direction: '0', type: 'load', dx: '-60.0', dy: '-60.0' },
          { id: '1', tag: 'L2', direction: '0', type: 'load', dx: '0', dy: '-60.0' },
          { id: '2', tag: 'L3', direction: '0', type: 'load', dx: '60.0', dy: '-60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          {
            id: '1',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '0' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '2',
            paths: [
              { id: 'fillPath1', type: 'simulation', style: 'fill', indexColor: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,38 M 90,0 L 90,38 M 150,0 L 150,38 M 8,38 L 172,38 L 172,94 L 8,94 Z M 60,76 L 60,60 M 60,66 A 6,6 0 0 1 72,66 L 72,76 M 72,66 A 6,6 0 0 1 84,66 L 84,76 M 103,57 L 91,66 L 103,75 M 110,58 A 5.6,5 0 1 1 115,66 M 115,66 A 6,5.4 0 1 1 109.5,74',
        },
        styles: {},
      },
      fillPath1: { tag: 'path', attrs: { d: 'M 8,38 L 172,38 L 172,94 L 8,94 Z' }, styles: {} },
    },
  },
  powerSupply: {
    info: {
      category: 'sources',
      type: 'powerSupply',
      tagType: 'powerSupply',
      width: '210',
      height: '180',
      name: 'Power Supply',
      description: 'Power Supply',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 210 180',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'LV', direction: '0', type: 'load', dx: '-90.0', dy: '-90.0' },
          { id: '1', tag: '+', direction: '2', type: 'none', dx: '-90.0', dy: '90.0' },
          { id: '2', tag: 'C', direction: '0', type: 'load', dx: '-30.0', dy: '-90.0' },
          { id: '3', tag: '+', direction: '2', type: 'none', dx: '-30.0', dy: '90.0' },
          { id: '4', tag: 'HV', direction: '0', type: 'load', dx: '30.0', dy: '-90.0' },
          { id: '5', tag: '-', direction: '2', type: 'none', dx: '30.0', dy: '90.0' },
          { id: '6', tag: 'PE', direction: '0', type: 'none', dx: '90.0', dy: '-90.0' },
          { id: '7', tag: '-', direction: '2', type: 'none', dx: '90.0', dy: '90.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [{ id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] }],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 15,0 L 15,42 M 75,0 L 75,42 M 135,0 L 135,42 M 195,0 L 195,42 M 15,138 L 15,180 M 75,138 L 75,180 M 135,138 L 135,180 M 195,138 L 195,180 M 15,42 L 195,42 L 195,138 L 15,138 Z M 40,70 L 40.9,68.75 L 41.8,67.53 L 42.7,66.37 L 43.6,65.3 L 44.5,64.34 L 45.4,63.53 L 46.3,62.87 L 47.2,62.39 L 48.1,62.1 L 49,62 L 49.9,62.1 L 50.8,62.39 L 51.7,62.87 L 52.6,63.53 L 53.5,64.34 L 54.4,65.3 L 55.3,66.37 L 56.2,67.53 L 57.1,68.75 L 58,70 L 58.9,71.25 L 59.8,72.47 L 60.7,73.63 L 61.6,74.7 L 62.5,75.66 L 63.4,76.47 L 64.3,77.13 L 65.2,77.61 L 66.1,77.9 L 67,78 L 67.9,77.9 L 68.8,77.61 L 69.7,77.13 L 70.6,76.47 L 71.5,75.66 L 72.4,74.7 L 73.3,73.63 L 74.2,72.47 L 75.1,71.25 L 76,70 L 76,70 L 75.1,71.25 L 74.2,72.47 L 73.3,73.63 L 72.4,74.7 L 71.5,75.66 L 70.6,76.47 L 69.7,77.13 L 68.8,77.61 L 67.9,77.9 L 67,78 L 66.1,77.9 L 65.2,77.61 L 64.3,77.13 L 63.4,76.47 L 62.5,75.66 L 61.6,74.7 L 60.7,73.63 L 59.8,72.47 L 58.9,71.25 L 58,70 L 57.1,68.75 L 56.2,67.53 L 55.3,66.37 L 54.4,65.3 L 53.5,64.34 L 52.6,63.53 L 51.7,62.87 L 50.8,62.39 L 49.9,62.1 L 49,62 L 48.1,62.1 L 47.2,62.39 L 46.3,62.87 L 45.4,63.53 L 44.5,64.34 L 43.6,65.3 L 42.7,66.37 L 41.8,67.53 L 40.9,68.75 L 40,70 M 144,106 L 176,106 M 144,115 L 151.5,115 M 156.2,115 L 163.7,115 M 168.5,115 L 176,115',
        },
        styles: {},
        fine: 'M 15,138 L 195,42',
      },
    },
  },
  powerSupply2: {
    info: {
      category: 'sources',
      type: 'powerSupply2',
      tagType: 'powerSupply',
      width: '120',
      height: '120',
      name: 'Power Supply',
      description: 'Power Supply',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'L', direction: '0', type: 'load', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '+', direction: '2', type: 'none', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: 'N', direction: '0', type: 'load', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '-', direction: '2', type: 'none', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [{ id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] }],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,34 M 90,0 L 90,34 M 30,86 L 30,120 M 90,86 L 90,120 M 26,34 L 94,34 L 94,86 L 26,86 Z M 33,48 L 33.55,47.14 L 34.1,46.3 L 34.65,45.5 L 35.2,44.77 L 35.75,44.11 L 36.3,43.55 L 36.85,43.1 L 37.4,42.77 L 37.95,42.57 L 38.5,42.5 L 39.05,42.57 L 39.6,42.77 L 40.15,43.1 L 40.7,43.55 L 41.25,44.11 L 41.8,44.77 L 42.35,45.5 L 42.9,46.3 L 43.45,47.14 L 44,48 L 44.55,48.86 L 45.1,49.7 L 45.65,50.5 L 46.2,51.23 L 46.75,51.89 L 47.3,52.45 L 47.85,52.9 L 48.4,53.23 L 48.95,53.43 L 49.5,53.5 L 50.05,53.43 L 50.6,53.23 L 51.15,52.9 L 51.7,52.45 L 52.25,51.89 L 52.8,51.23 L 53.35,50.5 L 53.9,49.7 L 54.45,48.86 L 55,48 L 55,48 L 54.45,48.86 L 53.9,49.7 L 53.35,50.5 L 52.8,51.23 L 52.25,51.89 L 51.7,52.45 L 51.15,52.9 L 50.6,53.23 L 50.05,53.43 L 49.5,53.5 L 48.95,53.43 L 48.4,53.23 L 47.85,52.9 L 47.3,52.45 L 46.75,51.89 L 46.2,51.23 L 45.65,50.5 L 45.1,49.7 L 44.55,48.86 L 44,48 L 43.45,47.14 L 42.9,46.3 L 42.35,45.5 L 41.8,44.77 L 41.25,44.11 L 40.7,43.55 L 40.15,43.1 L 39.6,42.77 L 39.05,42.57 L 38.5,42.5 L 37.95,42.57 L 37.4,42.77 L 36.85,43.1 L 36.3,43.55 L 35.75,44.11 L 35.2,44.77 L 34.65,45.5 L 34.1,46.3 L 33.55,47.14 L 33,48 M 66,69 L 86,69 M 66,75.5 L 70.4,75.5 M 73.8,75.5 L 78.2,75.5 M 81.6,75.5 L 86,75.5',
        },
        styles: {},
        fine: 'M 26,86 L 94,34',
      },
    },
  },
  rcboBreaker2p: {
    info: {
      category: 'protections',
      type: 'switch',
      tagType: 'breakers',
      width: '180',
      height: '240',
      name: 'RCBO Circuit Breaker 2P',
      description: 'RCBO Circuit Breaker 2P',
    },
    viewBox: '0 0 180 240',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-30.0', dy: '-120.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-30.0', dy: '120.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '30.0', dy: '-120.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '30.0', dy: '120.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 45,38 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 105,38 M 115,32 L 125,42 M 125,32 L 115,42 M 60,83 L 60,240 M 120,83 L 120,240 M 28,156 A 62,29 0 1 0 152,156 A 62,29 0 1 0 28,156',
        },
        styles: {},
        fine: 'M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60 M 21.13,60 L 15.63,60 M 12.13,60 L 9,60 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M 27,156 L 21.5,156 M 18,156 L 12.5,156 M 9,156 L 3.5,156 M 0,156 L -5.5,156',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 58.4,35 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 118.4,35 M 115,32 L 125,42 M 125,32 L 115,42 M 60,83 L 60,240 M 120,83 L 120,240 M 28,156 A 62,29 0 1 0 152,156 A 62,29 0 1 0 28,156',
        },
        styles: {},
        fine: 'M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60 M 28.03,60 L 22.53,60 M 19.03,60 L 13.53,60 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M 27,156 L 21.5,156 M 18,156 L 12.5,156 M 9,156 L 3.5,156 M 0,156 L -5.5,156',
      },
    },
  },
  rcboBreaker4p: {
    info: {
      category: 'protections',
      type: 'switch',
      tagType: 'breakers',
      width: '300',
      height: '240',
      name: 'RCBO Circuit Breaker 4P',
      description: 'RCBO Circuit Breaker 4P',
    },
    viewBox: '0 0 300 240',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-90.0', dy: '-120.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-90.0', dy: '120.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '-30.0', dy: '-120.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '-30.0', dy: '120.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '30.0', dy: '-120.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '30.0', dy: '120.0' },
          { id: '6', tag: '7', direction: '0', type: 'contact', dx: '90.0', dy: '-120.0' },
          { id: '7', tag: '8', direction: '2', type: 'contact', dx: '90.0', dy: '120.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '0,1' },
      { id: '3', nodeId1: '6', nodeId2: '7', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 45,38 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 105,38 M 115,32 L 125,42 M 125,32 L 115,42 M 180,0 L 180,37 M 180,83 L 165,38 M 175,32 L 185,42 M 185,32 L 175,42 M 240,0 L 240,37 M 240,83 L 225,38 M 235,32 L 245,42 M 245,32 L 235,42 M 60,83 L 60,240 M 120,83 L 120,240 M 180,83 L 180,240 M 240,83 L 240,240 M 28,156 A 122,29 0 1 0 272,156 A 122,29 0 1 0 28,156',
        },
        styles: {},
        fine: 'M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 231.13,60 L 225.63,60 M 222.13,60 L 216.63,60 M 213.13,60 L 207.63,60 M 204.13,60 L 198.63,60 M 195.13,60 L 189.63,60 M 186.13,60 L 180.63,60 M 177.13,60 L 171.63,60 M 168.13,60 L 162.63,60 M 159.13,60 L 153.63,60 M 150.13,60 L 144.63,60 M 141.13,60 L 135.63,60 M 132.13,60 L 126.63,60 M 123.13,60 L 117.63,60 M 114.13,60 L 108.63,60 M 105.13,60 L 99.63,60 M 96.13,60 L 90.63,60 M 87.13,60 L 81.63,60 M 78.13,60 L 72.63,60 M 69.13,60 L 63.63,60 M 60.13,60 L 54.63,60 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 24.13,60 L 18.63,60 M 15.13,60 L 9.63,60 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M 27,156 L 21.5,156 M 18,156 L 12.5,156 M 9,156 L 3.5,156 M 0,156 L -5.5,156',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 58.4,35 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 118.4,35 M 115,32 L 125,42 M 125,32 L 115,42 M 180,0 L 180,37 M 180,83 L 178.4,35 M 175,32 L 185,42 M 185,32 L 175,42 M 240,0 L 240,37 M 240,83 L 238.4,35 M 235,32 L 245,42 M 245,32 L 235,42 M 60,83 L 60,240 M 120,83 L 120,240 M 180,83 L 180,240 M 240,83 L 240,240 M 28,156 A 122,29 0 1 0 272,156 A 122,29 0 1 0 28,156',
        },
        styles: {},
        fine: 'M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 238.03,60 L 232.53,60 M 229.03,60 L 223.53,60 M 220.03,60 L 214.53,60 M 211.03,60 L 205.53,60 M 202.03,60 L 196.53,60 M 193.03,60 L 187.53,60 M 184.03,60 L 178.53,60 M 175.03,60 L 169.53,60 M 166.03,60 L 160.53,60 M 157.03,60 L 151.53,60 M 148.03,60 L 142.53,60 M 139.03,60 L 133.53,60 M 130.03,60 L 124.53,60 M 121.03,60 L 115.53,60 M 112.03,60 L 106.53,60 M 103.03,60 L 97.53,60 M 94.03,60 L 88.53,60 M 85.03,60 L 79.53,60 M 76.03,60 L 70.53,60 M 67.03,60 L 61.53,60 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 31.03,60 L 25.53,60 M 22.03,60 L 16.53,60 M 13.03,60 L 9,60 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M 27,156 L 21.5,156 M 18,156 L 12.5,156 M 9,156 L 3.5,156 M 0,156 L -5.5,156',
      },
    },
  },
  rccbBreaker2p: {
    info: {
      category: 'protections',
      duplicateTag: 'false',
      type: 'switch',
      width: '120',
      height: '120',
      tagType: 'breakers',
      name: 'RCCB Circuit Breaker 2P',
      description: 'RCCB Circuit Breaker 2P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 25.5,41.5 A 4.5,4.5 0 1 0 34.5,41.5 A 4.5,4.5 0 1 0 25.5,41.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37 M 85.5,41.5 A 4.5,4.5 0 1 0 94.5,41.5 A 4.5,4.5 0 1 0 85.5,41.5 M 15,91 A 45,5.5 0 1 0 105,91 A 45,5.5 0 1 0 15,91',
        },
        styles: {},
        fine: 'M 15,91 L 9.5,91 M 6,60 L 6,65.5 M 6,69 L 6,74.5 M 6,78 L 6,83.5 M 6,87 L 6,91 M 21.13,60 L 15.63,60 M 12.13,60 L 6.63,60 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.13,60 L 30.63,60 M 27.13,60 L 23.53,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 25.5,41.5 A 4.5,4.5 0 1 0 34.5,41.5 A 4.5,4.5 0 1 0 25.5,41.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37 M 85.5,41.5 A 4.5,4.5 0 1 0 94.5,41.5 A 4.5,4.5 0 1 0 85.5,41.5 M 15,91 A 45,5.5 0 1 0 105,91 A 45,5.5 0 1 0 15,91',
        },
        styles: {},
        fine: 'M 15,91 L 9.5,91 M 6,60 L 6,65.5 M 6,69 L 6,74.5 M 6,78 L 6,83.5 M 6,87 L 6,91 M 28.03,60 L 22.53,60 M 19.03,60 L 13.53,60 M 10.03,60 L 6,60 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.03,60 L 37.53,60 M 34.03,60 L 30.43,60',
      },
    },
  },
  rccbBreaker4p: {
    info: {
      category: 'protections',
      duplicateTag: 'false',
      type: 'switch',
      width: '240',
      height: '120',
      tagType: 'breakers',
      name: 'RCCB Circuit Breaker 4P',
      description: 'RCCB Circuit Breaker 4P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 240 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-90.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-90.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
          { id: '6', tag: '7', direction: '0', type: 'contact', dx: '90.0', dy: '-60.0' },
          { id: '7', tag: '8', direction: '2', type: 'contact', dx: '90.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '0,1' },
      { id: '3', nodeId1: '6', nodeId2: '7', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 25.5,41.5 A 4.5,4.5 0 1 0 34.5,41.5 A 4.5,4.5 0 1 0 25.5,41.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37 M 85.5,41.5 A 4.5,4.5 0 1 0 94.5,41.5 A 4.5,4.5 0 1 0 85.5,41.5 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 144,37 L 156,37 M 145.5,41.5 A 4.5,4.5 0 1 0 154.5,41.5 A 4.5,4.5 0 1 0 145.5,41.5 M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 195,38 M 204,37 L 216,37 M 205.5,41.5 A 4.5,4.5 0 1 0 214.5,41.5 A 4.5,4.5 0 1 0 205.5,41.5 M 15,91 A 105,5.5 0 1 0 225,91 A 105,5.5 0 1 0 15,91',
        },
        styles: {},
        fine: 'M 15,91 L 9.5,91 M 6,60 L 6,65.5 M 6,69 L 6,74.5 M 6,78 L 6,83.5 M 6,87 L 6,91 M 21.13,60 L 15.63,60 M 12.13,60 L 6.63,60 M 201.13,60 L 195.63,60 M 192.13,60 L 186.63,60 M 183.13,60 L 177.63,60 M 174.13,60 L 168.63,60 M 165.13,60 L 159.63,60 M 156.13,60 L 150.63,60 M 147.13,60 L 141.63,60 M 138.13,60 L 132.63,60 M 129.13,60 L 123.63,60 M 120.13,60 L 114.63,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 25.5,41.5 A 4.5,4.5 0 1 0 34.5,41.5 A 4.5,4.5 0 1 0 25.5,41.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37 M 85.5,41.5 A 4.5,4.5 0 1 0 94.5,41.5 A 4.5,4.5 0 1 0 85.5,41.5 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 144,37 L 156,37 M 145.5,41.5 A 4.5,4.5 0 1 0 154.5,41.5 A 4.5,4.5 0 1 0 145.5,41.5 M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 208.4,35 M 204,37 L 216,37 M 205.5,41.5 A 4.5,4.5 0 1 0 214.5,41.5 A 4.5,4.5 0 1 0 205.5,41.5 M 15,91 A 105,5.5 0 1 0 225,91 A 105,5.5 0 1 0 15,91',
        },
        styles: {},
        fine: 'M 15,91 L 9.5,91 M 6,60 L 6,65.5 M 6,69 L 6,74.5 M 6,78 L 6,83.5 M 6,87 L 6,91 M 28.03,60 L 22.53,60 M 19.03,60 L 13.53,60 M 10.03,60 L 6,60 M 208.03,60 L 202.53,60 M 199.03,60 L 193.53,60 M 190.03,60 L 184.53,60 M 181.03,60 L 175.53,60 M 172.03,60 L 166.53,60 M 163.03,60 L 157.53,60 M 154.03,60 L 148.53,60 M 145.03,60 L 139.53,60 M 136.03,60 L 130.53,60 M 127.03,60 L 121.53,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60',
      },
    },
  },
  ring: {
    info: {
      category: 'loads',
      type: 'load',
      tagType: 'loads',
      width: '60',
      height: '120',
      name: 'Bell Ring',
      description: 'Bell Ring',
      marginH: '0',
      marginV: '28',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'X1', direction: '0', type: 'load', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: 'X2', direction: '2', type: 'load', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          {
            id: '1',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '1' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '2',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '1' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '3',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '1' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '4',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '5',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '6',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,48 L 42,48 M 30,120 L 30,72 L 42,72 M 42,38.5 A 21.5,21.5 0 0 1 42,81.5 Z',
        },
        styles: {},
      },
      mainFill1: { tag: 'path', attrs: { d: 'M 42,38.5 A 21.5,21.5 0 0 1 42,81.5 Z' }, styles: {} },
    },
  },
  rollerCON: {
    info: {
      category: 'switches',
      isMultiFrames: 'true',
      type: 'switch',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Switch CON',
      description: 'Switch CON',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '1',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '2',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '3',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '4',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '5',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' },
      { id: '0', nodeId1: '0', nodeId2: '2', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '1',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_2', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_2', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '2',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath1_3', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'mainPath2_3', type: 'main', style: 'stroke' },
              {
                id: 'textPath2',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
        ],
      },
      {
        id: '3',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_4', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_4', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '4',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_5', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_5', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '5',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_6', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_6', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 49.3,60 L 43.8,60 M 40.3,60 L 34.8,60 M 31.3,60 L 25.8,60 M 22.3,60 L 16.8,60 M 4.5,60 A 10,10 0 1 0 24.5,60 A 10,10 0 1 0 4.5,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 68.3,60 L 62.8,60 M 59.3,60 L 53.8,60 M 50.3,60 L 44.8,60 M 41.3,60 L 35.8,60 M 23.5,60 A 10,10 0 1 0 43.5,60 A 10,10 0 1 0 23.5,60',
      },
      mainPath1_2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 49.5,70 L 37.5,54 L 49,48 Z',
      },
      mainPath2_2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 68.5,70 L 56.5,54 L 68,48 Z',
      },
      mainPath1_3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 49.3,60 L 43.8,60 M 40.3,60 L 34.8,60 M 31.3,60 L 25.8,60 M 4.5,50 L 24.5,50 L 24.5,70 L 4.5,70 Z',
      },
      mainPath2_3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 68.3,60 L 62.8,60 M 59.3,60 L 53.8,60 M 50.3,60 L 44.8,60 M 23.5,50 L 43.5,50 L 43.5,70 L 23.5,70 Z',
      },
      mainPath1_4: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 49.3,60 L 43.8,60 M 40.3,60 L 34.8,60 M 31.3,60 L 25.8,60 M -1.5,60 A 17,17 0 0 1 24.5,60 M -1.5,60 A 17,17 0 0 0 24.5,60 M 11.5,54.5 L 11.5,48',
      },
      mainPath2_4: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 68.3,60 L 62.8,60 M 59.3,60 L 53.8,60 M 50.3,60 L 44.8,60 M 17.5,60 A 17,17 0 0 1 43.5,60 M 17.5,60 A 17,17 0 0 0 43.5,60 M 30.5,54.5 L 30.5,48',
      },
      mainPath1_5: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 49.3,60 L 43.8,60 M 40.3,60 L 34.8,60 M 31.3,60 L 25.8,60 M 4.5,50 L 24.5,50 L 24.5,70 L 4.5,70 Z',
      },
      mainPath2_5: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 68.3,60 L 62.8,60 M 59.3,60 L 53.8,60 M 50.3,60 L 44.8,60 M 23.5,50 L 43.5,50 L 43.5,70 L 23.5,70 Z',
      },
      mainPath1_6: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 49.3,60 L 43.8,60 M 40.3,60 L 34.8,60 M 31.3,60 L 25.8,60 M 11,60 A 5.5,10 0 1 0 22,60 A 5.5,10 0 1 0 11,60 M 11,60 L 22,60',
      },
      mainPath2_6: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 68.3,60 L 62.8,60 M 59.3,60 L 53.8,60 M 50.3,60 L 44.8,60 M 30,60 A 5.5,10 0 1 0 41,60 A 5.5,10 0 1 0 30,60 M 30,60 L 41,60',
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M 9.5,67.48 V 52.5 H 14.64 A 4.49,4.49 0 0 1 14.64,61.49 H 12.28 V 67.48 Z M 12.28,55.28 V 58.71 H 14.64 A 1.71,1.71 0 0 0 14.64,55.28 Z',
        },
        styles: {},
      },
      textPath2: {
        tag: 'path',
        attrs: {
          d: 'M 28.5,67.48 V 52.5 H 33.64 A 4.49,4.49 0 0 1 33.64,61.49 H 31.28 V 67.48 Z M 31.28,55.28 V 58.71 H 33.64 A 1.71,1.71 0 0 0 33.64,55.28 Z',
        },
        styles: {},
      },
    },
  },
  rollerNC: {
    info: {
      category: 'switches',
      isMultiFrames: 'true',
      type: 'switch',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Switch NC',
      description: 'Switch NC',
      marginV: '0',
      marginH: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '1',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '2',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '3',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '4',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '5',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '1,0' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '1',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_2', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_2', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '2',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath1_3', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'mainPath2_3', type: 'main', style: 'stroke' },
              {
                id: 'textPath2',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
        ],
      },
      {
        id: '3',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_4', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_4', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '4',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_5', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_5', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '5',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_6', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_6', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5' },
        styles: {},
        fine: 'M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60 M 39.55,60 L 34.05,60 M 21.75,60 A 10,10 0 1 0 41.75,60 A 10,10 0 1 0 21.75,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5' },
        styles: {},
        fine: 'M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60 M 46.08,60 L 40.58,60 M 28.28,60 A 10,10 0 1 0 48.28,60 A 10,10 0 1 0 28.28,60',
      },
      mainPath1_2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5' },
        styles: {},
        fine: 'M 66.75,70 L 54.75,54 L 66.25,48 Z',
      },
      mainPath2_2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5' },
        styles: {},
        fine: 'M 73.28,70 L 61.28,54 L 72.78,48 Z',
      },
      mainPath1_3: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5' },
        styles: {},
        fine: 'M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60 M 21.75,50 L 41.75,50 L 41.75,70 L 21.75,70 Z',
      },
      mainPath2_3: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5' },
        styles: {},
        fine: 'M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60 M 28.28,50 L 48.28,50 L 48.28,70 L 28.28,70 Z',
      },
      mainPath1_4: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5' },
        styles: {},
        fine: 'M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60 M 15.75,60 A 17,17 0 0 1 41.75,60 M 15.75,60 A 17,17 0 0 0 41.75,60 M 28.75,54.5 L 28.75,48',
      },
      mainPath2_4: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5' },
        styles: {},
        fine: 'M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60 M 22.28,60 A 17,17 0 0 1 48.28,60 M 22.28,60 A 17,17 0 0 0 48.28,60 M 35.28,54.5 L 35.28,48',
      },
      mainPath1_5: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5' },
        styles: {},
        fine: 'M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60 M 21.75,50 L 41.75,50 L 41.75,70 L 21.75,70 Z',
      },
      mainPath2_5: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5' },
        styles: {},
        fine: 'M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60 M 28.28,50 L 48.28,50 L 48.28,70 L 28.28,70 Z',
      },
      mainPath1_6: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5' },
        styles: {},
        fine: 'M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60 M 28.25,60 A 5.5,10 0 1 0 39.25,60 A 5.5,10 0 1 0 28.25,60 M 28.25,60 L 39.25,60',
      },
      mainPath2_6: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5' },
        styles: {},
        fine: 'M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60 M 34.78,60 A 5.5,10 0 1 0 45.78,60 A 5.5,10 0 1 0 34.78,60 M 34.78,60 L 45.78,60',
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M 26.75,67.48 V 52.5 H 31.88 A 4.49,4.49 0 0 1 31.88,61.49 H 29.53 V 67.48 Z M 29.53,55.28 V 58.71 H 31.88 A 1.71,1.71 0 0 0 31.88,55.28 Z',
        },
        styles: {},
      },
      textPath2: {
        tag: 'path',
        attrs: {
          d: 'M 33.28,67.48 V 52.5 H 38.41 A 4.49,4.49 0 0 1 38.41,61.49 H 36.06 V 67.48 Z M 36.06,55.28 V 58.71 H 38.41 A 1.71,1.71 0 0 0 38.41,55.28 Z',
        },
        styles: {},
      },
    },
  },
  rollerNO: {
    info: {
      category: 'switches',
      isMultiFrames: 'true',
      type: 'switch',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Switch NO',
      description: 'Switch NO',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '13', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '14', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '1',
        nodes: [
          { id: '0', tag: '13', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '14', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '2',
        nodes: [
          { id: '0', tag: '13', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '14', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '3',
        nodes: [
          { id: '0', tag: '13', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '14', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '4',
        nodes: [
          { id: '0', tag: '13', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '14', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
      {
        id: '5',
        nodes: [
          { id: '0', tag: '13', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '14', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '1',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_2', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_2', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '2',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath1_3', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'mainPath2_3', type: 'main', style: 'stroke' },
              {
                id: 'textPath2',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
        ],
      },
      {
        id: '3',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_4', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_4', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '4',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_5', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_5', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '5',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_6', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_6', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38' },
        styles: {},
        fine: 'M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 24.13,60 L 18.63,60 M 6.33,60 A 10,10 0 1 0 26.33,60 A 10,10 0 1 0 6.33,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35' },
        styles: {},
        fine: 'M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 31.03,60 L 25.53,60 M 13.23,60 A 10,10 0 1 0 33.23,60 A 10,10 0 1 0 13.23,60',
      },
      mainPath1_2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38' },
        styles: {},
        fine: 'M 51.33,70 L 39.33,54 L 50.83,48 Z',
      },
      mainPath2_2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35' },
        styles: {},
        fine: 'M 58.23,70 L 46.23,54 L 57.73,48 Z',
      },
      mainPath1_3: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38' },
        styles: {},
        fine: 'M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 6.33,50 L 26.33,50 L 26.33,70 L 6.33,70 Z',
      },
      mainPath2_3: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35' },
        styles: {},
        fine: 'M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 13.23,50 L 33.23,50 L 33.23,70 L 13.23,70 Z',
      },
      mainPath1_4: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38' },
        styles: {},
        fine: 'M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 0.33,60 A 17,17 0 0 1 26.33,60 M 0.33,60 A 17,17 0 0 0 26.33,60 M 13.33,54.5 L 13.33,48',
      },
      mainPath2_4: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35' },
        styles: {},
        fine: 'M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 7.23,60 A 17,17 0 0 1 33.23,60 M 7.23,60 A 17,17 0 0 0 33.23,60 M 20.23,54.5 L 20.23,48',
      },
      mainPath1_5: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38' },
        styles: {},
        fine: 'M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 6.33,50 L 26.33,50 L 26.33,70 L 6.33,70 Z',
      },
      mainPath2_5: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35' },
        styles: {},
        fine: 'M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 13.23,50 L 33.23,50 L 33.23,70 L 13.23,70 Z',
      },
      mainPath1_6: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38' },
        styles: {},
        fine: 'M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 12.83,60 A 5.5,10 0 1 0 23.83,60 A 5.5,10 0 1 0 12.83,60 M 12.83,60 L 23.83,60',
      },
      mainPath2_6: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35' },
        styles: {},
        fine: 'M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 19.73,60 A 5.5,10 0 1 0 30.73,60 A 5.5,10 0 1 0 19.73,60 M 19.73,60 L 30.73,60',
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M 11.33,67.48 V 52.5 H 16.47 A 4.49,4.49 0 0 1 16.47,61.49 H 14.12 V 67.48 Z M 14.12,55.28 V 58.71 H 16.47 A 1.71,1.71 0 0 0 16.47,55.28 Z',
        },
        styles: {},
      },
      textPath2: {
        tag: 'path',
        attrs: {
          d: 'M 18.23,67.48 V 52.5 H 23.37 A 4.49,4.49 0 0 1 23.37,61.49 H 21.02 V 67.48 Z M 21.02,55.28 V 58.71 H 23.37 A 1.71,1.71 0 0 0 23.37,55.28 Z',
        },
        styles: {},
      },
    },
  },
  rollerNONC: {
    info: {
      category: 'switches',
      isMultiFrames: 'true',
      type: 'switch',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Switch NCNO',
      description: 'Switch NCNO',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '13', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '1',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '13', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '2',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '13', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '3',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '13', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '4',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '13', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '5',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '13', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '1',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_2', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_2', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '2',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath1_3', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'mainPath2_3', type: 'main', style: 'stroke' },
              {
                id: 'textPath2',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
        ],
      },
      {
        id: '3',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_4', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_4', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '4',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_5', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_5', type: 'main', style: 'stroke' }] },
        ],
      },
      {
        id: '5',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1_6', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2_6', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.55,60 L 31.05,60 M 27.55,60 L 22.05,60 M 18.55,60 L 13.05,60 M 9.55,60 L 4.05,60 M -8.25,60 A 10,10 0 1 0 11.75,60 A 10,10 0 1 0 -8.25,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.08,60 L 37.58,60 M 34.08,60 L 28.58,60 M 25.08,60 L 19.58,60 M 16.08,60 L 10.58,60 M -1.72,60 A 10,10 0 1 0 18.28,60 A 10,10 0 1 0 -1.72,60',
      },
      mainPath1_2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.75,70 L 24.75,54 L 36.25,48 Z',
      },
      mainPath2_2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.28,70 L 31.28,54 L 42.78,48 Z',
      },
      mainPath1_3: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.55,60 L 31.05,60 M 27.55,60 L 22.05,60 M 18.55,60 L 13.05,60 M -8.25,50 L 11.75,50 L 11.75,70 L -8.25,70 Z',
      },
      mainPath2_3: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.08,60 L 37.58,60 M 34.08,60 L 28.58,60 M 25.08,60 L 19.58,60 M -1.72,50 L 18.28,50 L 18.28,70 L -1.72,70 Z',
      },
      mainPath1_4: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.55,60 L 31.05,60 M 27.55,60 L 22.05,60 M 18.55,60 L 13.05,60 M -14.25,60 A 17,17 0 0 1 11.75,60 M -14.25,60 A 17,17 0 0 0 11.75,60 M -1.25,54.5 L -1.25,48',
      },
      mainPath2_4: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.08,60 L 37.58,60 M 34.08,60 L 28.58,60 M 25.08,60 L 19.58,60 M -7.72,60 A 17,17 0 0 1 18.28,60 M -7.72,60 A 17,17 0 0 0 18.28,60 M 5.28,54.5 L 5.28,48',
      },
      mainPath1_5: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.55,60 L 31.05,60 M 27.55,60 L 22.05,60 M 18.55,60 L 13.05,60 M -8.25,50 L 11.75,50 L 11.75,70 L -8.25,70 Z',
      },
      mainPath2_5: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.08,60 L 37.58,60 M 34.08,60 L 28.58,60 M 25.08,60 L 19.58,60 M -1.72,50 L 18.28,50 L 18.28,70 L -1.72,70 Z',
      },
      mainPath1_6: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.55,60 L 31.05,60 M 27.55,60 L 22.05,60 M 18.55,60 L 13.05,60 M -1.75,60 A 5.5,10 0 1 0 9.25,60 A 5.5,10 0 1 0 -1.75,60 M -1.75,60 L 9.25,60',
      },
      mainPath2_6: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.08,60 L 37.58,60 M 34.08,60 L 28.58,60 M 25.08,60 L 19.58,60 M 4.78,60 A 5.5,10 0 1 0 15.78,60 A 5.5,10 0 1 0 4.78,60 M 4.78,60 L 15.78,60',
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M -3.25,67.48 V 52.5 H 1.88 A 4.49,4.49 0 0 1 1.88,61.49 H -0.47 V 67.48 Z M -0.47,55.28 V 58.71 H 1.88 A 1.71,1.71 0 0 0 1.88,55.28 Z',
        },
        styles: {},
      },
      textPath2: {
        tag: 'path',
        attrs: {
          d: 'M 3.28,67.48 V 52.5 H 8.41 A 4.49,4.49 0 0 1 8.41,61.49 H 6.06 V 67.48 Z M 6.06,55.28 V 58.71 H 8.41 A 1.71,1.71 0 0 0 8.41,55.28 Z',
        },
        styles: {},
      },
    },
  },
  siren: {
    info: {
      category: 'loads',
      type: 'load',
      tagType: 'loads',
      width: '60',
      height: '120',
      name: 'Siren',
      description: 'Siren',
      marginH: '0',
      marginV: '28',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'X1', direction: '0', type: 'load', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: 'X2', direction: '2', type: 'load', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          {
            id: '1',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '1' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '2',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '1' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '3',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '1' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '4',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '5',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
          {
            id: '6',
            paths: [
              { id: 'mainFill1', type: 'simulation', style: 'fill', color: '2' },
              { id: 'mainPath1', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,48 L 42,48 M 30,120 L 30,72 L 42,72 M 42,38.5 L 66,60 L 42,81.5 Z',
        },
        styles: {},
      },
      mainFill1: { tag: 'path', attrs: { d: 'M 42,38.5 L 66,60 L 42,81.5 Z' }, styles: {} },
    },
  },
  sourceGnd: {
    info: {
      category: 'sources',
      type: 'source',
      tagType: 'sources',
      duplicateTag: 'true',
      iconY: '15',
      iconX: '0',
      width: '60',
      height: '120',
      isTappedOnSimulation: 'false',
      marginV: '-8',
      name: 'Protection Earth',
      description: 'Protection Earth',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '', direction: '0', type: 'source', value: 'pe', dx: '0.0', dy: '-60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'pathFill0', type: 'static', style: 'fill', color: '#ffffff00' },
              { id: 'pathMain0', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,84 M 4,92 A 26,26 0 1 0 56,92 A 26,26 0 1 0 4,92 M 13,84 L 47,84 M 19,93 L 41,93 M 25,102 L 35,102',
        },
        styles: {},
      },
    },
  },
  sourceL1: {
    info: {
      category: 'sources',
      type: 'source',
      tagType: 'sources',
      duplicateTag: 'true',
      iconY: '15',
      iconX: '0',
      width: '60',
      height: '120',
      isTappedOnSimulation: 'false',
      marginV: '-8',
      name: 'Power Phase L1',
      description: 'Power Phase L1',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          {
            id: '0',
            tag: 'L1',
            direction: '0',
            type: 'source',
            value: 'l1',
            dx: '0.0',
            dy: '-60.0',
          },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'pathFill0', type: 'static', style: 'fill', color: '#ffffff00' },
              { id: 'pathMain0', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath: {
        tag: 'path',
        attrs: { d: 'M 30,0 L 30,79.5 M 10,99.5 A 20,20 0 1 0 50,99.5 A 20,20 0 1 0 10,99.5' },
        styles: {},
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M21.78 106.34H30.58V103.99H24.61V92.52H21.78Z M38.22 92.52H35.19L32.14 94.66V97.25L35.3 95.01H35.39V106.34H38.22Z',
        },
        styles: {},
      },
    },
  },
  sourceL1L2L3: {
    info: {
      category: 'sources',
      type: 'source',
      tagType: 'sources',
      duplicateTag: 'true',
      iconY: '0',
      iconX: '0',
      width: '180',
      height: '120',
      isTappedOnSimulation: 'false',
      marginV: '0',
      name: 'Power Phase L1L2L3',
      description: 'Power Phase L1L2L3',
    },
    viewBox: '0 0 180 120',
    nodes: [
      {
        id: '0',
        nodes: [
          {
            id: '2',
            tag: 'L1',
            direction: '0',
            type: 'source',
            value: 'l1',
            dx: '60.0',
            dy: '-60.0',
          },
          {
            id: '1',
            tag: 'L2',
            direction: '0',
            type: 'source',
            value: 'l2',
            dx: '0.0',
            dy: '-60.0',
          },
          {
            id: '0',
            tag: 'L3',
            direction: '0',
            type: 'source',
            value: 'l3',
            dx: '-60.0',
            dy: '-60.0',
          },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              {
                id: 'textPath2',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              {
                id: 'textPath3',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 150,0 L 150,79.5 M 130,99.5 A 20,20 0 1 0 170,99.5 A 20,20 0 1 0 130,99.5 M 90,0 L 90,79.5 M 70,99.5 A 20,20 0 1 0 110,99.5 A 20,20 0 1 0 70,99.5 M 30,0 L 30,79.5 M 10,99.5 A 20,20 0 1 0 50,99.5 A 20,20 0 1 0 10,99.5',
        },
        styles: {},
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M141.78 106.34H150.58V103.99H144.61V92.52H141.78Z M158.22 92.52H155.19L152.14 94.66V97.25L155.3 95.01H155.39V106.34H158.22Z',
        },
        styles: {},
      },
      textPath2: {
        tag: 'path',
        attrs: {
          d: 'M79.9 106.34H88.69V103.99H82.73V92.52H79.9Z M90.54 106.34H100.32V104.01H94.47V103.91L96.56 101.85C99.39 99.24 100.13 97.96 100.13 96.41C100.13 94.02 98.18 92.33 95.26 92.33C92.39 92.33 90.41 94.07 90.41 96.76H93.12C93.12 95.41 93.95 94.59 95.24 94.59C96.48 94.59 97.38 95.36 97.38 96.59C97.38 97.7 96.69 98.48 95.44 99.71L90.54 104.3Z',
        },
        styles: {},
      },
      textPath3: {
        tag: 'path',
        attrs: {
          d: 'M19.75 106.34H28.54V103.99H22.58V92.52H19.75Z M35.35 106.53C38.43 106.53 40.63 104.83 40.63 102.47C40.63 100.76 39.56 99.52 37.54 99.25V99.15C39.07 98.85 40.13 97.76 40.13 96.21C40.13 94.05 38.24 92.33 35.4 92.33C32.59 92.33 30.46 93.98 30.43 96.35H33.15C33.18 95.27 34.17 94.59 35.38 94.59C36.58 94.59 37.38 95.32 37.38 96.39C37.38 97.49 36.45 98.24 35.1 98.24H33.82V100.35H35.1C36.71 100.35 37.68 101.14 37.68 102.29C37.68 103.41 36.73 104.18 35.36 104.18C34.05 104.18 33.05 103.5 33.01 102.46H30.16C30.19 104.86 32.35 106.53 35.35 106.53Z',
        },
        styles: {},
      },
    },
  },
  sourceL1L2L3N: {
    info: {
      category: 'sources',
      type: 'source',
      tagType: 'sources',
      duplicateTag: 'true',
      iconY: '0',
      iconX: '0',
      width: '240',
      height: '120',
      isTappedOnSimulation: 'false',
      marginV: '0',
      name: 'Power Phase L1L2L3N',
      description: 'Power Phase L1L2L3N',
    },
    viewBox: '0 0 240 120',
    nodes: [
      {
        id: '0',
        nodes: [
          {
            id: '3',
            tag: 'N',
            direction: '0',
            type: 'source',
            value: 'n',
            dx: '90.0',
            dy: '-60.0',
          },
          {
            id: '2',
            tag: 'L1',
            direction: '0',
            type: 'source',
            value: 'l1',
            dx: '30.0',
            dy: '-60.0',
          },
          {
            id: '1',
            tag: 'L2',
            direction: '0',
            type: 'source',
            value: 'l2',
            dx: '-30.0',
            dy: '-60.0',
          },
          {
            id: '0',
            tag: 'L3',
            direction: '0',
            type: 'source',
            value: 'l3',
            dx: '-90.0',
            dy: '-60.0',
          },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath1', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              {
                id: 'textPath2',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              {
                id: 'textPath3',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
              {
                id: 'textPath4',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 210,0 L 210,79.5 M 190,99.5 A 20,20 0 1 0 230,99.5 A 20,20 0 1 0 190,99.5 M 150,0 L 150,79.5 M 130,99.5 A 20,20 0 1 0 170,99.5 A 20,20 0 1 0 130,99.5 M 90,0 L 90,79.5 M 70,99.5 A 20,20 0 1 0 110,99.5 A 20,20 0 1 0 70,99.5 M 30,0 L 30,79.5 M 10,99.5 A 20,20 0 1 0 50,99.5 A 20,20 0 1 0 10,99.5',
        },
        styles: {},
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M203.38 107.06H206.58V100.04C206.58 99.13 206.49 97.49 206.38 95.65C207.32 97.55 207.88 98.67 208.73 100.05L213.12 107.06H216.62V91.78H213.42V99.11C213.42 100.12 213.5 101.76 213.61 103.26C212.95 101.67 212.3 100.51 211.7 99.51L206.87 91.78H203.38Z',
        },
        styles: {},
      },
      textPath2: {
        tag: 'path',
        attrs: {
          d: 'M141.78 106.34H150.58V103.99H144.61V92.52H141.78Z M158.22 92.52H155.19L152.14 94.66V97.25L155.3 95.01H155.39V106.34H158.22Z',
        },
        styles: {},
      },
      textPath3: {
        tag: 'path',
        attrs: {
          d: 'M79.9 106.34H88.69V103.99H82.73V92.52H79.9Z M90.54 106.34H100.32V104.01H94.47V103.91L96.56 101.85C99.39 99.24 100.13 97.96 100.13 96.41C100.13 94.02 98.18 92.33 95.26 92.33C92.39 92.33 90.41 94.07 90.41 96.76H93.12C93.12 95.41 93.95 94.59 95.24 94.59C96.48 94.59 97.38 95.36 97.38 96.59C97.38 97.7 96.69 98.48 95.44 99.71L90.54 104.3Z',
        },
        styles: {},
      },
      textPath4: {
        tag: 'path',
        attrs: {
          d: 'M19.75 106.34H28.54V103.99H22.58V92.52H19.75Z M35.35 106.53C38.43 106.53 40.63 104.83 40.63 102.47C40.63 100.76 39.56 99.52 37.54 99.25V99.15C39.07 98.85 40.13 97.76 40.13 96.21C40.13 94.05 38.24 92.33 35.4 92.33C32.59 92.33 30.46 93.98 30.43 96.35H33.15C33.18 95.27 34.17 94.59 35.38 94.59C36.58 94.59 37.38 95.32 37.38 96.39C37.38 97.49 36.45 98.24 35.1 98.24H33.82V100.35H35.1C36.71 100.35 37.68 101.14 37.68 102.29C37.68 103.41 36.73 104.18 35.36 104.18C34.05 104.18 33.05 103.5 33.01 102.46H30.16C30.19 104.86 32.35 106.53 35.35 106.53Z',
        },
        styles: {},
      },
    },
  },
  sourceL2: {
    info: {
      category: 'sources',
      type: 'source',
      tagType: 'sources',
      duplicateTag: 'true',
      iconY: '15',
      iconX: '0',
      width: '60',
      height: '120',
      isTappedOnSimulation: 'false',
      marginV: '-8',
      name: 'Power Phase L2',
      description: 'Power Phase L2',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          {
            id: '0',
            tag: 'L2',
            direction: '0',
            type: 'source',
            value: 'l2',
            dx: '0.0',
            dy: '-60.0',
          },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'pathFill0', type: 'static', style: 'fill', color: '#ffffff00' },
              { id: 'pathMain0', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath: {
        tag: 'path',
        attrs: { d: 'M 30,0 L 30,79.5 M 10,99.5 A 20,20 0 1 0 50,99.5 A 20,20 0 1 0 10,99.5' },
        styles: {},
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M19.9 106.34H28.69V103.99H22.73V92.52H19.9Z M30.54 106.34H40.32V104.01H34.47V103.91L36.56 101.85C39.39 99.24 40.13 97.96 40.13 96.41C40.13 94.02 38.18 92.33 35.26 92.33C32.39 92.33 30.41 94.07 30.41 96.76H33.12C33.12 95.41 33.95 94.59 35.24 94.59C36.48 94.59 37.38 95.36 37.38 96.59C37.38 97.7 36.69 98.48 35.44 99.71L30.54 104.3Z',
        },
        styles: {},
      },
    },
  },
  sourceL3: {
    info: {
      category: 'sources',
      type: 'source',
      tagType: 'sources',
      duplicateTag: 'true',
      iconY: '15',
      iconX: '0',
      width: '60',
      height: '120',
      isTappedOnSimulation: 'false',
      marginV: '-8',
      name: 'Power Phase L3',
      description: 'Power Phase L3',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          {
            id: '0',
            tag: 'L3',
            direction: '0',
            type: 'source',
            value: 'l3',
            dx: '0.0',
            dy: '-60.0',
          },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'pathFill0', type: 'static', style: 'fill', color: '#ffffff00' },
              { id: 'pathMain0', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath: {
        tag: 'path',
        attrs: { d: 'M 30,0 L 30,79.5 M 10,99.5 A 20,20 0 1 0 50,99.5 A 20,20 0 1 0 10,99.5' },
        styles: {},
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M19.75 106.34H28.54V103.99H22.58V92.52H19.75Z M35.35 106.53C38.43 106.53 40.63 104.83 40.63 102.47C40.63 100.76 39.56 99.52 37.54 99.25V99.15C39.07 98.85 40.13 97.76 40.13 96.21C40.13 94.05 38.24 92.33 35.4 92.33C32.59 92.33 30.46 93.98 30.43 96.35H33.15C33.18 95.27 34.17 94.59 35.38 94.59C36.58 94.59 37.38 95.32 37.38 96.39C37.38 97.49 36.45 98.24 35.1 98.24H33.82V100.35H35.1C36.71 100.35 37.68 101.14 37.68 102.29C37.68 103.41 36.73 104.18 35.36 104.18C34.05 104.18 33.05 103.5 33.01 102.46H30.16C30.19 104.86 32.35 106.53 35.35 106.53Z',
        },
        styles: {},
      },
    },
  },
  sourceN: {
    info: {
      category: 'sources',
      type: 'source',
      tagType: 'sources',
      duplicateTag: 'true',
      iconY: '15',
      iconX: '0',
      width: '60',
      height: '120',
      isTappedOnSimulation: 'false',
      marginV: '-8',
      name: 'Power Phase N',
      description: 'Power Phase N',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: 'N', direction: '0', type: 'source', value: 'n', dx: '0.0', dy: '-60.0' },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'pathFill0', type: 'static', style: 'fill', color: '#ffffff00' },
              { id: 'pathMain0', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath: {
        tag: 'path',
        attrs: { d: 'M 30,0 L 30,79.5 M 10,99.5 A 20,20 0 1 0 50,99.5 A 20,20 0 1 0 10,99.5' },
        styles: {},
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M23.38 107.06H26.58V100.04C26.58 99.13 26.49 97.49 26.38 95.65C27.32 97.55 27.88 98.67 28.73 100.05L33.12 107.06H36.62V91.78H33.42V99.11C33.42 100.12 33.5 101.76 33.61 103.26C32.95 101.67 32.3 100.51 31.7 99.51L26.87 91.78H23.38Z',
        },
        styles: {},
      },
    },
  },
  sourceNegative: {
    info: {
      category: 'sources',
      type: 'source',
      tagType: 'sources',
      duplicateTag: 'true',
      iconY: '15',
      iconX: '0',
      width: '60',
      height: '120',
      isTappedOnSimulation: 'false',
      marginV: '-8',
      name: 'Power Negative',
      description: 'Power Negative',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          {
            id: '0',
            tag: '-',
            direction: '0',
            type: 'source',
            value: 'negative',
            dx: '0.0',
            dy: '-60.0',
          },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'pathFill0', type: 'static', style: 'fill', color: '#ffffff00' },
              { id: 'pathMain0', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath: {
        tag: 'path',
        attrs: { d: 'M 30,0 L 30,79.5 M 10,99.5 A 20,20 0 1 0 50,99.5 A 20,20 0 1 0 10,99.5' },
        styles: {},
      },
      textPath1: {
        tag: 'path',
        attrs: { d: 'M 22.5,97.75 L 37.5,97.75 L 37.5,101.25 L 22.5,101.25 Z' },
        styles: {},
      },
    },
  },
  sourcePE: {
    info: {
      category: 'sources',
      type: 'source',
      tagType: 'sources',
      duplicateTag: 'true',
      iconY: '15',
      iconX: '0',
      width: '60',
      height: '120',
      isTappedOnSimulation: 'false',
      marginV: '-8',
      name: 'Protection Earth',
      description: 'Protection Earth',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          {
            id: '0',
            tag: 'PE',
            direction: '0',
            type: 'source',
            value: 'pe',
            dx: '0.0',
            dy: '-60.0',
          },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'pathFill0', type: 'static', style: 'fill', color: '#ffffff00' },
              { id: 'pathMain0', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath: {
        tag: 'path',
        attrs: { d: 'M 30,0 L 30,79.5 M 10,99.5 A 20,20 0 1 0 50,99.5 A 20,20 0 1 0 10,99.5' },
        styles: {},
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M19.33 106.34H22.16V101.82H24.65C27.83 101.82 29.66 99.92 29.66 97.18C29.66 94.47 27.86 92.52 24.72 92.52H19.33ZM22.16 99.54V94.85H24.19C25.92 94.85 26.74 95.79 26.74 97.18C26.74 98.57 25.92 99.54 24.2 99.54Z M31.64 106.34H40.91V103.99H34.47V100.51H40.4V98.2H34.47V94.86H40.89V92.52H31.64Z',
        },
        styles: {},
      },
    },
  },
  sourcePlus: {
    info: {
      category: 'sources',
      type: 'source',
      tagType: 'sources',
      duplicateTag: 'true',
      iconY: '15',
      iconX: '0',
      width: '60',
      height: '120',
      isTappedOnSimulation: 'false',
      marginV: '-8',
      name: 'Power Positive',
      description: 'Power Positive',
    },
    viewBox: '0 0 60 120',
    nodes: [
      {
        id: '0',
        nodes: [
          {
            id: '0',
            tag: '+',
            direction: '0',
            type: 'source',
            value: 'plus',
            dx: '0.0',
            dy: '-60.0',
          },
        ],
      },
    ],
    contacts: [],
    frames: [
      {
        id: '0',
        frames: [
          {
            id: '0',
            paths: [
              { id: 'mainPath', type: 'main', style: 'stroke' },
              {
                id: 'textPath1',
                type: 'main',
                style: 'fill',
                fixedRotation: 'true',
                isCentered: 'false',
              },
            ],
          },
          {
            id: '1',
            paths: [
              { id: 'pathFill0', type: 'static', style: 'fill', color: '#ffffff00' },
              { id: 'pathMain0', type: 'main', style: 'stroke' },
            ],
          },
        ],
      },
    ],
    shapes: {
      mainPath: {
        tag: 'path',
        attrs: { d: 'M 30,0 L 30,79.5 M 10,99.5 A 20,20 0 1 0 50,99.5 A 20,20 0 1 0 10,99.5' },
        styles: {},
      },
      textPath1: {
        tag: 'path',
        attrs: {
          d: 'M 28.25,92 L 31.75,92 L 31.75,107 L 28.25,107 Z M 22.5,97.75 L 37.5,97.75 L 37.5,101.25 L 22.5,101.25 Z',
        },
        styles: {},
      },
    },
  },
  switch3p: {
    info: {
      category: 'switches',
      type: 'switch',
      positions: 'I,II,III',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Switch 3 Positions I-II-III',
      description: 'Switch 3 Positions I-II-III',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-60.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '60.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0,0' },
      { id: '1', nodeId1: '0', nodeId2: '2', type: 'no', enableFrames: '0,1,0' },
      { id: '2', nodeId1: '0', nodeId2: '3', type: 'no', enableFrames: '0,0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
          { id: '2', paths: [{ id: 'mainPath3', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,38 M 60,38 L 8,86 M 0,120 L 0,80 L 16,80 M 120,120 L 120,80 L 104,80 M 51,80 L 69,80 M 60,80 L 60,120',
        },
        styles: {},
        fine: 'M 34.97,60 L 29.47,60 M 25.97,60 L 20.47,60 M 16.97,60 L 11.47,60 M 7.97,60 L 6.17,60 M 15.17,50 L 6.17,50 L 6.17,70 L -2.83,70',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,38 M 60,38 L 59,86 M 0,120 L 0,80 L 16,80 M 120,120 L 120,80 L 104,80 M 51,80 L 69,80 M 60,80 L 60,120',
        },
        styles: {},
        fine: 'M 58.34,60 L 52.84,60 M 49.34,60 L 43.84,60 M 40.34,60 L 34.84,60 M 31.34,60 L 29.54,60 M 38.54,50 L 29.54,50 L 29.54,70 L 20.54,70',
      },
      mainPath3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,38 M 60,38 L 112,86 M 0,120 L 0,80 L 16,80 M 120,120 L 120,80 L 104,80 M 51,80 L 69,80 M 60,80 L 60,120',
        },
        styles: {},
        fine: 'M 82.63,60 L 77.13,60 M 73.63,60 L 68.13,60 M 64.63,60 L 59.13,60 M 55.63,60 L 53.83,60 M 62.83,50 L 53.83,50 L 53.83,70 L 44.83,70',
      },
    },
  },
  switch3p0: {
    info: {
      category: 'switches',
      type: 'switch',
      positions: 'I,0,II',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Switch 3 Positions I-0-II',
      description: 'Switch 3 Positions I-0-II',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-60.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '2', type: 'contact', dx: '60.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0,0' },
      { id: '1', nodeId1: '0', nodeId2: '2', type: 'no', enableFrames: '0,0,0' },
      { id: '2', nodeId1: '0', nodeId2: '2', type: 'no', enableFrames: '0,0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
          { id: '2', paths: [{ id: 'mainPath3', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,38 M 60,38 L 8,86 M 0,120 L 0,80 L 16,80 M 120,120 L 120,80 L 104,80 M 50,80 L 70,80',
        },
        styles: {},
        fine: 'M 34.97,60 L 29.47,60 M 25.97,60 L 20.47,60 M 16.97,60 L 11.47,60 M 7.97,60 L 6.17,60 M 15.17,50 L 6.17,50 L 6.17,70 L -2.83,70',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,38 M 60,38 L 59,86 M 0,120 L 0,80 L 16,80 M 120,120 L 120,80 L 104,80 M 50,80 L 70,80',
        },
        styles: {},
        fine: 'M 58.34,60 L 52.84,60 M 49.34,60 L 43.84,60 M 40.34,60 L 34.84,60 M 31.34,60 L 29.54,60 M 38.54,50 L 29.54,50 L 29.54,70 L 20.54,70',
      },
      mainPath3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,38 M 60,38 L 112,86 M 0,120 L 0,80 L 16,80 M 120,120 L 120,80 L 104,80 M 50,80 L 70,80',
        },
        styles: {},
        fine: 'M 82.63,60 L 77.13,60 M 73.63,60 L 68.13,60 M 64.63,60 L 59.13,60 M 55.63,60 L 53.83,60 M 62.83,50 L 53.83,50 L 53.83,70 L 44.83,70',
      },
    },
  },
  switchCON: {
    info: {
      category: 'switches',
      type: 'switch',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Switch CON',
      description: 'Switch CON',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' },
      { id: '0', nodeId1: '0', nodeId2: '2', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 49.3,60 L 43.8,60 M 40.3,60 L 34.8,60 M 31.3,60 L 25.8,60 M 22.3,60 L 20.5,60 M 29.5,50 L 20.5,50 L 20.5,70 L 11.5,70',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78',
        },
        styles: {},
        fine: 'M 68.3,60 L 62.8,60 M 59.3,60 L 53.8,60 M 50.3,60 L 44.8,60 M 41.3,60 L 39.5,60 M 48.5,50 L 39.5,50 L 39.5,70 L 30.5,70',
      },
    },
  },
  switchCrossover: {
    info: {
      category: 'switches',
      duplicateTag: 'false',
      type: 'switch',
      width: '120',
      height: '120',
      tagType: 'switches',
      name: 'Switch Crossover',
      description: 'Switch Crossover',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '3', type: 'nc', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '1', type: 'nc', enableFrames: '1,0' },
      { id: '2', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '3', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,38 L 44,38 M 90,0 L 90,38 L 76,38 M 30,120 L 30,82 L 44,82 M 90,120 L 90,82 L 76,82 M 42,33 L 78,87 M 78,33 L 42,87',
        },
        styles: {},
        fine: 'M 58.8,60 L 53.3,60 M 49.8,60 L 44.3,60 M 40.8,60 L 35.3,60 M 31.8,60 L 26.3,60 M 31,50 L 22,50 L 22,70 L 13,70',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,120 M 90,0 L 90,120 M 25,38 L 35,38 M 25,82 L 35,82 M 85,38 L 95,38 M 85,82 L 95,82',
        },
        styles: {},
        fine: 'M 28.8,60 L 23.3,60 M 19.8,60 L 14.3,60 M 10.8,60 L 5.3,60 M 1.8,60 L 0,60 M 9,50 L 0,50 L 0,70 L -9,70',
      },
    },
  },
  switchNC: {
    info: {
      category: 'switches',
      type: 'switch',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Switch NC',
      description: 'Switch NC',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5' },
        styles: {},
        fine: 'M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60 M 39.55,60 L 37.75,60 M 46.75,50 L 37.75,50 L 37.75,70 L 28.75,70',
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5' },
        styles: {},
        fine: 'M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60 M 46.08,60 L 44.28,60 M 53.28,50 L 44.28,50 L 44.28,70 L 35.28,70',
      },
    },
  },
  switchNO: {
    info: {
      category: 'switches',
      type: 'switch',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Switch NO',
      description: 'Switch NO',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '13', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '14', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38' },
        styles: {},
        fine: 'M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 24.13,60 L 22.33,60 M 31.33,50 L 22.33,50 L 22.33,70 L 13.33,70',
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35' },
        styles: {},
        fine: 'M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 31.03,60 L 29.23,60 M 38.23,50 L 29.23,50 L 29.23,70 L 20.23,70',
      },
    },
  },
  switchNONC: {
    info: {
      category: 'switches',
      type: 'switch',
      tagType: 'switches',
      duplicateTag: 'false',
      width: '120',
      height: '120',
      name: 'Switch NCNO',
      description: 'Switch NCNO',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '13', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '14', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'nc', enableFrames: '1,0' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38',
        },
        styles: {},
        fine: 'M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.55,60 L 31.05,60 M 27.55,60 L 22.05,60 M 18.55,60 L 13.05,60 M 9.55,60 L 7.75,60 M 16.75,50 L 7.75,50 L 7.75,70 L -1.25,70',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35',
        },
        styles: {},
        fine: 'M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.08,60 L 37.58,60 M 34.08,60 L 28.58,60 M 25.08,60 L 19.58,60 M 16.08,60 L 14.28,60 M 23.28,50 L 14.28,50 L 14.28,70 L 5.28,70',
      },
    },
  },
  text: {
    info: {
      category: 'others',
      type: 'text',
      tagType: 'none',
      duplicateTag: 'true',
      width: '120',
      height: '120',
      colorType: 'custom',
      name: 'Text',
      description: 'Text',
    },
    viewBox: '0 0 120 120',
    nodes: [],
    contacts: [],
    frames: [
      { id: '0', frames: [{ id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'fill' }] }] },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M28.62 51.47H35.35V70H39.27V51.47H45.99V48.17H28.62Z M56.46 70.34C60.11 70.34 62.66 68.59 63.45 65.94L59.95 65.22C59.44 66.62 58.18 67.35 56.51 67.35C54.06 67.35 52.4 65.8 52.3 62.88H63.7V61.68C63.7 55.94 60.21 53.42 56.21 53.42C51.53 53.42 48.51 56.88 48.51 61.91C48.51 67.04 51.53 70.34 56.46 70.34ZM52.32 60.29C52.49 58.11 53.9 56.41 56.23 56.41C58.5 56.41 59.77 57.94 59.99 60.29Z M65.68 70H69.79L71.81 66.72C72.46 65.63 72.94 64.59 73.43 63.6C73.94 64.59 74.45 65.63 75.1 66.72L77.12 70H81.28L75.84 61.68L81.03 53.62H76.93L75.2 56.41C74.54 57.5 74.03 58.59 73.53 59.6C73.02 58.59 72.5 57.52 71.86 56.41L70.19 53.62H66L71.1 61.59Z M91.6 53.62H88.44V49.73H84.63V53.62H82.3V56.61H84.63V65.71C84.63 68.61 86.37 70.22 89.51 70.22C90.31 70.22 91.22 70.12 92.06 69.87L91.46 66.92C91.09 67.01 90.42 67.11 90.07 67.11C88.91 67.11 88.44 66.57 88.44 65.39V56.61H91.6Z',
        },
        styles: {},
      },
    },
  },
  tmBreaker1p: {
    info: {
      category: 'protections',
      type: 'switch',
      tagType: 'breakers',
      width: '120',
      height: '120',
      name: 'Thermal-Magnetic Circuit Breaker 1P',
      description: 'Thermal-Magnetic Circuit Breaker 1P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [{ id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' }],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 55,32 L 65,42 M 65,32 L 55,42',
        },
        styles: {},
        fine: 'M 48,51 L 43,51 L 43,44 L 35,44 L 35,51 L 30,51 M 54,70 L 49,70 M 49,70 A 4.2,4.2 0 0 0 41,70 M 41,70 L 36,70',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 55,32 L 65,42 M 65,32 L 55,42',
        },
        styles: {},
        fine: 'M 57.9,51 L 52.9,51 L 52.9,44 L 44.9,44 L 44.9,51 L 39.9,51 M 58.5,70 L 53.5,70 M 53.5,70 A 4.2,4.2 0 0 0 45.5,70 M 45.5,70 L 40.5,70',
      },
    },
  },
  tmBreaker2p: {
    info: {
      category: 'protections',
      duplicateTag: 'false',
      type: 'switch',
      width: '120',
      height: '120',
      tagType: 'breakers',
      name: 'Thermal-Magnetic Circuit Breaker 2P',
      description: 'Thermal-Magnetic Circuit Breaker 2P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 120 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 85,32 L 95,42 M 95,32 L 85,42',
        },
        styles: {},
        fine: 'M 18,51 L 13,51 L 13,44 L 5,44 L 5,51 L 0,51 M 24,70 L 19,70 M 19,70 A 4.2,4.2 0 0 0 11,70 M 11,70 L 6,70 M 78,51 L 73,51 L 73,44 L 65,44 L 65,51 L 60,51 M 84,70 L 79,70 M 79,70 A 4.2,4.2 0 0 0 71,70 M 71,70 L 66,70 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.13,60 L 30.63,60 M 27.13,60 L 23.53,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 85,32 L 95,42 M 95,32 L 85,42',
        },
        styles: {},
        fine: 'M 27.9,51 L 22.9,51 L 22.9,44 L 14.9,44 L 14.9,51 L 9.9,51 M 28.5,70 L 23.5,70 M 23.5,70 A 4.2,4.2 0 0 0 15.5,70 M 15.5,70 L 10.5,70 M 87.9,51 L 82.9,51 L 82.9,44 L 74.9,44 L 74.9,51 L 69.9,51 M 88.5,70 L 83.5,70 M 83.5,70 A 4.2,4.2 0 0 0 75.5,70 M 75.5,70 L 70.5,70 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.03,60 L 37.53,60 M 34.03,60 L 30.43,60',
      },
    },
  },
  tmBreaker3p: {
    info: {
      category: 'protections',
      duplicateTag: 'false',
      type: 'switch',
      width: '180',
      height: '120',
      tagType: 'breakers',
      name: 'Thermal-Magnetic Circuit Breaker 3P',
      description: 'Thermal-Magnetic Circuit Breaker 3P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 180 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-60.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-60.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '0.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '60.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '60.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 85,32 L 95,42 M 95,32 L 85,42 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 145,32 L 155,42 M 155,32 L 145,42',
        },
        styles: {},
        fine: 'M 18,51 L 13,51 L 13,44 L 5,44 L 5,51 L 0,51 M 24,70 L 19,70 M 19,70 A 4.2,4.2 0 0 0 11,70 M 11,70 L 6,70 M 78,51 L 73,51 L 73,44 L 65,44 L 65,51 L 60,51 M 84,70 L 79,70 M 79,70 A 4.2,4.2 0 0 0 71,70 M 71,70 L 66,70 M 138,51 L 133,51 L 133,44 L 125,44 L 125,51 L 120,51 M 144,70 L 139,70 M 139,70 A 4.2,4.2 0 0 0 131,70 M 131,70 L 126,70 M 141.13,60 L 135.63,60 M 132.13,60 L 126.63,60 M 123.13,60 L 117.63,60 M 114.13,60 L 108.63,60 M 105.13,60 L 99.63,60 M 96.13,60 L 90.63,60 M 87.13,60 L 81.63,60 M 78.13,60 L 72.63,60 M 69.13,60 L 63.63,60 M 60.13,60 L 54.63,60 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 85,32 L 95,42 M 95,32 L 85,42 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 145,32 L 155,42 M 155,32 L 145,42',
        },
        styles: {},
        fine: 'M 27.9,51 L 22.9,51 L 22.9,44 L 14.9,44 L 14.9,51 L 9.9,51 M 28.5,70 L 23.5,70 M 23.5,70 A 4.2,4.2 0 0 0 15.5,70 M 15.5,70 L 10.5,70 M 87.9,51 L 82.9,51 L 82.9,44 L 74.9,44 L 74.9,51 L 69.9,51 M 88.5,70 L 83.5,70 M 83.5,70 A 4.2,4.2 0 0 0 75.5,70 M 75.5,70 L 70.5,70 M 147.9,51 L 142.9,51 L 142.9,44 L 134.9,44 L 134.9,51 L 129.9,51 M 148.5,70 L 143.5,70 M 143.5,70 A 4.2,4.2 0 0 0 135.5,70 M 135.5,70 L 130.5,70 M 148.03,60 L 142.53,60 M 139.03,60 L 133.53,60 M 130.03,60 L 124.53,60 M 121.03,60 L 115.53,60 M 112.03,60 L 106.53,60 M 103.03,60 L 97.53,60 M 94.03,60 L 88.53,60 M 85.03,60 L 79.53,60 M 76.03,60 L 70.53,60 M 67.03,60 L 61.53,60 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60',
      },
    },
  },
  tmBreaker4p: {
    info: {
      category: 'protections',
      duplicateTag: 'false',
      type: 'switch',
      width: '240',
      height: '120',
      tagType: 'breakers',
      name: 'Thermal-Magnetic Circuit Breaker 4P',
      description: 'Thermal-Magnetic Circuit Breaker 4P',
      marginH: '0',
      marginV: '0',
    },
    viewBox: '0 0 240 120',
    nodes: [
      {
        id: '0',
        nodes: [
          { id: '0', tag: '1', direction: '0', type: 'contact', dx: '-90.0', dy: '-60.0' },
          { id: '1', tag: '2', direction: '2', type: 'contact', dx: '-90.0', dy: '60.0' },
          { id: '2', tag: '3', direction: '0', type: 'contact', dx: '-30.0', dy: '-60.0' },
          { id: '3', tag: '4', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '4', tag: '5', direction: '0', type: 'contact', dx: '30.0', dy: '-60.0' },
          { id: '5', tag: '6', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
          { id: '6', tag: '7', direction: '0', type: 'contact', dx: '90.0', dy: '-60.0' },
          { id: '7', tag: '8', direction: '2', type: 'contact', dx: '90.0', dy: '60.0' },
        ],
      },
    ],
    contacts: [
      { id: '0', nodeId1: '0', nodeId2: '1', type: 'no', enableFrames: '0,1' },
      { id: '1', nodeId1: '2', nodeId2: '3', type: 'no', enableFrames: '0,1' },
      { id: '2', nodeId1: '4', nodeId2: '5', type: 'no', enableFrames: '0,1' },
      { id: '3', nodeId1: '6', nodeId2: '7', type: 'no', enableFrames: '0,1' },
    ],
    frames: [
      {
        id: '0',
        frames: [
          { id: '0', paths: [{ id: 'mainPath1', type: 'main', style: 'stroke' }] },
          { id: '1', paths: [{ id: 'mainPath2', type: 'main', style: 'stroke' }] },
        ],
      },
    ],
    shapes: {
      mainPath1: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 85,32 L 95,42 M 95,32 L 85,42 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 145,32 L 155,42 M 155,32 L 145,42 M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 195,38 M 205,32 L 215,42 M 215,32 L 205,42',
        },
        styles: {},
        fine: 'M 18,51 L 13,51 L 13,44 L 5,44 L 5,51 L 0,51 M 24,70 L 19,70 M 19,70 A 4.2,4.2 0 0 0 11,70 M 11,70 L 6,70 M 78,51 L 73,51 L 73,44 L 65,44 L 65,51 L 60,51 M 84,70 L 79,70 M 79,70 A 4.2,4.2 0 0 0 71,70 M 71,70 L 66,70 M 138,51 L 133,51 L 133,44 L 125,44 L 125,51 L 120,51 M 144,70 L 139,70 M 139,70 A 4.2,4.2 0 0 0 131,70 M 131,70 L 126,70 M 198,51 L 193,51 L 193,44 L 185,44 L 185,51 L 180,51 M 204,70 L 199,70 M 199,70 A 4.2,4.2 0 0 0 191,70 M 191,70 L 186,70 M 201.13,60 L 195.63,60 M 192.13,60 L 186.63,60 M 183.13,60 L 177.63,60 M 174.13,60 L 168.63,60 M 165.13,60 L 159.63,60 M 156.13,60 L 150.63,60 M 147.13,60 L 141.63,60 M 138.13,60 L 132.63,60 M 129.13,60 L 123.63,60 M 120.13,60 L 114.63,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60',
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 85,32 L 95,42 M 95,32 L 85,42 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 145,32 L 155,42 M 155,32 L 145,42 M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 208.4,35 M 205,32 L 215,42 M 215,32 L 205,42',
        },
        styles: {},
        fine: 'M 27.9,51 L 22.9,51 L 22.9,44 L 14.9,44 L 14.9,51 L 9.9,51 M 28.5,70 L 23.5,70 M 23.5,70 A 4.2,4.2 0 0 0 15.5,70 M 15.5,70 L 10.5,70 M 87.9,51 L 82.9,51 L 82.9,44 L 74.9,44 L 74.9,51 L 69.9,51 M 88.5,70 L 83.5,70 M 83.5,70 A 4.2,4.2 0 0 0 75.5,70 M 75.5,70 L 70.5,70 M 147.9,51 L 142.9,51 L 142.9,44 L 134.9,44 L 134.9,51 L 129.9,51 M 148.5,70 L 143.5,70 M 143.5,70 A 4.2,4.2 0 0 0 135.5,70 M 135.5,70 L 130.5,70 M 207.9,51 L 202.9,51 L 202.9,44 L 194.9,44 L 194.9,51 L 189.9,51 M 208.5,70 L 203.5,70 M 203.5,70 A 4.2,4.2 0 0 0 195.5,70 M 195.5,70 L 190.5,70 M 208.03,60 L 202.53,60 M 199.03,60 L 193.53,60 M 190.03,60 L 184.53,60 M 181.03,60 L 175.53,60 M 172.03,60 L 166.53,60 M 163.03,60 L 157.53,60 M 154.03,60 L 148.53,60 M 145.03,60 L 139.53,60 M 136.03,60 L 130.53,60 M 127.03,60 L 121.53,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60',
      },
    },
  },
};
