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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 85,32 L 95,42 M 95,32 L 85,42 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.13,60 L 30.63,60 M 27.13,60 L 23.53,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 85,32 L 95,42 M 95,32 L 85,42 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.03,60 L 37.53,60 M 34.03,60 L 30.43,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 85,32 L 95,42 M 95,32 L 85,42 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 145,32 L 155,42 M 155,32 L 145,42 M 141.13,60 L 135.63,60 M 132.13,60 L 126.63,60 M 123.13,60 L 117.63,60 M 114.13,60 L 108.63,60 M 105.13,60 L 99.63,60 M 96.13,60 L 90.63,60 M 87.13,60 L 81.63,60 M 78.13,60 L 72.63,60 M 69.13,60 L 63.63,60 M 60.13,60 L 54.63,60 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 85,32 L 95,42 M 95,32 L 85,42 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 145,32 L 155,42 M 155,32 L 145,42 M 148.03,60 L 142.53,60 M 139.03,60 L 133.53,60 M 130.03,60 L 124.53,60 M 121.03,60 L 115.53,60 M 112.03,60 L 106.53,60 M 103.03,60 L 97.53,60 M 94.03,60 L 88.53,60 M 85.03,60 L 79.53,60 M 76.03,60 L 70.53,60 M 67.03,60 L 61.53,60 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 85,32 L 95,42 M 95,32 L 85,42 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 145,32 L 155,42 M 155,32 L 145,42 M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 195,38 M 205,32 L 215,42 M 215,32 L 205,42 M 201.13,60 L 195.63,60 M 192.13,60 L 186.63,60 M 183.13,60 L 177.63,60 M 174.13,60 L 168.63,60 M 165.13,60 L 159.63,60 M 156.13,60 L 150.63,60 M 147.13,60 L 141.63,60 M 138.13,60 L 132.63,60 M 129.13,60 L 123.63,60 M 120.13,60 L 114.63,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 25,32 L 35,42 M 35,32 L 25,42 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 85,32 L 95,42 M 95,32 L 85,42 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 145,32 L 155,42 M 155,32 L 145,42 M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 208.4,35 M 205,32 L 215,42 M 215,32 L 205,42 M 208.03,60 L 202.53,60 M 199.03,60 L 193.53,60 M 190.03,60 L 184.53,60 M 181.03,60 L 175.53,60 M 172.03,60 L 166.53,60 M 163.03,60 L 157.53,60 M 154.03,60 L 148.53,60 M 145.03,60 L 139.53,60 M 136.03,60 L 130.53,60 M 127.03,60 L 121.53,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60',
        },
        styles: {},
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
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 49.3,60 L 43.8,60 M 40.3,60 L 34.8,60 M 31.3,60 L 25.8,60 M 22.3,60 L 20.5,60 M 29.5,50 L 20.5,50 L 20.5,70 L 29.5,70',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 68.3,60 L 62.8,60 M 59.3,60 L 53.8,60 M 50.3,60 L 44.8,60 M 41.3,60 L 39.5,60 M 48.5,50 L 39.5,50 L 39.5,70 L 48.5,70',
        },
        styles: {},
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
          d: 'M 30,0 L 30,38 L 44,38 M 90,0 L 90,38 L 76,38 M 30,120 L 30,82 L 44,82 M 90,120 L 90,82 L 76,82 M 42,33 L 78,87 M 78,33 L 42,87 M 58.8,60 L 53.3,60 M 49.8,60 L 44.3,60 M 40.8,60 L 35.3,60 M 31.8,60 L 26.3,60 M 31,50 L 22,50 L 22,70 L 31,70',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,120 M 90,0 L 90,120 M 25,38 L 35,38 M 25,82 L 35,82 M 85,38 L 95,38 M 85,82 L 95,82 M 28.8,60 L 23.3,60 M 19.8,60 L 14.3,60 M 10.8,60 L 5.3,60 M 1.8,60 L 0,60 M 9,50 L 0,50 L 0,70 L 9,70',
        },
        styles: {},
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
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5 M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60 M 39.55,60 L 37.75,60 M 46.75,50 L 37.75,50 L 37.75,70 L 46.75,70',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5 M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60 M 46.08,60 L 44.28,60 M 53.28,50 L 44.28,50 L 44.28,70 L 53.28,70',
        },
        styles: {},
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
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 24.13,60 L 22.33,60 M 31.33,50 L 22.33,50 L 22.33,70 L 31.33,70',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 31.03,60 L 29.23,60 M 38.23,50 L 29.23,50 L 29.23,70 L 38.23,70',
        },
        styles: {},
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
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.55,60 L 31.05,60 M 27.55,60 L 22.05,60 M 18.55,60 L 13.05,60 M 9.55,60 L 7.75,60 M 16.75,50 L 7.75,50 L 7.75,70 L 16.75,70',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.08,60 L 37.58,60 M 34.08,60 L 28.58,60 M 25.08,60 L 19.58,60 M 16.08,60 L 14.28,60 M 23.28,50 L 14.28,50 L 14.28,70 L 23.28,70',
        },
        styles: {},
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
          d: 'M 36,48 L 84,48 L 84,72 L 36,72 Z M 60,0 L 60,48 M 60,72 L 60,120 M 36,48 L 50,48 L 50,72 L 36,72 Z M 36,48 L 50,72 M 50,48 L 36,72',
        },
        styles: {},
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
          d: 'M 22,48 L 98,48 L 98,72 L 22,72 Z M 60,0 L 60,48 M 60,72 L 60,120 M 36,48 L 36,72 M 50,48 L 50,72 M 36,48 L 50,72 M 50,48 L 36,72',
        },
        styles: {},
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
          d: 'M 36,48 L 84,48 L 84,72 L 36,72 Z M 60,0 L 60,48 M 60,72 L 60,120 M 50,48 L 50,72 M 37.5,63 L 40.5,63 L 40.5,57 L 45.5,57 L 45.5,63 L 48.5,63',
        },
        styles: {},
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
        attrs: {
          d: 'M 36,48 L 84,48 L 84,72 L 36,72 Z M 60,0 L 60,48 M 60,72 L 60,120 M 45,65 L 60,65 L 60,55 L 75,55',
        },
        styles: {},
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
        attrs: {
          d: 'M 36,48 L 84,48 L 84,72 L 36,72 Z M 60,0 L 60,48 M 60,72 L 60,120 M 84,60 L 92,60 M 91,48 L 103,48 L 91,72 L 103,72 Z',
        },
        styles: {},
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
          { id: '2', tag: '13', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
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
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 ',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 ',
        },
        styles: {},
      },
      mainPath1_2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 49.5,57.5 L 12.5,57.5 M 49.5,62.5 L 12.5,62.5 M 22,50.5 A 9.5,9.5 0 0 0 22,69.5',
        },
        styles: {},
      },
      mainPath2_2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 68.5,57.5 L 31.5,57.5 M 68.5,62.5 L 31.5,62.5 M 41,50.5 A 9.5,9.5 0 0 0 41,69.5',
        },
        styles: {},
      },
      mainPath1_3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 49.5,57.5 L 20.5,57.5 M 49.5,62.5 L 20.5,62.5 M 11,50.5 A 9.5,9.5 0 0 1 11,69.5',
        },
        styles: {},
      },
      mainPath2_3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 68.5,57.5 L 39.5,57.5 M 68.5,62.5 L 39.5,62.5 M 30,50.5 A 9.5,9.5 0 0 1 30,69.5',
        },
        styles: {},
      },
      mainPath1_4: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 49.5,57.5 L 16.5,57.5 M 49.5,62.5 L 16.5,62.5 M 7,50.5 A 9.5,9.5 0 0 1 7,69.5 M 26,50.5 A 9.5,9.5 0 0 0 26,69.5',
        },
        styles: {},
      },
      mainPath2_4: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 68.5,57.5 L 35.5,57.5 M 68.5,62.5 L 35.5,62.5 M 26,50.5 A 9.5,9.5 0 0 1 26,69.5 M 45,50.5 A 9.5,9.5 0 0 0 45,69.5',
        },
        styles: {},
      },
      mainPath1_5: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 49.5,60 L 22.5,60 M 22.5,60 L 22.5,70 M 30.5,60 L 30.5,70',
        },
        styles: {},
      },
      mainPath2_5: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 68.5,60 L 41.5,60 M 41.5,60 L 41.5,70 M 49.5,60 L 49.5,70',
        },
        styles: {},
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
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 49.5,57.5 L 20.5,57.5 M 49.5,62.5 L 20.5,62.5 M 11,50.5 A 9.5,9.5 0 0 1 11,69.5',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 68.5,57.5 L 39.5,57.5 M 68.5,62.5 L 39.5,62.5 M 30,50.5 A 9.5,9.5 0 0 1 30,69.5',
        },
        styles: {},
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
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 49.5,57.5 L 12.5,57.5 M 49.5,62.5 L 12.5,62.5 M 22,50.5 A 9.5,9.5 0 0 0 22,69.5',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 68.5,57.5 L 31.5,57.5 M 68.5,62.5 L 31.5,62.5 M 41,50.5 A 9.5,9.5 0 0 0 41,69.5',
        },
        styles: {},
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
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5 ' },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5 ' },
        styles: {},
      },
      mainPath1_2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5 M 66.75,57.5 L 29.75,57.5 M 66.75,62.5 L 29.75,62.5 M 39.25,50.5 A 9.5,9.5 0 0 0 39.25,69.5',
        },
        styles: {},
      },
      mainPath2_2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5 M 73.28,57.5 L 36.28,57.5 M 73.28,62.5 L 36.28,62.5 M 45.78,50.5 A 9.5,9.5 0 0 0 45.78,69.5',
        },
        styles: {},
      },
      mainPath1_3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5 M 66.75,57.5 L 37.75,57.5 M 66.75,62.5 L 37.75,62.5 M 28.25,50.5 A 9.5,9.5 0 0 1 28.25,69.5',
        },
        styles: {},
      },
      mainPath2_3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5 M 73.28,57.5 L 44.28,57.5 M 73.28,62.5 L 44.28,62.5 M 34.78,50.5 A 9.5,9.5 0 0 1 34.78,69.5',
        },
        styles: {},
      },
      mainPath1_4: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5 M 66.75,57.5 L 33.75,57.5 M 66.75,62.5 L 33.75,62.5 M 24.25,50.5 A 9.5,9.5 0 0 1 24.25,69.5 M 43.25,50.5 A 9.5,9.5 0 0 0 43.25,69.5',
        },
        styles: {},
      },
      mainPath2_4: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5 M 73.28,57.5 L 40.28,57.5 M 73.28,62.5 L 40.28,62.5 M 30.78,50.5 A 9.5,9.5 0 0 1 30.78,69.5 M 49.78,50.5 A 9.5,9.5 0 0 0 49.78,69.5',
        },
        styles: {},
      },
      mainPath1_5: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5 M 66.75,60 L 39.75,60 M 39.75,60 L 39.75,70 M 47.75,60 L 47.75,70',
        },
        styles: {},
      },
      mainPath2_5: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5 M 73.28,60 L 46.28,60 M 46.28,60 L 46.28,70 M 54.28,60 L 54.28,70',
        },
        styles: {},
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
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5 M 66.75,57.5 L 37.75,57.5 M 66.75,62.5 L 37.75,62.5 M 28.25,50.5 A 9.5,9.5 0 0 1 28.25,69.5',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5 M 73.28,57.5 L 44.28,57.5 M 73.28,62.5 L 44.28,62.5 M 34.78,50.5 A 9.5,9.5 0 0 1 34.78,69.5',
        },
        styles: {},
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
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5 M 66.75,57.5 L 29.75,57.5 M 66.75,62.5 L 29.75,62.5 M 39.25,50.5 A 9.5,9.5 0 0 0 39.25,69.5',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5 M 73.28,57.5 L 36.28,57.5 M 73.28,62.5 L 36.28,62.5 M 45.78,50.5 A 9.5,9.5 0 0 0 45.78,69.5',
        },
        styles: {},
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
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 ' },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: { d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 ' },
        styles: {},
      },
      mainPath1_2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 51.33,57.5 L 14.33,57.5 M 51.33,62.5 L 14.33,62.5 M 23.83,50.5 A 9.5,9.5 0 0 0 23.83,69.5',
        },
        styles: {},
      },
      mainPath2_2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 58.23,57.5 L 21.23,57.5 M 58.23,62.5 L 21.23,62.5 M 30.73,50.5 A 9.5,9.5 0 0 0 30.73,69.5',
        },
        styles: {},
      },
      mainPath1_3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 51.33,57.5 L 22.33,57.5 M 51.33,62.5 L 22.33,62.5 M 12.83,50.5 A 9.5,9.5 0 0 1 12.83,69.5',
        },
        styles: {},
      },
      mainPath2_3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 58.23,57.5 L 29.23,57.5 M 58.23,62.5 L 29.23,62.5 M 19.73,50.5 A 9.5,9.5 0 0 1 19.73,69.5',
        },
        styles: {},
      },
      mainPath1_4: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 51.33,57.5 L 18.33,57.5 M 51.33,62.5 L 18.33,62.5 M 8.83,50.5 A 9.5,9.5 0 0 1 8.83,69.5 M 27.83,50.5 A 9.5,9.5 0 0 0 27.83,69.5',
        },
        styles: {},
      },
      mainPath2_4: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 58.23,57.5 L 25.23,57.5 M 58.23,62.5 L 25.23,62.5 M 15.73,50.5 A 9.5,9.5 0 0 1 15.73,69.5 M 34.73,50.5 A 9.5,9.5 0 0 0 34.73,69.5',
        },
        styles: {},
      },
      mainPath1_5: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 51.33,60 L 24.33,60 M 24.33,60 L 24.33,70 M 32.33,60 L 32.33,70',
        },
        styles: {},
      },
      mainPath2_5: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 58.23,60 L 31.23,60 M 31.23,60 L 31.23,70 M 39.23,60 L 39.23,70',
        },
        styles: {},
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
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 51.33,57.5 L 22.33,57.5 M 51.33,62.5 L 22.33,62.5 M 12.83,50.5 A 9.5,9.5 0 0 1 12.83,69.5',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 58.23,57.5 L 29.23,57.5 M 58.23,62.5 L 29.23,62.5 M 19.73,50.5 A 9.5,9.5 0 0 1 19.73,69.5',
        },
        styles: {},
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
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 51.33,57.5 L 14.33,57.5 M 51.33,62.5 L 14.33,62.5 M 23.83,50.5 A 9.5,9.5 0 0 0 23.83,69.5',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 58.23,57.5 L 21.23,57.5 M 58.23,62.5 L 21.23,62.5 M 30.73,50.5 A 9.5,9.5 0 0 0 30.73,69.5',
        },
        styles: {},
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
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 ',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 ',
        },
        styles: {},
      },
      mainPath1_2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.75,57.5 L -0.25,57.5 M 36.75,62.5 L -0.25,62.5 M 9.25,50.5 A 9.5,9.5 0 0 0 9.25,69.5',
        },
        styles: {},
      },
      mainPath2_2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.28,57.5 L 6.28,57.5 M 43.28,62.5 L 6.28,62.5 M 15.78,50.5 A 9.5,9.5 0 0 0 15.78,69.5',
        },
        styles: {},
      },
      mainPath1_3: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.75,57.5 L 7.75,57.5 M 36.75,62.5 L 7.75,62.5 M -1.75,50.5 A 9.5,9.5 0 0 1 -1.75,69.5',
        },
        styles: {},
      },
      mainPath2_3: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.28,57.5 L 14.28,57.5 M 43.28,62.5 L 14.28,62.5 M 4.78,50.5 A 9.5,9.5 0 0 1 4.78,69.5',
        },
        styles: {},
      },
      mainPath1_4: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.75,57.5 L 3.75,57.5 M 36.75,62.5 L 3.75,62.5 M -5.75,50.5 A 9.5,9.5 0 0 1 -5.75,69.5 M 13.25,50.5 A 9.5,9.5 0 0 0 13.25,69.5',
        },
        styles: {},
      },
      mainPath2_4: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.28,57.5 L 10.28,57.5 M 43.28,62.5 L 10.28,62.5 M 0.78,50.5 A 9.5,9.5 0 0 1 0.78,69.5 M 19.78,50.5 A 9.5,9.5 0 0 0 19.78,69.5',
        },
        styles: {},
      },
      mainPath1_5: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.75,60 L 9.75,60 M 9.75,60 L 9.75,70 M 17.75,60 L 17.75,70',
        },
        styles: {},
      },
      mainPath2_5: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.28,60 L 16.28,60 M 16.28,60 L 16.28,70 M 24.28,60 L 24.28,70',
        },
        styles: {},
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
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.75,57.5 L 7.75,57.5 M 36.75,62.5 L 7.75,62.5 M -1.75,50.5 A 9.5,9.5 0 0 1 -1.75,69.5',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.28,57.5 L 14.28,57.5 M 43.28,62.5 L 14.28,62.5 M 4.78,50.5 A 9.5,9.5 0 0 1 4.78,69.5',
        },
        styles: {},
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
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.75,57.5 L -0.25,57.5 M 36.75,62.5 L -0.25,62.5 M 9.25,50.5 A 9.5,9.5 0 0 0 9.25,69.5',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.28,57.5 L 6.28,57.5 M 43.28,62.5 L 6.28,62.5 M 15.78,50.5 A 9.5,9.5 0 0 0 15.78,69.5',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 30,29 A 5,5 0 0 0 30,39 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 90,29 A 5,5 0 0 0 90,39 Z M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.13,60 L 30.63,60 M 27.13,60 L 23.53,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 30,29 A 5,5 0 0 0 30,39 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 90,29 A 5,5 0 0 0 90,39 Z M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.03,60 L 37.53,60 M 34.03,60 L 30.43,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 30,29 A 5,5 0 0 0 30,39 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 90,29 A 5,5 0 0 0 90,39 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 150,29 A 5,5 0 0 0 150,39 Z M 141.13,60 L 135.63,60 M 132.13,60 L 126.63,60 M 123.13,60 L 117.63,60 M 114.13,60 L 108.63,60 M 105.13,60 L 99.63,60 M 96.13,60 L 90.63,60 M 87.13,60 L 81.63,60 M 78.13,60 L 72.63,60 M 69.13,60 L 63.63,60 M 60.13,60 L 54.63,60 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 30,29 A 5,5 0 0 0 30,39 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 90,29 A 5,5 0 0 0 90,39 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 150,29 A 5,5 0 0 0 150,39 Z M 148.03,60 L 142.53,60 M 139.03,60 L 133.53,60 M 130.03,60 L 124.53,60 M 121.03,60 L 115.53,60 M 112.03,60 L 106.53,60 M 103.03,60 L 97.53,60 M 94.03,60 L 88.53,60 M 85.03,60 L 79.53,60 M 76.03,60 L 70.53,60 M 67.03,60 L 61.53,60 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 30,29 A 5,5 0 0 0 30,39 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 90,29 A 5,5 0 0 0 90,39 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 150,29 A 5,5 0 0 0 150,39 Z M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 195,38 M 210,29 A 5,5 0 0 0 210,39 Z M 201.13,60 L 195.63,60 M 192.13,60 L 186.63,60 M 183.13,60 L 177.63,60 M 174.13,60 L 168.63,60 M 165.13,60 L 159.63,60 M 156.13,60 L 150.63,60 M 147.13,60 L 141.63,60 M 138.13,60 L 132.63,60 M 129.13,60 L 123.63,60 M 120.13,60 L 114.63,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 30,29 A 5,5 0 0 0 30,39 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 90,29 A 5,5 0 0 0 90,39 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 150,29 A 5,5 0 0 0 150,39 Z M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 208.4,35 M 210,29 A 5,5 0 0 0 210,39 Z M 208.03,60 L 202.53,60 M 199.03,60 L 193.53,60 M 190.03,60 L 184.53,60 M 181.03,60 L 175.53,60 M 172.03,60 L 166.53,60 M 163.03,60 L 157.53,60 M 154.03,60 L 148.53,60 M 145.03,60 L 139.53,60 M 136.03,60 L 130.53,60 M 127.03,60 L 121.53,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 30,31 A 5,5 0 0 1 30,41 Z M 90,0 L 90,41 L 107,41 M 90,83 L 90,120 M 90,83 L 106,35.5 M 90,31 A 5,5 0 0 1 90,41 Z M 96.55,60 L 91.05,60 M 87.55,60 L 82.05,60 M 78.55,60 L 73.05,60 M 69.55,60 L 64.05,60 M 60.55,60 L 55.05,60 M 51.55,60 L 46.05,60 M 42.55,60 L 38.95,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 30,31 A 5,5 0 0 1 30,41 Z M 90,0 L 90,41 L 107,41 M 90,83 L 90,120 M 90,83 L 117,39.5 M 90,31 A 5,5 0 0 1 90,41 Z M 103.08,60 L 97.58,60 M 94.08,60 L 88.58,60 M 85.08,60 L 79.58,60 M 76.08,60 L 70.58,60 M 67.08,60 L 61.58,60 M 58.08,60 L 52.58,60 M 49.08,60 L 45.48,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 30,31 A 5,5 0 0 1 30,41 Z M 90,0 L 90,41 L 107,41 M 90,83 L 90,120 M 90,83 L 106,35.5 M 90,31 A 5,5 0 0 1 90,41 Z M 150,0 L 150,41 L 167,41 M 150,83 L 150,120 M 150,83 L 166,35.5 M 150,31 A 5,5 0 0 1 150,41 Z M 156.55,60 L 151.05,60 M 147.55,60 L 142.05,60 M 138.55,60 L 133.05,60 M 129.55,60 L 124.05,60 M 120.55,60 L 115.05,60 M 111.55,60 L 106.05,60 M 102.55,60 L 97.05,60 M 93.55,60 L 88.05,60 M 84.55,60 L 79.05,60 M 75.55,60 L 70.05,60 M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 30,31 A 5,5 0 0 1 30,41 Z M 90,0 L 90,41 L 107,41 M 90,83 L 90,120 M 90,83 L 117,39.5 M 90,31 A 5,5 0 0 1 90,41 Z M 150,0 L 150,41 L 167,41 M 150,83 L 150,120 M 150,83 L 177,39.5 M 150,31 A 5,5 0 0 1 150,41 Z M 163.08,60 L 157.58,60 M 154.08,60 L 148.58,60 M 145.08,60 L 139.58,60 M 136.08,60 L 130.58,60 M 127.08,60 L 121.58,60 M 118.08,60 L 112.58,60 M 109.08,60 L 103.58,60 M 100.08,60 L 94.58,60 M 91.08,60 L 85.58,60 M 82.08,60 L 76.58,60 M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 30,31 A 5,5 0 0 1 30,41 Z M 90,0 L 90,41 L 107,41 M 90,83 L 90,120 M 90,83 L 106,35.5 M 90,31 A 5,5 0 0 1 90,41 Z M 150,0 L 150,41 L 167,41 M 150,83 L 150,120 M 150,83 L 166,35.5 M 150,31 A 5,5 0 0 1 150,41 Z M 210,0 L 210,41 L 227,41 M 210,83 L 210,120 M 210,83 L 226,35.5 M 210,31 A 5,5 0 0 1 210,41 Z M 216.55,60 L 211.05,60 M 207.55,60 L 202.05,60 M 198.55,60 L 193.05,60 M 189.55,60 L 184.05,60 M 180.55,60 L 175.05,60 M 171.55,60 L 166.05,60 M 162.55,60 L 157.05,60 M 153.55,60 L 148.05,60 M 144.55,60 L 139.05,60 M 135.55,60 L 130.05,60 M 126.55,60 L 121.05,60 M 117.55,60 L 112.05,60 M 108.55,60 L 103.05,60 M 99.55,60 L 94.05,60 M 90.55,60 L 85.05,60 M 81.55,60 L 76.05,60 M 72.55,60 L 67.05,60 M 63.55,60 L 58.05,60 M 54.55,60 L 49.05,60 M 45.55,60 L 40.05,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 30,31 A 5,5 0 0 1 30,41 Z M 90,0 L 90,41 L 107,41 M 90,83 L 90,120 M 90,83 L 117,39.5 M 90,31 A 5,5 0 0 1 90,41 Z M 150,0 L 150,41 L 167,41 M 150,83 L 150,120 M 150,83 L 177,39.5 M 150,31 A 5,5 0 0 1 150,41 Z M 210,0 L 210,41 L 227,41 M 210,83 L 210,120 M 210,83 L 237,39.5 M 210,31 A 5,5 0 0 1 210,41 Z M 223.08,60 L 217.58,60 M 214.08,60 L 208.58,60 M 205.08,60 L 199.58,60 M 196.08,60 L 190.58,60 M 187.08,60 L 181.58,60 M 178.08,60 L 172.58,60 M 169.08,60 L 163.58,60 M 160.08,60 L 154.58,60 M 151.08,60 L 145.58,60 M 142.08,60 L 136.58,60 M 133.08,60 L 127.58,60 M 124.08,60 L 118.58,60 M 115.08,60 L 109.58,60 M 106.08,60 L 100.58,60 M 97.08,60 L 91.58,60 M 88.08,60 L 82.58,60 M 79.08,60 L 73.58,60 M 70.08,60 L 64.58,60 M 61.08,60 L 55.58,60 M 52.08,60 L 46.58,60',
        },
        styles: {},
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
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 49.3,60 L 43.8,60 M 40.3,60 L 34.8,60 M 31.3,60 L 25.8,60 M 22.3,60 L 20.5,60 M 20.5,50 L 20.5,70 M 20.5,50 A 10,10 0 0 0 20.5,70 Z',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 68.3,60 L 62.8,60 M 59.3,60 L 53.8,60 M 50.3,60 L 44.8,60 M 41.3,60 L 39.5,60 M 39.5,50 L 39.5,70 M 39.5,50 A 10,10 0 0 0 39.5,70 Z',
        },
        styles: {},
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
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5 M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60 M 39.55,60 L 37.75,60 M 37.75,50 L 37.75,70 M 37.75,50 A 10,10 0 0 0 37.75,70 Z',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5 M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60 M 46.08,60 L 44.28,60 M 44.28,50 L 44.28,70 M 44.28,50 A 10,10 0 0 0 44.28,70 Z',
        },
        styles: {},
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
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 24.13,60 L 22.33,60 M 22.33,50 L 22.33,70 M 22.33,50 A 10,10 0 0 0 22.33,70 Z',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 31.03,60 L 29.23,60 M 29.23,50 L 29.23,70 M 29.23,50 A 10,10 0 0 0 29.23,70 Z',
        },
        styles: {},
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
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.55,60 L 31.05,60 M 27.55,60 L 22.05,60 M 18.55,60 L 13.05,60 M 9.55,60 L 7.75,60 M 7.75,50 L 7.75,70 M 7.75,50 A 10,10 0 0 0 7.75,70 Z',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.08,60 L 37.58,60 M 34.08,60 L 28.58,60 M 25.08,60 L 19.58,60 M 16.08,60 L 14.28,60 M 14.28,50 L 14.28,70 M 14.28,50 A 10,10 0 0 0 14.28,70 Z',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 19.93,73.36 L 12.73,51.76 L 25.07,47.64 L 32.27,69.24 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.13,60 L 30.63,60 M 27.13,60 L 23.53,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 23.09,70.74 L 22.32,47.7 L 35.31,47.26 L 36.08,70.3 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.03,60 L 37.53,60 M 34.03,60 L 30.43,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 19.93,73.36 L 12.73,51.76 L 25.07,47.64 L 32.27,69.24 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37 M 79.93,73.36 L 72.73,51.76 L 85.07,47.64 L 92.27,69.24 Z M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.13,60 L 30.63,60 M 27.13,60 L 23.53,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 23.09,70.74 L 22.32,47.7 L 35.31,47.26 L 36.08,70.3 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37 M 83.09,70.74 L 82.32,47.7 L 95.31,47.26 L 96.08,70.3 Z M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.03,60 L 37.53,60 M 34.03,60 L 30.43,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 19.93,73.36 L 12.73,51.76 L 25.07,47.64 L 32.27,69.24 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37 M 79.93,73.36 L 72.73,51.76 L 85.07,47.64 L 92.27,69.24 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 144,37 L 156,37 M 139.93,73.36 L 132.73,51.76 L 145.07,47.64 L 152.27,69.24 Z M 141.13,60 L 135.63,60 M 132.13,60 L 126.63,60 M 123.13,60 L 117.63,60 M 114.13,60 L 108.63,60 M 105.13,60 L 99.63,60 M 96.13,60 L 90.63,60 M 87.13,60 L 81.63,60 M 78.13,60 L 72.63,60 M 69.13,60 L 63.63,60 M 60.13,60 L 54.63,60 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 23.09,70.74 L 22.32,47.7 L 35.31,47.26 L 36.08,70.3 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37 M 83.09,70.74 L 82.32,47.7 L 95.31,47.26 L 96.08,70.3 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 144,37 L 156,37 M 143.09,70.74 L 142.32,47.7 L 155.31,47.26 L 156.08,70.3 Z M 148.03,60 L 142.53,60 M 139.03,60 L 133.53,60 M 130.03,60 L 124.53,60 M 121.03,60 L 115.53,60 M 112.03,60 L 106.53,60 M 103.03,60 L 97.53,60 M 94.03,60 L 88.53,60 M 85.03,60 L 79.53,60 M 76.03,60 L 70.53,60 M 67.03,60 L 61.53,60 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 19.93,73.36 L 12.73,51.76 L 25.07,47.64 L 32.27,69.24 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37 M 79.93,73.36 L 72.73,51.76 L 85.07,47.64 L 92.27,69.24 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 144,37 L 156,37 M 139.93,73.36 L 132.73,51.76 L 145.07,47.64 L 152.27,69.24 Z M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 195,38 M 204,37 L 216,37 M 201.13,60 L 195.63,60 M 192.13,60 L 186.63,60 M 183.13,60 L 177.63,60 M 174.13,60 L 168.63,60 M 165.13,60 L 159.63,60 M 156.13,60 L 150.63,60 M 147.13,60 L 141.63,60 M 138.13,60 L 132.63,60 M 129.13,60 L 123.63,60 M 120.13,60 L 114.63,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 23.09,70.74 L 22.32,47.7 L 35.31,47.26 L 36.08,70.3 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37 M 83.09,70.74 L 82.32,47.7 L 95.31,47.26 L 96.08,70.3 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 144,37 L 156,37 M 143.09,70.74 L 142.32,47.7 L 155.31,47.26 L 156.08,70.3 Z M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 208.4,35 M 204,37 L 216,37 M 208.03,60 L 202.53,60 M 199.03,60 L 193.53,60 M 190.03,60 L 184.53,60 M 181.03,60 L 175.53,60 M 172.03,60 L 166.53,60 M 163.03,60 L 157.53,60 M 154.03,60 L 148.53,60 M 145.03,60 L 139.53,60 M 136.03,60 L 130.53,60 M 127.03,60 L 121.53,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 19.93,73.36 L 12.73,51.76 L 25.07,47.64 L 32.27,69.24 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37 M 79.93,73.36 L 72.73,51.76 L 85.07,47.64 L 92.27,69.24 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 144,37 L 156,37 M 139.93,73.36 L 132.73,51.76 L 145.07,47.64 L 152.27,69.24 Z M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 195,38 M 204,37 L 216,37 M 199.93,73.36 L 192.73,51.76 L 205.07,47.64 L 212.27,69.24 Z M 201.13,60 L 195.63,60 M 192.13,60 L 186.63,60 M 183.13,60 L 177.63,60 M 174.13,60 L 168.63,60 M 165.13,60 L 159.63,60 M 156.13,60 L 150.63,60 M 147.13,60 L 141.63,60 M 138.13,60 L 132.63,60 M 129.13,60 L 123.63,60 M 120.13,60 L 114.63,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 23.09,70.74 L 22.32,47.7 L 35.31,47.26 L 36.08,70.3 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37 M 83.09,70.74 L 82.32,47.7 L 95.31,47.26 L 96.08,70.3 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 144,37 L 156,37 M 143.09,70.74 L 142.32,47.7 L 155.31,47.26 L 156.08,70.3 Z M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 208.4,35 M 204,37 L 216,37 M 203.09,70.74 L 202.32,47.7 L 215.31,47.26 L 216.08,70.3 Z M 208.03,60 L 202.53,60 M 199.03,60 L 193.53,60 M 190.03,60 L 184.53,60 M 181.03,60 L 175.53,60 M 172.03,60 L 166.53,60 M 163.03,60 L 157.53,60 M 154.03,60 L 148.53,60 M 145.03,60 L 139.53,60 M 136.03,60 L 130.53,60 M 127.03,60 L 121.53,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60',
        },
        styles: {},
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
          d: 'M55.88 102.29C61.36 102.29 65.3 98.82 65.3 93.09V90.37H56.22V93.77H60.97C60.89 96.57 59.02 98.32 55.91 98.32C52.41 98.32 50.16 95.7 50.16 91.07C50.16 86.44 52.49 83.85 55.85 83.85C58.29 83.85 59.93 85.12 60.54 87.21H65.08C64.47 82.9 60.69 79.88 55.78 79.88C50.04 79.88 45.62 84.04 45.62 91.12C45.62 98.02 49.76 102.29 55.88 102.29Z M76.73 102.32C82.03 102.32 85.15 99.76 85.15 95.79C85.15 92.13 82.31 90.25 78.63 89.4L76.66 88.92C74.81 88.48 73.17 87.79 73.17 86.17C73.17 84.7 74.46 83.65 76.74 83.65C78.98 83.65 80.38 84.66 80.54 86.4H84.86C84.79 82.56 81.62 79.88 76.79 79.88C72.04 79.88 68.58 82.52 68.58 86.46C68.58 89.64 70.8 91.5 74.49 92.39L76.89 92.99C79.26 93.58 80.65 94.27 80.65 95.76C80.65 97.42 79.07 98.54 76.68 98.54C74.27 98.54 72.5 97.44 72.35 95.23H68C68.13 99.88 71.48 102.32 76.73 102.32Z M96.05 102.29C100.91 102.29 104.38 99.61 104.38 95.89C104.38 93.18 102.69 91.23 99.51 90.81V90.65C101.92 90.18 103.59 88.45 103.59 86C103.59 82.59 100.61 79.88 96.12 79.88C91.68 79.88 88.33 82.49 88.27 86.22H92.58C92.62 84.52 94.19 83.46 96.09 83.46C97.98 83.46 99.26 84.6 99.26 86.28C99.26 88.03 97.78 89.21 95.65 89.21H93.63V92.54H95.65C98.19 92.54 99.73 93.8 99.73 95.6C99.73 97.37 98.22 98.59 96.06 98.59C94 98.59 92.42 97.52 92.34 95.88H87.85C87.91 99.67 91.3 102.29 96.05 102.29Z M 109.64,92.17 L 110.32,91.38 L 110.99,90.63 L 111.63,89.94 L 112.26,89.32 L 112.85,88.8 L 113.4,88.38 L 113.9,88.08 L 114.34,87.89 L 114.72,87.78 L 115.06,87.75 L 115.4,87.78 L 115.78,87.89 L 116.22,88.08 L 116.72,88.38 L 117.27,88.8 L 117.87,89.32 L 118.49,89.94 L 119.14,90.63 L 119.8,91.38 L 120.48,92.17 L 121.18,92.98 L 121.9,93.78 L 122.63,94.57 L 123.39,95.32 L 124.17,96.01 L 125,96.64 L 125.88,97.17 L 126.82,97.59 L 127.82,97.86 L 128.86,97.95 L 129.9,97.86 L 130.9,97.59 L 131.84,97.17 L 132.72,96.64 L 133.55,96.01 L 134.34,95.32 L 135.09,94.57 L 135.83,93.78 L 136.54,92.98 L 137.24,92.17 L 134.28,89.63 L 133.6,90.42 L 132.94,91.17 L 132.29,91.86 L 131.67,92.48 L 131.07,93 L 130.52,93.42 L 130.02,93.72 L 129.58,93.91 L 129.2,94.02 L 128.86,94.05 L 128.52,94.02 L 128.14,93.91 L 127.7,93.72 L 127.2,93.42 L 126.65,93 L 126.06,92.48 L 125.43,91.86 L 124.79,91.17 L 124.12,90.42 L 123.44,89.63 L 122.74,88.82 L 122.03,88.02 L 121.29,87.23 L 120.54,86.48 L 119.75,85.79 L 118.92,85.16 L 118.04,84.63 L 117.1,84.21 L 116.1,83.94 L 115.06,83.85 L 114.02,83.94 L 113.02,84.21 L 112.08,84.63 L 111.2,85.16 L 110.37,85.79 L 109.59,86.48 L 108.83,87.23 L 108.1,88.02 L 107.38,88.82 L 106.68,89.63 Z',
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
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 54,37 L 66,37 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 24.13,60 L 22.33,60 M 31.33,50 L 22.33,50 L 22.33,70 L 13.33,70',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 54,37 L 66,37 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 31.03,60 L 29.23,60 M 38.23,50 L 29.23,50 L 29.23,70 L 20.23,70',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37 M 21.13,60 L 15.63,60 M 12.13,60 L 6.63,60 M 3.13,60 L -2.37,60 M -5.87,60 L -7.67,60 M 1.33,50 L -7.67,50 L -7.67,70 L -16.67,70 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.13,60 L 30.63,60 M 27.13,60 L 23.53,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37 M 28.03,60 L 22.53,60 M 19.03,60 L 13.53,60 M 10.03,60 L 4.53,60 M 1.03,60 L -0.77,60 M 8.23,50 L -0.77,50 L -0.77,70 L -9.77,70 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.03,60 L 37.53,60 M 34.03,60 L 30.43,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 144,37 L 156,37 M 21.13,60 L 15.63,60 M 12.13,60 L 6.63,60 M 3.13,60 L -2.37,60 M -5.87,60 L -7.67,60 M 1.33,50 L -7.67,50 L -7.67,70 L -16.67,70 M 141.13,60 L 135.63,60 M 132.13,60 L 126.63,60 M 123.13,60 L 117.63,60 M 114.13,60 L 108.63,60 M 105.13,60 L 99.63,60 M 96.13,60 L 90.63,60 M 87.13,60 L 81.63,60 M 78.13,60 L 72.63,60 M 69.13,60 L 63.63,60 M 60.13,60 L 54.63,60 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 144,37 L 156,37 M 28.03,60 L 22.53,60 M 19.03,60 L 13.53,60 M 10.03,60 L 4.53,60 M 1.03,60 L -0.77,60 M 8.23,50 L -0.77,50 L -0.77,70 L -9.77,70 M 148.03,60 L 142.53,60 M 139.03,60 L 133.53,60 M 130.03,60 L 124.53,60 M 121.03,60 L 115.53,60 M 112.03,60 L 106.53,60 M 103.03,60 L 97.53,60 M 94.03,60 L 88.53,60 M 85.03,60 L 79.53,60 M 76.03,60 L 70.53,60 M 67.03,60 L 61.53,60 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 24,37 L 36,37 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 84,37 L 96,37 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 144,37 L 156,37 M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 195,38 M 204,37 L 216,37 M 21.13,60 L 15.63,60 M 12.13,60 L 6.63,60 M 3.13,60 L -2.37,60 M -5.87,60 L -7.67,60 M 1.33,50 L -7.67,50 L -7.67,70 L -16.67,70 M 201.13,60 L 195.63,60 M 192.13,60 L 186.63,60 M 183.13,60 L 177.63,60 M 174.13,60 L 168.63,60 M 165.13,60 L 159.63,60 M 156.13,60 L 150.63,60 M 147.13,60 L 141.63,60 M 138.13,60 L 132.63,60 M 129.13,60 L 123.63,60 M 120.13,60 L 114.63,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 24,37 L 36,37 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 84,37 L 96,37 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 144,37 L 156,37 M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 208.4,35 M 204,37 L 216,37 M 28.03,60 L 22.53,60 M 19.03,60 L 13.53,60 M 10.03,60 L 4.53,60 M 1.03,60 L -0.77,60 M 8.23,50 L -0.77,50 L -0.77,70 L -9.77,70 M 208.03,60 L 202.53,60 M 199.03,60 L 193.53,60 M 190.03,60 L 184.53,60 M 181.03,60 L 175.53,60 M 172.03,60 L 166.53,60 M 163.03,60 L 157.53,60 M 154.03,60 L 148.53,60 M 145.03,60 L 139.53,60 M 136.03,60 L 130.53,60 M 127.03,60 L 121.53,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,36 M 30,84 L 30,120 M 6,60 A 24,24 0 1 0 54,60 A 24,24 0 1 0 6,60 M 13,43 L 47,77 M 47,43 L 13,77',
        },
        styles: {},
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
          d: 'M 30,0 L 30,36 M 30,84 L 30,120 M 6,60 A 24,24 0 1 0 54,60 A 24,24 0 1 0 6,60 M 13,43 L 47,77 M 47,43 L 13,77 M 56,64 L 60,64 L 60,56 L 68,56 L 68,64 L 72,64',
        },
        styles: {},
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
          d: 'M52.07 102H57.1V90.33C57.1 88.47 56.97 84.83 56.92 81.83C57.8 85.15 58.8 88.62 59.38 90.33L63.55 102H67.81L71.91 90.33C72.49 88.57 73.54 84.97 74.37 81.63C74.32 84.75 74.19 88.47 74.19 90.33V102H79.28V77.26H71.48L67.53 88.62C67.03 90.2 66.27 93.5 65.7 96.17C65.12 93.48 64.36 90.18 63.86 88.62L59.84 77.26H52.07Z M93.94 77.26H88.51L83.05 81.1V85.73L88.71 81.73H88.88V102H93.94Z M 100.56,90.86 L 101.34,89.97 L 102.09,89.12 L 102.82,88.33 L 103.53,87.63 L 104.2,87.04 L 104.83,86.57 L 105.39,86.23 L 105.89,86 L 106.32,85.89 L 106.71,85.85 L 107.09,85.89 L 107.53,86 L 108.02,86.23 L 108.59,86.57 L 109.22,87.04 L 109.89,87.63 L 110.59,88.33 L 111.33,89.12 L 112.08,89.97 L 112.85,90.86 L 113.64,91.78 L 114.45,92.69 L 115.28,93.58 L 116.14,94.43 L 117.04,95.22 L 117.97,95.92 L 118.97,96.53 L 120.04,97 L 121.17,97.3 L 122.35,97.41 L 123.52,97.3 L 124.66,97 L 125.72,96.53 L 126.72,95.92 L 127.66,95.22 L 128.55,94.43 L 129.41,93.58 L 130.24,92.69 L 131.05,91.78 L 131.84,90.86 L 128.49,87.98 L 127.72,88.87 L 126.97,89.72 L 126.23,90.51 L 125.53,91.21 L 124.86,91.8 L 124.23,92.27 L 123.66,92.61 L 123.17,92.84 L 122.73,92.95 L 122.35,92.99 L 121.96,92.95 L 121.53,92.84 L 121.03,92.61 L 120.47,92.27 L 119.84,91.8 L 119.17,91.21 L 118.46,90.51 L 117.73,89.72 L 116.98,88.87 L 116.2,87.98 L 115.41,87.06 L 114.6,86.15 L 113.77,85.26 L 112.91,84.41 L 112.02,83.62 L 111.08,82.92 L 110.08,82.31 L 109.02,81.84 L 107.88,81.54 L 106.71,81.43 L 105.53,81.54 L 104.4,81.84 L 103.33,82.31 L 102.33,82.92 L 101.4,83.62 L 100.5,84.41 L 99.64,85.26 L 98.81,86.15 L 98,87.06 L 97.21,87.98 Z',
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
          d: 'M48.43 102H53.46V90.33C53.46 88.47 53.33 84.83 53.28 81.83C54.16 85.15 55.15 88.62 55.73 90.33L59.9 102H64.17L68.27 90.33C68.85 88.57 69.9 84.97 70.73 81.63C70.68 84.75 70.54 88.47 70.54 90.33V102H75.64V77.26H67.84L63.89 88.62C63.39 90.2 62.62 93.5 62.06 96.17C61.48 93.48 60.71 90.18 60.22 88.62L56.2 77.26H48.43Z M88.8 102.33C94.32 102.33 98.25 99.29 98.25 95.08C98.25 92.01 96.33 89.8 92.72 89.32V89.13C95.46 88.6 97.35 86.64 97.35 83.87C97.35 80 93.97 76.93 88.89 76.93C83.86 76.93 80.06 79.89 79.99 84.12H84.87C84.92 82.19 86.7 80.98 88.85 80.98C91 80.98 92.44 82.28 92.44 84.19C92.44 86.16 90.76 87.51 88.36 87.51H86.07V91.28H88.36C91.23 91.28 92.97 92.7 92.97 94.75C92.97 96.75 91.26 98.13 88.82 98.13C86.48 98.13 84.69 96.92 84.6 95.06H79.51C79.57 99.36 83.43 102.33 88.8 102.33Z M 104.21,90.86 L 104.98,89.97 L 105.73,89.12 L 106.47,88.33 L 107.17,87.63 L 107.84,87.04 L 108.47,86.57 L 109.04,86.23 L 109.53,86 L 109.96,85.89 L 110.35,85.85 L 110.74,85.89 L 111.17,86 L 111.67,86.23 L 112.23,86.57 L 112.86,87.04 L 113.53,87.63 L 114.24,88.33 L 114.97,89.12 L 115.72,89.97 L 116.5,90.86 L 117.29,91.78 L 118.1,92.69 L 118.93,93.58 L 119.79,94.43 L 120.68,95.22 L 121.62,95.92 L 122.62,96.53 L 123.68,97 L 124.81,97.3 L 125.99,97.41 L 127.17,97.3 L 128.3,97 L 129.37,96.53 L 130.37,95.92 L 131.3,95.22 L 132.2,94.43 L 133.05,93.58 L 133.89,92.69 L 134.7,91.78 L 135.49,90.86 L 132.14,87.98 L 131.36,88.87 L 130.61,89.72 L 129.88,90.51 L 129.17,91.21 L 128.5,91.8 L 127.87,92.27 L 127.31,92.61 L 126.81,92.84 L 126.38,92.95 L 125.99,92.99 L 125.6,92.95 L 125.17,92.84 L 124.68,92.61 L 124.11,92.27 L 123.48,91.8 L 122.81,91.21 L 122.11,90.51 L 121.37,89.72 L 120.62,88.87 L 119.85,87.98 L 119.06,87.06 L 118.25,86.15 L 117.41,85.26 L 116.56,84.41 L 115.66,83.62 L 114.73,82.92 L 113.73,82.31 L 112.66,81.84 L 111.53,81.54 L 110.35,81.43 L 109.17,81.54 L 108.04,81.84 L 106.98,82.31 L 105.98,82.92 L 105.04,83.62 L 104.15,84.41 L 103.29,85.26 L 102.46,86.15 L 101.65,87.06 L 100.86,87.98 Z',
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
          d: 'M 60,0 L 60,37 M 60,83 L 45,38 M 55,32 L 65,42 M 65,32 L 55,42 M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 24.13,60 L 18.63,60 M 15.13,60 L 9.63,60 M 20,126 L 100,126 L 100,188 L 20,188 Z M 20,154 L 100,154 M 60,83 L 60,126 M 60,126 L 60,133 L 74,133 L 74,144 L 60,144 L 60,154 M 60,188 L 60,240 M 50,162 L 50,180 M 46,162 L 54,162 M 46,180 L 54,180 M 61,163 L 74,171 L 61,179 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M -6,156 L -6,161.5 M -6,165 L -6,170.5 M 19,140 L 13.5,140 M 10,140 L 4.5,140 M 1,140 L -4.5,140 M 19,171 L 13.5,171 M 10,171 L 4.5,171 M 1,171 L -4.5,171',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 58.4,35 M 55,32 L 65,42 M 65,32 L 55,42 M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 31.03,60 L 25.53,60 M 22.03,60 L 16.53,60 M 13.03,60 L 9,60 M 20,126 L 100,126 L 100,188 L 20,188 Z M 20,154 L 100,154 M 60,83 L 60,126 M 60,126 L 60,133 L 74,133 L 74,144 L 60,144 L 60,154 M 60,188 L 60,240 M 50,162 L 50,180 M 46,162 L 54,162 M 46,180 L 54,180 M 61,163 L 74,171 L 61,179 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M -6,156 L -6,161.5 M -6,165 L -6,170.5 M 19,140 L 13.5,140 M 10,140 L 4.5,140 M 1,140 L -4.5,140 M 19,171 L 13.5,171 M 10,171 L 4.5,171 M 1,171 L -4.5,171',
        },
        styles: {},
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
          d: 'M 60,0 L 60,37 M 60,83 L 45,38 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 105,38 M 115,32 L 125,42 M 125,32 L 115,42 M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60 M 21.13,60 L 15.63,60 M 12.13,60 L 9,60 M 20,126 L 160,126 L 160,188 L 20,188 Z M 20,154 L 160,154 M 60,83 L 60,126 M 60,126 L 60,133 L 74,133 L 74,144 L 60,144 L 60,154 M 60,188 L 60,240 M 50,162 L 50,180 M 46,162 L 54,162 M 46,180 L 54,180 M 61,163 L 74,171 L 61,179 M 120,83 L 120,126 M 120,126 L 120,133 L 134,133 L 134,144 L 120,144 L 120,154 M 120,188 L 120,240 M 110,162 L 110,180 M 106,162 L 114,162 M 106,180 L 114,180 M 121,163 L 134,171 L 121,179 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M -6,156 L -6,161.5 M -6,165 L -6,170.5 M 19,140 L 13.5,140 M 10,140 L 4.5,140 M 1,140 L -4.5,140 M 19,171 L 13.5,171 M 10,171 L 4.5,171 M 1,171 L -4.5,171',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 58.4,35 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 118.4,35 M 115,32 L 125,42 M 125,32 L 115,42 M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60 M 28.03,60 L 22.53,60 M 19.03,60 L 13.53,60 M 20,126 L 160,126 L 160,188 L 20,188 Z M 20,154 L 160,154 M 60,83 L 60,126 M 60,126 L 60,133 L 74,133 L 74,144 L 60,144 L 60,154 M 60,188 L 60,240 M 50,162 L 50,180 M 46,162 L 54,162 M 46,180 L 54,180 M 61,163 L 74,171 L 61,179 M 120,83 L 120,126 M 120,126 L 120,133 L 134,133 L 134,144 L 120,144 L 120,154 M 120,188 L 120,240 M 110,162 L 110,180 M 106,162 L 114,162 M 106,180 L 114,180 M 121,163 L 134,171 L 121,179 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M -6,156 L -6,161.5 M -6,165 L -6,170.5 M 19,140 L 13.5,140 M 10,140 L 4.5,140 M 1,140 L -4.5,140 M 19,171 L 13.5,171 M 10,171 L 4.5,171 M 1,171 L -4.5,171',
        },
        styles: {},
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
          d: 'M 60,0 L 60,37 M 60,83 L 45,38 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 105,38 M 115,32 L 125,42 M 125,32 L 115,42 M 180,0 L 180,37 M 180,83 L 165,38 M 175,32 L 185,42 M 185,32 L 175,42 M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 171.13,60 L 165.63,60 M 162.13,60 L 156.63,60 M 153.13,60 L 147.63,60 M 144.13,60 L 138.63,60 M 135.13,60 L 129.63,60 M 126.13,60 L 120.63,60 M 117.13,60 L 111.63,60 M 108.13,60 L 102.63,60 M 99.13,60 L 93.63,60 M 90.13,60 L 84.63,60 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.13,60 L 30.63,60 M 27.13,60 L 21.63,60 M 18.13,60 L 12.63,60 M 20,126 L 220,126 L 220,188 L 20,188 Z M 20,154 L 220,154 M 60,83 L 60,126 M 60,126 L 60,133 L 74,133 L 74,144 L 60,144 L 60,154 M 60,188 L 60,240 M 50,162 L 50,180 M 46,162 L 54,162 M 46,180 L 54,180 M 61,163 L 74,171 L 61,179 M 120,83 L 120,126 M 120,126 L 120,133 L 134,133 L 134,144 L 120,144 L 120,154 M 120,188 L 120,240 M 110,162 L 110,180 M 106,162 L 114,162 M 106,180 L 114,180 M 121,163 L 134,171 L 121,179 M 180,83 L 180,126 M 180,126 L 180,133 L 194,133 L 194,144 L 180,144 L 180,154 M 180,188 L 180,240 M 170,162 L 170,180 M 166,162 L 174,162 M 166,180 L 174,180 M 181,163 L 194,171 L 181,179 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M -6,156 L -6,161.5 M -6,165 L -6,170.5 M 19,140 L 13.5,140 M 10,140 L 4.5,140 M 1,140 L -4.5,140 M 19,171 L 13.5,171 M 10,171 L 4.5,171 M 1,171 L -4.5,171',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 58.4,35 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 118.4,35 M 115,32 L 125,42 M 125,32 L 115,42 M 180,0 L 180,37 M 180,83 L 178.4,35 M 175,32 L 185,42 M 185,32 L 175,42 M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 178.03,60 L 172.53,60 M 169.03,60 L 163.53,60 M 160.03,60 L 154.53,60 M 151.03,60 L 145.53,60 M 142.03,60 L 136.53,60 M 133.03,60 L 127.53,60 M 124.03,60 L 118.53,60 M 115.03,60 L 109.53,60 M 106.03,60 L 100.53,60 M 97.03,60 L 91.53,60 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.03,60 L 37.53,60 M 34.03,60 L 28.53,60 M 25.03,60 L 19.53,60 M 16.03,60 L 10.53,60 M 20,126 L 220,126 L 220,188 L 20,188 Z M 20,154 L 220,154 M 60,83 L 60,126 M 60,126 L 60,133 L 74,133 L 74,144 L 60,144 L 60,154 M 60,188 L 60,240 M 50,162 L 50,180 M 46,162 L 54,162 M 46,180 L 54,180 M 61,163 L 74,171 L 61,179 M 120,83 L 120,126 M 120,126 L 120,133 L 134,133 L 134,144 L 120,144 L 120,154 M 120,188 L 120,240 M 110,162 L 110,180 M 106,162 L 114,162 M 106,180 L 114,180 M 121,163 L 134,171 L 121,179 M 180,83 L 180,126 M 180,126 L 180,133 L 194,133 L 194,144 L 180,144 L 180,154 M 180,188 L 180,240 M 170,162 L 170,180 M 166,162 L 174,162 M 166,180 L 174,180 M 181,163 L 194,171 L 181,179 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M -6,156 L -6,161.5 M -6,165 L -6,170.5 M 19,140 L 13.5,140 M 10,140 L 4.5,140 M 1,140 L -4.5,140 M 19,171 L 13.5,171 M 10,171 L 4.5,171 M 1,171 L -4.5,171',
        },
        styles: {},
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
          d: 'M 60,0 L 60,37 M 60,83 L 45,38 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 105,38 M 115,32 L 125,42 M 125,32 L 115,42 M 180,0 L 180,37 M 180,83 L 165,38 M 175,32 L 185,42 M 185,32 L 175,42 M 240,0 L 240,37 M 240,83 L 225,38 M 235,32 L 245,42 M 245,32 L 235,42 M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 231.13,60 L 225.63,60 M 222.13,60 L 216.63,60 M 213.13,60 L 207.63,60 M 204.13,60 L 198.63,60 M 195.13,60 L 189.63,60 M 186.13,60 L 180.63,60 M 177.13,60 L 171.63,60 M 168.13,60 L 162.63,60 M 159.13,60 L 153.63,60 M 150.13,60 L 144.63,60 M 141.13,60 L 135.63,60 M 132.13,60 L 126.63,60 M 123.13,60 L 117.63,60 M 114.13,60 L 108.63,60 M 105.13,60 L 99.63,60 M 96.13,60 L 90.63,60 M 87.13,60 L 81.63,60 M 78.13,60 L 72.63,60 M 69.13,60 L 63.63,60 M 60.13,60 L 54.63,60 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 24.13,60 L 18.63,60 M 15.13,60 L 9.63,60 M 20,126 L 280,126 L 280,188 L 20,188 Z M 20,154 L 280,154 M 60,83 L 60,126 M 60,126 L 60,133 L 74,133 L 74,144 L 60,144 L 60,154 M 60,188 L 60,240 M 50,162 L 50,180 M 46,162 L 54,162 M 46,180 L 54,180 M 61,163 L 74,171 L 61,179 M 120,83 L 120,126 M 120,126 L 120,133 L 134,133 L 134,144 L 120,144 L 120,154 M 120,188 L 120,240 M 110,162 L 110,180 M 106,162 L 114,162 M 106,180 L 114,180 M 121,163 L 134,171 L 121,179 M 180,83 L 180,126 M 180,126 L 180,133 L 194,133 L 194,144 L 180,144 L 180,154 M 180,188 L 180,240 M 170,162 L 170,180 M 166,162 L 174,162 M 166,180 L 174,180 M 181,163 L 194,171 L 181,179 M 240,83 L 240,126 M 240,126 L 240,133 L 254,133 L 254,144 L 240,144 L 240,154 M 240,188 L 240,240 M 230,162 L 230,180 M 226,162 L 234,162 M 226,180 L 234,180 M 241,163 L 254,171 L 241,179 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M -6,156 L -6,161.5 M -6,165 L -6,170.5 M 19,140 L 13.5,140 M 10,140 L 4.5,140 M 1,140 L -4.5,140 M 19,171 L 13.5,171 M 10,171 L 4.5,171 M 1,171 L -4.5,171',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 58.4,35 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 118.4,35 M 115,32 L 125,42 M 125,32 L 115,42 M 180,0 L 180,37 M 180,83 L 178.4,35 M 175,32 L 185,42 M 185,32 L 175,42 M 240,0 L 240,37 M 240,83 L 238.4,35 M 235,32 L 245,42 M 245,32 L 235,42 M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 238.03,60 L 232.53,60 M 229.03,60 L 223.53,60 M 220.03,60 L 214.53,60 M 211.03,60 L 205.53,60 M 202.03,60 L 196.53,60 M 193.03,60 L 187.53,60 M 184.03,60 L 178.53,60 M 175.03,60 L 169.53,60 M 166.03,60 L 160.53,60 M 157.03,60 L 151.53,60 M 148.03,60 L 142.53,60 M 139.03,60 L 133.53,60 M 130.03,60 L 124.53,60 M 121.03,60 L 115.53,60 M 112.03,60 L 106.53,60 M 103.03,60 L 97.53,60 M 94.03,60 L 88.53,60 M 85.03,60 L 79.53,60 M 76.03,60 L 70.53,60 M 67.03,60 L 61.53,60 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 31.03,60 L 25.53,60 M 22.03,60 L 16.53,60 M 13.03,60 L 9,60 M 20,126 L 280,126 L 280,188 L 20,188 Z M 20,154 L 280,154 M 60,83 L 60,126 M 60,126 L 60,133 L 74,133 L 74,144 L 60,144 L 60,154 M 60,188 L 60,240 M 50,162 L 50,180 M 46,162 L 54,162 M 46,180 L 54,180 M 61,163 L 74,171 L 61,179 M 120,83 L 120,126 M 120,126 L 120,133 L 134,133 L 134,144 L 120,144 L 120,154 M 120,188 L 120,240 M 110,162 L 110,180 M 106,162 L 114,162 M 106,180 L 114,180 M 121,163 L 134,171 L 121,179 M 180,83 L 180,126 M 180,126 L 180,133 L 194,133 L 194,144 L 180,144 L 180,154 M 180,188 L 180,240 M 170,162 L 170,180 M 166,162 L 174,162 M 166,180 L 174,180 M 181,163 L 194,171 L 181,179 M 240,83 L 240,126 M 240,126 L 240,133 L 254,133 L 254,144 L 240,144 L 240,154 M 240,188 L 240,240 M 230,162 L 230,180 M 226,162 L 234,162 M 226,180 L 234,180 M 241,163 L 254,171 L 241,179 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M -6,156 L -6,161.5 M -6,165 L -6,170.5 M 19,140 L 13.5,140 M 10,140 L 4.5,140 M 1,140 L -4.5,140 M 19,171 L 13.5,171 M 10,171 L 4.5,171 M 1,171 L -4.5,171',
        },
        styles: {},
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
          d: 'M50.88 88H55.61V77.02C55.61 75.27 55.48 71.84 55.44 69.02C56.27 72.14 57.2 75.41 57.75 77.02L61.67 88H65.69L69.55 77.02C70.09 75.36 71.08 71.97 71.86 68.83C71.81 71.77 71.69 75.27 71.69 77.02V88H76.48V64.72H69.14L65.42 75.41C64.95 76.89 64.23 80 63.7 82.52C63.16 79.98 62.44 76.88 61.97 75.41L58.19 64.72H50.88Z M88.88 88.31C94.06 88.31 97.77 85.45 97.77 81.48C97.77 78.59 95.95 76.52 92.56 76.06V75.89C95.14 75.39 96.92 73.55 96.92 70.94C96.92 67.3 93.73 64.41 88.95 64.41C84.22 64.41 80.64 67.19 80.58 71.17H85.17C85.22 69.36 86.89 68.22 88.92 68.22C90.94 68.22 92.3 69.44 92.3 71.23C92.3 73.09 90.72 74.36 88.45 74.36H86.3V77.91H88.45C91.16 77.91 92.8 79.25 92.8 81.17C92.8 83.06 91.19 84.36 88.89 84.36C86.69 84.36 85 83.22 84.92 81.47H80.12C80.19 85.52 83.81 88.31 88.88 88.31Z M 103.37,77.52 L 104.1,76.68 L 104.81,75.88 L 105.5,75.14 L 106.16,74.48 L 106.79,73.92 L 107.38,73.48 L 107.92,73.15 L 108.38,72.94 L 108.79,72.83 L 109.15,72.8 L 109.52,72.83 L 109.92,72.94 L 110.39,73.15 L 110.93,73.48 L 111.51,73.92 L 112.15,74.48 L 112.81,75.14 L 113.5,75.88 L 114.21,76.68 L 114.94,77.52 L 115.68,78.38 L 116.44,79.24 L 117.23,80.08 L 118.03,80.87 L 118.87,81.61 L 119.76,82.28 L 120.7,82.85 L 121.7,83.29 L 122.77,83.58 L 123.87,83.68 L 124.98,83.58 L 126.05,83.29 L 127.05,82.85 L 127.99,82.28 L 128.87,81.61 L 129.71,80.87 L 130.52,80.08 L 131.3,79.24 L 132.07,78.38 L 132.81,77.52 L 129.66,74.8 L 128.93,75.64 L 128.22,76.44 L 127.53,77.18 L 126.87,77.84 L 126.23,78.4 L 125.65,78.84 L 125.11,79.17 L 124.64,79.38 L 124.24,79.49 L 123.87,79.52 L 123.51,79.49 L 123.1,79.38 L 122.64,79.17 L 122.1,78.84 L 121.51,78.4 L 120.88,77.84 L 120.22,77.18 L 119.53,76.44 L 118.82,75.64 L 118.09,74.8 L 117.35,73.94 L 116.58,73.08 L 115.8,72.24 L 114.99,71.45 L 114.15,70.71 L 113.27,70.04 L 112.33,69.47 L 111.33,69.03 L 110.26,68.74 L 109.15,68.64 L 108.05,68.74 L 106.98,69.03 L 105.98,69.47 L 105.04,70.04 L 104.15,70.71 L 103.31,71.45 L 102.51,72.24 L 101.72,73.08 L 100.96,73.94 L 100.22,74.8 Z M48.3 112C52.51 112 55.04 109.4 55.04 105.08C55.04 100.77 52.51 98.18 48.35 98.18H43.44V112ZM46.27 109.56V100.62H48.18C50.83 100.62 52.22 101.99 52.22 105.08C52.22 108.19 50.83 109.56 48.16 109.56Z M59.99 112.2C61.52 112.2 62.53 111.53 63.03 110.56H63.12V112H65.75V105.01C65.75 102.5 63.58 101.5 61.36 101.5C59.04 101.5 57.37 102.53 56.84 104.33L59.39 104.75C59.61 104.09 60.27 103.56 61.35 103.56C62.39 103.56 62.97 104.06 62.97 104.94V104.99C62.97 105.66 62.24 105.74 60.46 105.91C58.42 106.11 56.54 106.78 56.54 109.1C56.54 111.15 58.02 112.2 59.99 112.2ZM60.78 110.25C59.86 110.25 59.21 109.83 59.21 109.02C59.21 108.19 59.9 107.79 60.93 107.64C61.54 107.56 62.65 107.41 62.99 107.17V108.29C62.99 109.38 62.08 110.25 60.78 110.25Z M70.91 106C70.91 104.62 71.74 103.83 72.93 103.83C74.09 103.83 74.8 104.6 74.8 105.89V112H77.59V105.4C77.59 102.97 76.17 101.5 74.02 101.5C72.48 101.5 71.46 102.26 70.86 103.61V98.18H68.13V112H70.91Z M82.74 98.18H79.96V112H82.74Z M88 112.2C89.53 112.2 90.53 111.53 91.03 110.56H91.13V112H93.76V105.01C93.76 102.5 91.59 101.5 89.36 101.5C87.05 101.5 85.38 102.53 84.85 104.33L87.4 104.75C87.62 104.09 88.28 103.56 89.36 103.56C90.39 103.56 90.98 104.06 90.98 104.94V104.99C90.98 105.66 90.25 105.74 88.46 105.91C86.42 106.11 84.55 106.78 84.55 109.1C84.55 111.15 86.02 112.2 88 112.2ZM88.79 110.25C87.87 110.25 87.22 109.83 87.22 109.02C87.22 108.19 87.91 107.79 88.94 107.64C89.55 107.56 90.65 107.41 91 107.17V108.29C91 109.38 90.09 110.25 88.79 110.25Z M98.92 106C98.92 104.62 99.75 103.83 100.93 103.83C102.1 103.83 102.81 104.6 102.81 105.89V112H105.59V105.4C105.59 102.97 104.18 101.5 102.03 101.5C100.43 101.5 99.38 102.32 98.8 103.77L98.76 101.63H96.14V112H98.92Z M111.76 112.18C113.45 112.18 114.31 111.17 114.69 110.34H114.83V112H117.57V98.18H114.78V103.37H114.69C114.32 102.55 113.5 101.5 111.74 101.5C109.44 101.5 107.53 103.29 107.53 106.83C107.53 110.28 109.37 112.18 111.76 112.18ZM112.61 109.94C111.17 109.94 110.39 108.65 110.39 106.82C110.39 105 111.15 103.72 112.61 103.72C114.04 103.72 114.84 104.94 114.84 106.82C114.84 108.7 114.03 109.94 112.61 109.94Z M124.63 112.2C127.04 112.2 128.69 111.08 129.2 109.36L126.68 108.88C126.38 109.68 125.65 110.11 124.67 110.11C123.27 110.11 122.33 109.24 122.26 107.54H129.36V106.76C129.36 103.21 127.2 101.5 124.49 101.5C121.45 101.5 119.51 103.67 119.51 106.87C119.51 110.14 121.45 112.2 124.63 112.2ZM122.28 105.79C122.39 104.51 123.19 103.59 124.52 103.59C125.81 103.59 126.54 104.44 126.68 105.79Z M131.26 112H134.04V106.1C134.04 104.81 134.98 103.93 136.26 103.93C136.67 103.93 137.22 103.99 137.47 104.07V101.58C137.22 101.53 136.86 101.49 136.57 101.49C135.4 101.49 134.44 102.16 134.06 103.44H133.95V101.63H131.26Z',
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
          d: 'M50.88 88H55.61V77.02C55.61 75.27 55.48 71.84 55.44 69.02C56.27 72.14 57.2 75.41 57.75 77.02L61.67 88H65.69L69.55 77.02C70.09 75.36 71.08 71.97 71.86 68.83C71.81 71.77 71.69 75.27 71.69 77.02V88H76.48V64.72H69.14L65.42 75.41C64.95 76.89 64.23 80 63.7 82.52C63.16 79.98 62.44 76.88 61.97 75.41L58.19 64.72H50.88Z M88.88 88.31C94.06 88.31 97.77 85.45 97.77 81.48C97.77 78.59 95.95 76.52 92.56 76.06V75.89C95.14 75.39 96.92 73.55 96.92 70.94C96.92 67.3 93.73 64.41 88.95 64.41C84.22 64.41 80.64 67.19 80.58 71.17H85.17C85.22 69.36 86.89 68.22 88.92 68.22C90.94 68.22 92.3 69.44 92.3 71.23C92.3 73.09 90.72 74.36 88.45 74.36H86.3V77.91H88.45C91.16 77.91 92.8 79.25 92.8 81.17C92.8 83.06 91.19 84.36 88.89 84.36C86.69 84.36 85 83.22 84.92 81.47H80.12C80.19 85.52 83.81 88.31 88.88 88.31Z M 103.37,77.52 L 104.1,76.68 L 104.81,75.88 L 105.5,75.14 L 106.16,74.48 L 106.79,73.92 L 107.38,73.48 L 107.92,73.15 L 108.38,72.94 L 108.79,72.83 L 109.15,72.8 L 109.52,72.83 L 109.92,72.94 L 110.39,73.15 L 110.93,73.48 L 111.51,73.92 L 112.15,74.48 L 112.81,75.14 L 113.5,75.88 L 114.21,76.68 L 114.94,77.52 L 115.68,78.38 L 116.44,79.24 L 117.23,80.08 L 118.03,80.87 L 118.87,81.61 L 119.76,82.28 L 120.7,82.85 L 121.7,83.29 L 122.77,83.58 L 123.87,83.68 L 124.98,83.58 L 126.05,83.29 L 127.05,82.85 L 127.99,82.28 L 128.87,81.61 L 129.71,80.87 L 130.52,80.08 L 131.3,79.24 L 132.07,78.38 L 132.81,77.52 L 129.66,74.8 L 128.93,75.64 L 128.22,76.44 L 127.53,77.18 L 126.87,77.84 L 126.23,78.4 L 125.65,78.84 L 125.11,79.17 L 124.64,79.38 L 124.24,79.49 L 123.87,79.52 L 123.51,79.49 L 123.1,79.38 L 122.64,79.17 L 122.1,78.84 L 121.51,78.4 L 120.88,77.84 L 120.22,77.18 L 119.53,76.44 L 118.82,75.64 L 118.09,74.8 L 117.35,73.94 L 116.58,73.08 L 115.8,72.24 L 114.99,71.45 L 114.15,70.71 L 113.27,70.04 L 112.33,69.47 L 111.33,69.03 L 110.26,68.74 L 109.15,68.64 L 108.05,68.74 L 106.98,69.03 L 105.98,69.47 L 105.04,70.04 L 104.15,70.71 L 103.31,71.45 L 102.51,72.24 L 101.72,73.08 L 100.96,73.94 L 100.22,74.8 Z M49.46 112.2C52.82 112.2 54.79 110.58 54.79 108.07C54.79 105.75 52.99 104.56 50.66 104.02L49.41 103.72C48.24 103.44 47.2 103 47.2 101.97C47.2 101.04 48.02 100.38 49.47 100.38C50.89 100.38 51.77 101.02 51.87 102.12H54.61C54.56 99.69 52.56 97.99 49.5 97.99C46.49 97.99 44.3 99.66 44.3 102.16C44.3 104.17 45.7 105.35 48.04 105.91L49.56 106.29C51.06 106.67 51.94 107.1 51.94 108.05C51.94 109.1 50.94 109.81 49.43 109.81C47.9 109.81 46.78 109.11 46.68 107.71H43.93C44.01 110.65 46.14 112.2 49.46 112.2Z M61.92 101.63H59.98V99.16H57.2V101.63H55.77V103.75H57.2V109.21C57.2 111.11 58.33 112.15 60.41 112.15C60.96 112.15 61.58 112.08 62.21 111.9L61.81 109.81C61.6 109.87 61.14 109.93 60.92 109.93C60.25 109.93 59.98 109.62 59.98 108.97V103.75H61.92Z M66.62 112.2C68.15 112.2 69.15 111.53 69.65 110.56H69.75V112H72.38V105.01C72.38 102.5 70.21 101.5 67.98 101.5C65.67 101.5 64 102.53 63.47 104.33L66.02 104.75C66.24 104.09 66.9 103.56 67.98 103.56C69.01 103.56 69.6 104.06 69.6 104.94V104.99C69.6 105.66 68.87 105.74 67.08 105.91C65.04 106.11 63.17 106.78 63.17 109.1C63.17 111.15 64.65 112.2 66.62 112.2ZM67.41 110.25C66.49 110.25 65.84 109.83 65.84 109.02C65.84 108.19 66.53 107.79 67.56 107.64C68.17 107.56 69.27 107.41 69.62 107.17V108.29C69.62 109.38 68.71 110.25 67.41 110.25Z M74.76 112H77.54V106.1C77.54 104.81 78.48 103.93 79.76 103.93C80.17 103.93 80.71 103.99 80.96 104.07V101.58C80.71 101.53 80.35 101.49 80.06 101.49C78.9 101.49 77.94 102.16 77.56 103.44H77.45V101.63H74.76Z M88.43 97.53H86.02L81.57 114.08H83.98Z M94.8 112C99 112 101.53 109.4 101.53 105.08C101.53 100.77 99 98.18 94.84 98.18H89.94V112ZM92.76 109.56V100.62H94.68C97.32 100.62 98.71 101.99 98.71 105.08C98.71 108.19 97.32 109.56 94.66 109.56Z M108.28 112.2C110.69 112.2 112.34 111.08 112.85 109.36L110.33 108.88C110.03 109.68 109.3 110.11 108.32 110.11C106.92 110.11 105.98 109.24 105.91 107.54H113.01V106.76C113.01 103.21 110.85 101.5 108.14 101.5C105.1 101.5 103.16 103.67 103.16 106.87C103.16 110.14 105.1 112.2 108.28 112.2ZM105.93 105.79C106.04 104.51 106.84 103.59 108.17 103.59C109.45 103.59 110.19 104.44 110.33 105.79Z M117.69 98.18H114.91V112H117.69Z M125.21 101.63H123.27V99.16H120.49V101.63H119.06V103.75H120.49V109.21C120.49 111.11 121.62 112.15 123.7 112.15C124.25 112.15 124.87 112.08 125.5 111.9L125.1 109.81C124.89 109.87 124.43 109.93 124.21 109.93C123.54 109.93 123.27 109.62 123.27 108.97V103.75H125.21Z M129.91 112.2C131.44 112.2 132.44 111.53 132.94 110.56H133.04V112H135.67V105.01C135.67 102.5 133.5 101.5 131.27 101.5C128.96 101.5 127.29 102.53 126.76 104.33L129.31 104.75C129.53 104.09 130.19 103.56 131.27 103.56C132.3 103.56 132.89 104.06 132.89 104.94V104.99C132.89 105.66 132.16 105.74 130.38 105.91C128.33 106.11 126.46 106.78 126.46 109.1C126.46 111.15 127.94 112.2 129.91 112.2ZM130.7 110.25C129.78 110.25 129.13 109.83 129.13 109.02C129.13 108.19 129.82 107.79 130.85 107.64C131.46 107.56 132.56 107.41 132.91 107.17V108.29C132.91 109.38 132 110.25 130.7 110.25Z',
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
          d: 'M50.88 88H55.61V77.02C55.61 75.27 55.48 71.84 55.44 69.02C56.27 72.14 57.2 75.41 57.75 77.02L61.67 88H65.69L69.55 77.02C70.09 75.36 71.08 71.97 71.86 68.83C71.81 71.77 71.69 75.27 71.69 77.02V88H76.48V64.72H69.14L65.42 75.41C64.95 76.89 64.23 80 63.7 82.52C63.16 79.98 62.44 76.88 61.97 75.41L58.19 64.72H50.88Z M88.88 88.31C94.06 88.31 97.77 85.45 97.77 81.48C97.77 78.59 95.95 76.52 92.56 76.06V75.89C95.14 75.39 96.92 73.55 96.92 70.94C96.92 67.3 93.73 64.41 88.95 64.41C84.22 64.41 80.64 67.19 80.58 71.17H85.17C85.22 69.36 86.89 68.22 88.92 68.22C90.94 68.22 92.3 69.44 92.3 71.23C92.3 73.09 90.72 74.36 88.45 74.36H86.3V77.91H88.45C91.16 77.91 92.8 79.25 92.8 81.17C92.8 83.06 91.19 84.36 88.89 84.36C86.69 84.36 85 83.22 84.92 81.47H80.12C80.19 85.52 83.81 88.31 88.88 88.31Z M 103.37,77.52 L 104.1,76.68 L 104.81,75.88 L 105.5,75.14 L 106.16,74.48 L 106.79,73.92 L 107.38,73.48 L 107.92,73.15 L 108.38,72.94 L 108.79,72.83 L 109.15,72.8 L 109.52,72.83 L 109.92,72.94 L 110.39,73.15 L 110.93,73.48 L 111.51,73.92 L 112.15,74.48 L 112.81,75.14 L 113.5,75.88 L 114.21,76.68 L 114.94,77.52 L 115.68,78.38 L 116.44,79.24 L 117.23,80.08 L 118.03,80.87 L 118.87,81.61 L 119.76,82.28 L 120.7,82.85 L 121.7,83.29 L 122.77,83.58 L 123.87,83.68 L 124.98,83.58 L 126.05,83.29 L 127.05,82.85 L 127.99,82.28 L 128.87,81.61 L 129.71,80.87 L 130.52,80.08 L 131.3,79.24 L 132.07,78.38 L 132.81,77.52 L 129.66,74.8 L 128.93,75.64 L 128.22,76.44 L 127.53,77.18 L 126.87,77.84 L 126.23,78.4 L 125.65,78.84 L 125.11,79.17 L 124.64,79.38 L 124.24,79.49 L 123.87,79.52 L 123.51,79.49 L 123.1,79.38 L 122.64,79.17 L 122.1,78.84 L 121.51,78.4 L 120.88,77.84 L 120.22,77.18 L 119.53,76.44 L 118.82,75.64 L 118.09,74.8 L 117.35,73.94 L 116.58,73.08 L 115.8,72.24 L 114.99,71.45 L 114.15,70.71 L 113.27,70.04 L 112.33,69.47 L 111.33,69.03 L 110.26,68.74 L 109.15,68.64 L 108.05,68.74 L 106.98,69.03 L 105.98,69.47 L 105.04,70.04 L 104.15,70.71 L 103.31,71.45 L 102.51,72.24 L 101.72,73.08 L 100.96,73.94 L 100.22,74.8 Z M33.37 100.52H37.6V112H40.44V100.52H44.66V98.18H33.37Z M48.7 112H51.53L52.68 108C52.93 107.13 53.17 105.94 53.41 104.85C53.66 105.93 53.9 107.12 54.16 108L55.31 112H58.14L61.22 101.63H58.26L57.36 105.46C57.09 106.64 56.8 107.95 56.53 109.48C56.24 107.94 55.9 106.63 55.64 105.46L54.71 101.63H52.15L51.21 105.46C50.93 106.64 50.59 107.96 50.31 109.47C50.03 107.93 49.71 106.62 49.46 105.46L48.56 101.63H45.64Z M67.33 112.2C70.45 112.2 72.41 110.05 72.41 106.86C72.41 103.65 70.45 101.5 67.33 101.5C64.2 101.5 62.26 103.65 62.26 106.86C62.26 110.05 64.2 112.2 67.33 112.2ZM67.33 110.01C65.85 110.01 65.09 108.66 65.09 106.85C65.09 105.01 65.85 103.69 67.33 103.69C68.82 103.69 69.58 105.02 69.58 106.85C69.58 108.66 68.82 110.01 67.33 110.01Z M83.97 112.2C87.33 112.2 89.31 110.58 89.31 108.07C89.31 105.75 87.51 104.56 85.18 104.02L83.93 103.72C82.76 103.44 81.72 103 81.72 101.97C81.72 101.04 82.54 100.38 83.98 100.38C85.4 100.38 86.28 101.02 86.39 102.12H89.12C89.08 99.69 87.07 97.99 84.01 97.99C81.01 97.99 78.82 99.66 78.82 102.16C78.82 104.17 80.22 105.35 82.55 105.91L84.08 106.29C85.58 106.67 86.46 107.1 86.46 108.05C86.46 109.1 85.46 109.81 83.95 109.81C82.42 109.81 81.29 109.11 81.2 107.71H78.45C78.53 110.65 80.65 112.2 83.97 112.2Z M91.28 115.88H94.07V110.34H94.15C94.54 111.17 95.39 112.18 97.09 112.18C99.49 112.18 101.31 110.28 101.31 106.83C101.31 103.29 99.41 101.5 97.11 101.5C95.35 101.5 94.53 102.55 94.15 103.37H94.02V101.63H91.28ZM96.24 109.94C94.82 109.94 94 108.7 94 106.82C94 104.94 94.81 103.72 96.24 103.72C97.7 103.72 98.47 105 98.47 106.82C98.47 108.65 97.69 109.94 96.24 109.94Z M107.95 112.2C110.36 112.2 112.01 111.08 112.52 109.36L110 108.88C109.7 109.68 108.97 110.11 107.99 110.11C106.59 110.11 105.65 109.24 105.58 107.54H112.68V106.76C112.68 103.21 110.52 101.5 107.81 101.5C104.77 101.5 102.83 103.67 102.83 106.87C102.83 110.14 104.77 112.2 107.95 112.2ZM105.6 105.79C105.71 104.51 106.51 103.59 107.84 103.59C109.13 103.59 109.86 104.44 110 105.79Z M119.27 112.2C121.68 112.2 123.33 111.08 123.84 109.36L121.32 108.88C121.02 109.68 120.29 110.11 119.31 110.11C117.91 110.11 116.96 109.24 116.9 107.54H124V106.76C124 103.21 121.84 101.5 119.13 101.5C116.09 101.5 114.14 103.67 114.14 106.87C114.14 110.14 116.09 112.2 119.27 112.2ZM116.92 105.79C117.03 104.51 117.83 103.59 119.15 103.59C120.44 103.59 121.18 104.44 121.32 105.79Z M129.69 112.18C131.38 112.18 132.24 111.17 132.62 110.34H132.76V112H135.5V98.18H132.72V103.37H132.62C132.25 102.55 131.44 101.5 129.67 101.5C127.37 101.5 125.46 103.29 125.46 106.83C125.46 110.28 127.3 112.18 129.69 112.18ZM130.55 109.94C129.1 109.94 128.32 108.65 128.32 106.82C128.32 105 129.08 103.72 130.55 103.72C131.98 103.72 132.77 104.94 132.77 106.82C132.77 108.7 131.97 109.94 130.55 109.94Z M141.99 112.2C144.71 112.2 146.63 110.84 146.63 108.8C146.63 107.32 145.67 106.41 143.66 106L141.8 105.63C140.82 105.42 140.46 105.06 140.46 104.54C140.46 103.92 141.17 103.49 142.08 103.49C143.09 103.49 143.67 103.99 143.9 104.7L146.36 104.26C145.97 102.57 144.5 101.5 142.04 101.5C139.42 101.5 137.68 102.72 137.68 104.72C137.68 106.27 138.66 107.25 140.67 107.66L142.46 108.03C143.37 108.21 143.79 108.55 143.79 109.1C143.79 109.72 143.14 110.16 142.08 110.16C140.94 110.16 140.27 109.69 140 108.72L137.41 109.16C137.77 111.09 139.49 112.2 141.99 112.2Z',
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
        attrs: {
          d: 'M 10,44 L 50,44 L 50,76 L 10,76 Z M 30,0 L 30,52 L 42,52 L 42,68 L 30,68 L 30,120',
        },
        styles: {},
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
          d: 'M 8,44 L 112,44 L 112,76 L 8,76 Z M 30,0 L 30,52 L 42,52 L 42,68 L 30,68 L 30,120 M 90,0 L 90,52 L 102,52 L 102,68 L 90,68 L 90,120',
        },
        styles: {},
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
          d: 'M 8,44 L 172,44 L 172,76 L 8,76 Z M 30,0 L 30,52 L 42,52 L 42,68 L 30,68 L 30,120 M 90,0 L 90,52 L 102,52 L 102,68 L 90,68 L 90,120 M 150,0 L 150,52 L 162,52 L 162,68 L 150,68 L 150,120',
        },
        styles: {},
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
          d: 'M 30,0 L 30,38 M 90,0 L 90,38 M 150,0 L 150,38 M 8,38 L 172,38 L 172,94 L 8,94 Z M 90,45 L 110,85 L 70,85 Z',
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
          d: 'M 15,0 L 15,42 M 75,0 L 75,42 M 135,0 L 135,42 M 195,0 L 195,42 M 15,138 L 15,180 M 75,138 L 75,180 M 135,138 L 135,180 M 195,138 L 195,180 M 15,42 L 195,42 L 195,138 L 15,138 Z M 15,138 L 195,42 M 40,70 L 40.9,68.75 L 41.8,67.53 L 42.7,66.37 L 43.6,65.3 L 44.5,64.34 L 45.4,63.53 L 46.3,62.87 L 47.2,62.39 L 48.1,62.1 L 49,62 L 49.9,62.1 L 50.8,62.39 L 51.7,62.87 L 52.6,63.53 L 53.5,64.34 L 54.4,65.3 L 55.3,66.37 L 56.2,67.53 L 57.1,68.75 L 58,70 L 58.9,71.25 L 59.8,72.47 L 60.7,73.63 L 61.6,74.7 L 62.5,75.66 L 63.4,76.47 L 64.3,77.13 L 65.2,77.61 L 66.1,77.9 L 67,78 L 67.9,77.9 L 68.8,77.61 L 69.7,77.13 L 70.6,76.47 L 71.5,75.66 L 72.4,74.7 L 73.3,73.63 L 74.2,72.47 L 75.1,71.25 L 76,70 L 76,70 L 75.1,71.25 L 74.2,72.47 L 73.3,73.63 L 72.4,74.7 L 71.5,75.66 L 70.6,76.47 L 69.7,77.13 L 68.8,77.61 L 67.9,77.9 L 67,78 L 66.1,77.9 L 65.2,77.61 L 64.3,77.13 L 63.4,76.47 L 62.5,75.66 L 61.6,74.7 L 60.7,73.63 L 59.8,72.47 L 58.9,71.25 L 58,70 L 57.1,68.75 L 56.2,67.53 L 55.3,66.37 L 54.4,65.3 L 53.5,64.34 L 52.6,63.53 L 51.7,62.87 L 50.8,62.39 L 49.9,62.1 L 49,62 L 48.1,62.1 L 47.2,62.39 L 46.3,62.87 L 45.4,63.53 L 44.5,64.34 L 43.6,65.3 L 42.7,66.37 L 41.8,67.53 L 40.9,68.75 L 40,70 M 144,106 L 176,106 M 144,115 L 176,115',
        },
        styles: {},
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
          d: 'M 30,0 L 30,34 M 90,0 L 90,34 M 30,86 L 30,120 M 90,86 L 90,120 M 26,34 L 94,34 L 94,86 L 26,86 Z M 26,86 L 94,34 M 33,48 L 33.55,47.14 L 34.1,46.3 L 34.65,45.5 L 35.2,44.77 L 35.75,44.11 L 36.3,43.55 L 36.85,43.1 L 37.4,42.77 L 37.95,42.57 L 38.5,42.5 L 39.05,42.57 L 39.6,42.77 L 40.15,43.1 L 40.7,43.55 L 41.25,44.11 L 41.8,44.77 L 42.35,45.5 L 42.9,46.3 L 43.45,47.14 L 44,48 L 44.55,48.86 L 45.1,49.7 L 45.65,50.5 L 46.2,51.23 L 46.75,51.89 L 47.3,52.45 L 47.85,52.9 L 48.4,53.23 L 48.95,53.43 L 49.5,53.5 L 50.05,53.43 L 50.6,53.23 L 51.15,52.9 L 51.7,52.45 L 52.25,51.89 L 52.8,51.23 L 53.35,50.5 L 53.9,49.7 L 54.45,48.86 L 55,48 L 55,48 L 54.45,48.86 L 53.9,49.7 L 53.35,50.5 L 52.8,51.23 L 52.25,51.89 L 51.7,52.45 L 51.15,52.9 L 50.6,53.23 L 50.05,53.43 L 49.5,53.5 L 48.95,53.43 L 48.4,53.23 L 47.85,52.9 L 47.3,52.45 L 46.75,51.89 L 46.2,51.23 L 45.65,50.5 L 45.1,49.7 L 44.55,48.86 L 44,48 L 43.45,47.14 L 42.9,46.3 L 42.35,45.5 L 41.8,44.77 L 41.25,44.11 L 40.7,43.55 L 40.15,43.1 L 39.6,42.77 L 39.05,42.57 L 38.5,42.5 L 37.95,42.57 L 37.4,42.77 L 36.85,43.1 L 36.3,43.55 L 35.75,44.11 L 35.2,44.77 L 34.65,45.5 L 34.1,46.3 L 33.55,47.14 L 33,48 M 66,69 L 86,69 M 66,75 L 86,75',
        },
        styles: {},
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
          d: 'M 60,0 L 60,37 M 60,83 L 45,38 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 105,38 M 115,32 L 125,42 M 125,32 L 115,42 M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60 M 21.13,60 L 15.63,60 M 12.13,60 L 9,60 M 60,83 L 60,240 M 120,83 L 120,240 M 28,156 A 62,29 0 1 0 152,156 A 62,29 0 1 0 28,156 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M 27,156 L 21.5,156 M 18,156 L 12.5,156 M 9,156 L 3.5,156 M 0,156 L -5.5,156',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 58.4,35 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 118.4,35 M 115,32 L 125,42 M 125,32 L 115,42 M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60 M 28.03,60 L 22.53,60 M 19.03,60 L 13.53,60 M 60,83 L 60,240 M 120,83 L 120,240 M 28,156 A 62,29 0 1 0 152,156 A 62,29 0 1 0 28,156 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M 27,156 L 21.5,156 M 18,156 L 12.5,156 M 9,156 L 3.5,156 M 0,156 L -5.5,156',
        },
        styles: {},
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
          d: 'M 60,0 L 60,37 M 60,83 L 45,38 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 105,38 M 115,32 L 125,42 M 125,32 L 115,42 M 180,0 L 180,37 M 180,83 L 165,38 M 175,32 L 185,42 M 185,32 L 175,42 M 240,0 L 240,37 M 240,83 L 225,38 M 235,32 L 245,42 M 245,32 L 235,42 M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 231.13,60 L 225.63,60 M 222.13,60 L 216.63,60 M 213.13,60 L 207.63,60 M 204.13,60 L 198.63,60 M 195.13,60 L 189.63,60 M 186.13,60 L 180.63,60 M 177.13,60 L 171.63,60 M 168.13,60 L 162.63,60 M 159.13,60 L 153.63,60 M 150.13,60 L 144.63,60 M 141.13,60 L 135.63,60 M 132.13,60 L 126.63,60 M 123.13,60 L 117.63,60 M 114.13,60 L 108.63,60 M 105.13,60 L 99.63,60 M 96.13,60 L 90.63,60 M 87.13,60 L 81.63,60 M 78.13,60 L 72.63,60 M 69.13,60 L 63.63,60 M 60.13,60 L 54.63,60 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 24.13,60 L 18.63,60 M 15.13,60 L 9.63,60 M 60,83 L 60,240 M 120,83 L 120,240 M 180,83 L 180,240 M 240,83 L 240,240 M 28,156 A 122,29 0 1 0 272,156 A 122,29 0 1 0 28,156 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M 27,156 L 21.5,156 M 18,156 L 12.5,156 M 9,156 L 3.5,156 M 0,156 L -5.5,156',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 58.4,35 M 55,32 L 65,42 M 65,32 L 55,42 M 120,0 L 120,37 M 120,83 L 118.4,35 M 115,32 L 125,42 M 125,32 L 115,42 M 180,0 L 180,37 M 180,83 L 178.4,35 M 175,32 L 185,42 M 185,32 L 175,42 M 240,0 L 240,37 M 240,83 L 238.4,35 M 235,32 L 245,42 M 245,32 L 235,42 M -21,45 L 9,45 L 9,75 L -21,75 Z M -6,45 L -6,75 M -21,60 L 9,60 M -38,53 L -38,67 M -21,60 L -26.5,60 M -30,60 L -35.5,60 M 238.03,60 L 232.53,60 M 229.03,60 L 223.53,60 M 220.03,60 L 214.53,60 M 211.03,60 L 205.53,60 M 202.03,60 L 196.53,60 M 193.03,60 L 187.53,60 M 184.03,60 L 178.53,60 M 175.03,60 L 169.53,60 M 166.03,60 L 160.53,60 M 157.03,60 L 151.53,60 M 148.03,60 L 142.53,60 M 139.03,60 L 133.53,60 M 130.03,60 L 124.53,60 M 121.03,60 L 115.53,60 M 112.03,60 L 106.53,60 M 103.03,60 L 97.53,60 M 94.03,60 L 88.53,60 M 85.03,60 L 79.53,60 M 76.03,60 L 70.53,60 M 67.03,60 L 61.53,60 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 31.03,60 L 25.53,60 M 22.03,60 L 16.53,60 M 13.03,60 L 9,60 M 60,83 L 60,240 M 120,83 L 120,240 M 180,83 L 180,240 M 240,83 L 240,240 M 28,156 A 122,29 0 1 0 272,156 A 122,29 0 1 0 28,156 M -6,75 L -6,80.5 M -6,84 L -6,89.5 M -6,93 L -6,98.5 M -6,102 L -6,107.5 M -6,111 L -6,116.5 M -6,120 L -6,125.5 M -6,129 L -6,134.5 M -6,138 L -6,143.5 M -6,147 L -6,152.5 M 27,156 L 21.5,156 M 18,156 L 12.5,156 M 9,156 L 3.5,156 M 0,156 L -5.5,156',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 25,32 L 35,42 M 35,32 L 25,42 M 20.33,56 L 10.33,60 L 20.33,64 Z M 10.33,60 L 2.33,60 M 2.33,56 L 2.33,64 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 85,32 L 95,42 M 95,32 L 85,42 M 80.33,56 L 70.33,60 L 80.33,64 Z M 70.33,60 L 62.33,60 M 62.33,56 L 62.33,64 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.13,60 L 30.63,60 M 27.13,60 L 23.53,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 25,32 L 35,42 M 35,32 L 25,42 M 27.23,56 L 17.23,60 L 27.23,64 Z M 17.23,60 L 9.23,60 M 9.23,56 L 9.23,64 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 85,32 L 95,42 M 95,32 L 85,42 M 87.23,56 L 77.23,60 L 87.23,64 Z M 77.23,60 L 69.23,60 M 69.23,56 L 69.23,64 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.03,60 L 37.53,60 M 34.03,60 L 30.43,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 25,32 L 35,42 M 35,32 L 25,42 M 20.33,56 L 10.33,60 L 20.33,64 Z M 10.33,60 L 2.33,60 M 2.33,56 L 2.33,64 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 85,32 L 95,42 M 95,32 L 85,42 M 80.33,56 L 70.33,60 L 80.33,64 Z M 70.33,60 L 62.33,60 M 62.33,56 L 62.33,64 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 145,32 L 155,42 M 155,32 L 145,42 M 140.33,56 L 130.33,60 L 140.33,64 Z M 130.33,60 L 122.33,60 M 122.33,56 L 122.33,64 M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 195,38 M 205,32 L 215,42 M 215,32 L 205,42 M 200.33,56 L 190.33,60 L 200.33,64 Z M 190.33,60 L 182.33,60 M 182.33,56 L 182.33,64 M 201.13,60 L 195.63,60 M 192.13,60 L 186.63,60 M 183.13,60 L 177.63,60 M 174.13,60 L 168.63,60 M 165.13,60 L 159.63,60 M 156.13,60 L 150.63,60 M 147.13,60 L 141.63,60 M 138.13,60 L 132.63,60 M 129.13,60 L 123.63,60 M 120.13,60 L 114.63,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 25,32 L 35,42 M 35,32 L 25,42 M 27.23,56 L 17.23,60 L 27.23,64 Z M 17.23,60 L 9.23,60 M 9.23,56 L 9.23,64 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 85,32 L 95,42 M 95,32 L 85,42 M 87.23,56 L 77.23,60 L 87.23,64 Z M 77.23,60 L 69.23,60 M 69.23,56 L 69.23,64 M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 145,32 L 155,42 M 155,32 L 145,42 M 147.23,56 L 137.23,60 L 147.23,64 Z M 137.23,60 L 129.23,60 M 129.23,56 L 129.23,64 M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 208.4,35 M 205,32 L 215,42 M 215,32 L 205,42 M 207.23,56 L 197.23,60 L 207.23,64 Z M 197.23,60 L 189.23,60 M 189.23,56 L 189.23,64 M 208.03,60 L 202.53,60 M 199.03,60 L 193.53,60 M 190.03,60 L 184.53,60 M 181.03,60 L 175.53,60 M 172.03,60 L 166.53,60 M 163.03,60 L 157.53,60 M 154.03,60 L 148.53,60 M 145.03,60 L 139.53,60 M 136.03,60 L 130.53,60 M 127.03,60 L 121.53,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60',
        },
        styles: {},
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
          { id: '2', tag: '13', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '1',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '13', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '2',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '13', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '3',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '13', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '4',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '13', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
        ],
      },
      {
        id: '5',
        nodes: [
          { id: '0', tag: '11', direction: '0', type: 'contact', dx: '0.0', dy: '-60.0' },
          { id: '1', tag: '12', direction: '2', type: 'contact', dx: '-30.0', dy: '60.0' },
          { id: '2', tag: '13', direction: '2', type: 'contact', dx: '30.0', dy: '60.0' },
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
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 49.3,60 L 43.8,60 M 40.3,60 L 34.8,60 M 31.3,60 L 25.8,60 M 4.5,60 A 10,10 0 1 0 24.5,60 A 10,10 0 1 0 4.5,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 68.3,60 L 62.8,60 M 59.3,60 L 53.8,60 M 50.3,60 L 44.8,60 M 23.5,60 A 10,10 0 1 0 43.5,60 A 10,10 0 1 0 23.5,60',
        },
        styles: {},
      },
      mainPath1_2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 49.5,70 L 37.5,54 L 49,48 Z',
        },
        styles: {},
      },
      mainPath2_2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 68.5,70 L 56.5,54 L 68,48 Z',
        },
        styles: {},
      },
      mainPath1_3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 49.3,60 L 43.8,60 M 40.3,60 L 34.8,60 M 31.3,60 L 25.8,60 M 4.5,50 L 24.5,50 L 24.5,70 L 4.5,70 Z',
        },
        styles: {},
      },
      mainPath2_3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 68.3,60 L 62.8,60 M 59.3,60 L 53.8,60 M 50.3,60 L 44.8,60 M 23.5,50 L 43.5,50 L 43.5,70 L 23.5,70 Z',
        },
        styles: {},
      },
      mainPath1_4: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 49.3,60 L 43.8,60 M 40.3,60 L 34.8,60 M 31.3,60 L 25.8,60 M -1.5,60 A 17,17 0 0 1 24.5,60 M -1.5,60 A 17,17 0 0 0 24.5,60 M 11.5,54.5 L 11.5,48',
        },
        styles: {},
      },
      mainPath2_4: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 68.3,60 L 62.8,60 M 59.3,60 L 53.8,60 M 50.3,60 L 44.8,60 M 17.5,60 A 17,17 0 0 1 43.5,60 M 17.5,60 A 17,17 0 0 0 43.5,60 M 30.5,54.5 L 30.5,48',
        },
        styles: {},
      },
      mainPath1_5: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 49.3,60 L 43.8,60 M 40.3,60 L 34.8,60 M 31.3,60 L 25.8,60 M 4.5,50 L 24.5,50 L 24.5,70 L 4.5,70 Z',
        },
        styles: {},
      },
      mainPath2_5: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 68.3,60 L 62.8,60 M 59.3,60 L 53.8,60 M 50.3,60 L 44.8,60 M 23.5,50 L 43.5,50 L 43.5,70 L 23.5,70 Z',
        },
        styles: {},
      },
      mainPath1_6: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 49.3,60 L 43.8,60 M 40.3,60 L 34.8,60 M 31.3,60 L 25.8,60 M 11,60 A 5.5,10 0 1 0 22,60 A 5.5,10 0 1 0 11,60 M 11,60 L 22,60',
        },
        styles: {},
      },
      mainPath2_6: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 68.3,60 L 62.8,60 M 59.3,60 L 53.8,60 M 50.3,60 L 44.8,60 M 30,60 A 5.5,10 0 1 0 41,60 A 5.5,10 0 1 0 30,60 M 30,60 L 41,60',
        },
        styles: {},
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
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5 M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60 M 21.75,60 A 10,10 0 1 0 41.75,60 A 10,10 0 1 0 21.75,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5 M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60 M 28.28,60 A 10,10 0 1 0 48.28,60 A 10,10 0 1 0 28.28,60',
        },
        styles: {},
      },
      mainPath1_2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5 M 66.75,70 L 54.75,54 L 66.25,48 Z',
        },
        styles: {},
      },
      mainPath2_2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5 M 73.28,70 L 61.28,54 L 72.78,48 Z',
        },
        styles: {},
      },
      mainPath1_3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5 M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60 M 21.75,50 L 41.75,50 L 41.75,70 L 21.75,70 Z',
        },
        styles: {},
      },
      mainPath2_3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5 M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60 M 28.28,50 L 48.28,50 L 48.28,70 L 28.28,70 Z',
        },
        styles: {},
      },
      mainPath1_4: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5 M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60 M 15.75,60 A 17,17 0 0 1 41.75,60 M 15.75,60 A 17,17 0 0 0 41.75,60 M 28.75,54.5 L 28.75,48',
        },
        styles: {},
      },
      mainPath2_4: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5 M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60 M 22.28,60 A 17,17 0 0 1 48.28,60 M 22.28,60 A 17,17 0 0 0 48.28,60 M 35.28,54.5 L 35.28,48',
        },
        styles: {},
      },
      mainPath1_5: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5 M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60 M 21.75,50 L 41.75,50 L 41.75,70 L 21.75,70 Z',
        },
        styles: {},
      },
      mainPath2_5: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5 M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60 M 28.28,50 L 48.28,50 L 48.28,70 L 28.28,70 Z',
        },
        styles: {},
      },
      mainPath1_6: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5 M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60 M 28.25,60 A 5.5,10 0 1 0 39.25,60 A 5.5,10 0 1 0 28.25,60 M 28.25,60 L 39.25,60',
        },
        styles: {},
      },
      mainPath2_6: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5 M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60 M 34.78,60 A 5.5,10 0 1 0 45.78,60 A 5.5,10 0 1 0 34.78,60 M 34.78,60 L 45.78,60',
        },
        styles: {},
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
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 6.33,60 A 10,10 0 1 0 26.33,60 A 10,10 0 1 0 6.33,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 13.23,60 A 10,10 0 1 0 33.23,60 A 10,10 0 1 0 13.23,60',
        },
        styles: {},
      },
      mainPath1_2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 51.33,70 L 39.33,54 L 50.83,48 Z',
        },
        styles: {},
      },
      mainPath2_2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 58.23,70 L 46.23,54 L 57.73,48 Z',
        },
        styles: {},
      },
      mainPath1_3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 6.33,50 L 26.33,50 L 26.33,70 L 6.33,70 Z',
        },
        styles: {},
      },
      mainPath2_3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 13.23,50 L 33.23,50 L 33.23,70 L 13.23,70 Z',
        },
        styles: {},
      },
      mainPath1_4: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 0.33,60 A 17,17 0 0 1 26.33,60 M 0.33,60 A 17,17 0 0 0 26.33,60 M 13.33,54.5 L 13.33,48',
        },
        styles: {},
      },
      mainPath2_4: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 7.23,60 A 17,17 0 0 1 33.23,60 M 7.23,60 A 17,17 0 0 0 33.23,60 M 20.23,54.5 L 20.23,48',
        },
        styles: {},
      },
      mainPath1_5: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 6.33,50 L 26.33,50 L 26.33,70 L 6.33,70 Z',
        },
        styles: {},
      },
      mainPath2_5: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 13.23,50 L 33.23,50 L 33.23,70 L 13.23,70 Z',
        },
        styles: {},
      },
      mainPath1_6: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 12.83,60 A 5.5,10 0 1 0 23.83,60 A 5.5,10 0 1 0 12.83,60 M 12.83,60 L 23.83,60',
        },
        styles: {},
      },
      mainPath2_6: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 19.73,60 A 5.5,10 0 1 0 30.73,60 A 5.5,10 0 1 0 19.73,60 M 19.73,60 L 30.73,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.55,60 L 31.05,60 M 27.55,60 L 22.05,60 M 18.55,60 L 13.05,60 M -8.25,60 A 10,10 0 1 0 11.75,60 A 10,10 0 1 0 -8.25,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.08,60 L 37.58,60 M 34.08,60 L 28.58,60 M 25.08,60 L 19.58,60 M -1.72,60 A 10,10 0 1 0 18.28,60 A 10,10 0 1 0 -1.72,60',
        },
        styles: {},
      },
      mainPath1_2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.75,70 L 24.75,54 L 36.25,48 Z',
        },
        styles: {},
      },
      mainPath2_2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.28,70 L 31.28,54 L 42.78,48 Z',
        },
        styles: {},
      },
      mainPath1_3: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.55,60 L 31.05,60 M 27.55,60 L 22.05,60 M 18.55,60 L 13.05,60 M -8.25,50 L 11.75,50 L 11.75,70 L -8.25,70 Z',
        },
        styles: {},
      },
      mainPath2_3: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.08,60 L 37.58,60 M 34.08,60 L 28.58,60 M 25.08,60 L 19.58,60 M -1.72,50 L 18.28,50 L 18.28,70 L -1.72,70 Z',
        },
        styles: {},
      },
      mainPath1_4: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.55,60 L 31.05,60 M 27.55,60 L 22.05,60 M 18.55,60 L 13.05,60 M -14.25,60 A 17,17 0 0 1 11.75,60 M -14.25,60 A 17,17 0 0 0 11.75,60 M -1.25,54.5 L -1.25,48',
        },
        styles: {},
      },
      mainPath2_4: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.08,60 L 37.58,60 M 34.08,60 L 28.58,60 M 25.08,60 L 19.58,60 M -7.72,60 A 17,17 0 0 1 18.28,60 M -7.72,60 A 17,17 0 0 0 18.28,60 M 5.28,54.5 L 5.28,48',
        },
        styles: {},
      },
      mainPath1_5: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.55,60 L 31.05,60 M 27.55,60 L 22.05,60 M 18.55,60 L 13.05,60 M -8.25,50 L 11.75,50 L 11.75,70 L -8.25,70 Z',
        },
        styles: {},
      },
      mainPath2_5: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.08,60 L 37.58,60 M 34.08,60 L 28.58,60 M 25.08,60 L 19.58,60 M -1.72,50 L 18.28,50 L 18.28,70 L -1.72,70 Z',
        },
        styles: {},
      },
      mainPath1_6: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.55,60 L 31.05,60 M 27.55,60 L 22.05,60 M 18.55,60 L 13.05,60 M -1.75,60 A 5.5,10 0 1 0 9.25,60 A 5.5,10 0 1 0 -1.75,60 M -1.75,60 L 9.25,60',
        },
        styles: {},
      },
      mainPath2_6: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.08,60 L 37.58,60 M 34.08,60 L 28.58,60 M 25.08,60 L 19.58,60 M 4.78,60 A 5.5,10 0 1 0 15.78,60 A 5.5,10 0 1 0 4.78,60 M 4.78,60 L 15.78,60',
        },
        styles: {},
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
        attrs: { d: 'M 30,0 L 30,100 M 5,100 L 55,100 M 15,109 L 45,109 M 23.5,118 L 36.5,118' },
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
          d: 'M 60,0 L 60,38 M 60,38 L 8,86 M 0,120 L 0,80 L 16,80 M 120,120 L 120,80 L 104,80 M 51,80 L 69,80 M 60,80 L 60,120 M 34.97,60 L 29.47,60 M 25.97,60 L 20.47,60 M 16.97,60 L 11.47,60 M 7.97,60 L 6.17,60 M 15.17,50 L 6.17,50 L 6.17,70 L -2.83,70',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,38 M 60,38 L 59,86 M 0,120 L 0,80 L 16,80 M 120,120 L 120,80 L 104,80 M 51,80 L 69,80 M 60,80 L 60,120 M 58.34,60 L 52.84,60 M 49.34,60 L 43.84,60 M 40.34,60 L 34.84,60 M 31.34,60 L 29.54,60 M 38.54,50 L 29.54,50 L 29.54,70 L 20.54,70',
        },
        styles: {},
      },
      mainPath3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,38 M 60,38 L 112,86 M 0,120 L 0,80 L 16,80 M 120,120 L 120,80 L 104,80 M 51,80 L 69,80 M 60,80 L 60,120 M 82.63,60 L 77.13,60 M 73.63,60 L 68.13,60 M 64.63,60 L 59.13,60 M 55.63,60 L 53.83,60 M 62.83,50 L 53.83,50 L 53.83,70 L 44.83,70',
        },
        styles: {},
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
          d: 'M 60,0 L 60,38 M 60,38 L 8,86 M 0,120 L 0,80 L 16,80 M 120,120 L 120,80 L 104,80 M 50,80 L 70,80 M 34.97,60 L 29.47,60 M 25.97,60 L 20.47,60 M 16.97,60 L 11.47,60 M 7.97,60 L 6.17,60 M 15.17,50 L 6.17,50 L 6.17,70 L -2.83,70',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,38 M 60,38 L 59,86 M 0,120 L 0,80 L 16,80 M 120,120 L 120,80 L 104,80 M 50,80 L 70,80 M 58.34,60 L 52.84,60 M 49.34,60 L 43.84,60 M 40.34,60 L 34.84,60 M 31.34,60 L 29.54,60 M 38.54,50 L 29.54,50 L 29.54,70 L 20.54,70',
        },
        styles: {},
      },
      mainPath3: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,38 M 60,38 L 112,86 M 0,120 L 0,80 L 16,80 M 120,120 L 120,80 L 104,80 M 50,80 L 70,80 M 82.63,60 L 77.13,60 M 73.63,60 L 68.13,60 M 64.63,60 L 59.13,60 M 55.63,60 L 53.83,60 M 62.83,50 L 53.83,50 L 53.83,70 L 44.83,70',
        },
        styles: {},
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
          d: 'M 60,0 L 60,37 M 60,37 L 41,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 49.3,60 L 43.8,60 M 40.3,60 L 34.8,60 M 31.3,60 L 25.8,60 M 22.3,60 L 20.5,60 M 29.5,50 L 20.5,50 L 20.5,70 L 11.5,70',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,37 L 79,83 M 30,120 L 30,78 L 47,78 M 90,120 L 90,78 L 73,78 M 68.3,60 L 62.8,60 M 59.3,60 L 53.8,60 M 50.3,60 L 44.8,60 M 41.3,60 L 39.5,60 M 48.5,50 L 39.5,50 L 39.5,70 L 30.5,70',
        },
        styles: {},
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
          d: 'M 30,0 L 30,38 L 44,38 M 90,0 L 90,38 L 76,38 M 30,120 L 30,82 L 44,82 M 90,120 L 90,82 L 76,82 M 42,33 L 78,87 M 78,33 L 42,87 M 58.8,60 L 53.3,60 M 49.8,60 L 44.3,60 M 40.8,60 L 35.3,60 M 31.8,60 L 26.3,60 M 31,50 L 22,50 L 22,70 L 13,70',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,120 M 90,0 L 90,120 M 25,38 L 35,38 M 25,82 L 35,82 M 85,38 L 95,38 M 85,82 L 95,82 M 28.8,60 L 23.3,60 M 19.8,60 L 14.3,60 M 10.8,60 L 5.3,60 M 1.8,60 L 0,60 M 9,50 L 0,50 L 0,70 L -9,70',
        },
        styles: {},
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
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 76,35.5 M 66.55,60 L 61.05,60 M 57.55,60 L 52.05,60 M 48.55,60 L 43.05,60 M 39.55,60 L 37.75,60 M 46.75,50 L 37.75,50 L 37.75,70 L 28.75,70',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,41 L 77,41 M 60,83 L 60,120 M 60,83 L 87,39.5 M 73.08,60 L 67.58,60 M 64.08,60 L 58.58,60 M 55.08,60 L 49.58,60 M 46.08,60 L 44.28,60 M 53.28,50 L 44.28,50 L 44.28,70 L 35.28,70',
        },
        styles: {},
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
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60 M 24.13,60 L 22.33,60 M 31.33,50 L 22.33,50 L 22.33,70 L 13.33,70',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60 M 31.03,60 L 29.23,60 M 38.23,50 L 29.23,50 L 29.23,70 L 20.23,70',
        },
        styles: {},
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
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 46,35.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.55,60 L 31.05,60 M 27.55,60 L 22.05,60 M 18.55,60 L 13.05,60 M 9.55,60 L 7.75,60 M 16.75,50 L 7.75,50 L 7.75,70 L -1.25,70',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,41 L 47,41 M 30,83 L 30,120 M 30,83 L 57,39.5 M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.08,60 L 37.58,60 M 34.08,60 L 28.58,60 M 25.08,60 L 19.58,60 M 16.08,60 L 14.28,60 M 23.28,50 L 14.28,50 L 14.28,70 L 5.28,70',
        },
        styles: {},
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
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 45,38 M 55,32 L 65,42 M 65,32 L 55,42 M 47,50 L 42,50 L 42,44.5 L 36,44.5 L 36,50 L 31,50 M 53.5,68 L 49,68 M 49,64 L 37,68 L 49,72 Z',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 60,0 L 60,37 M 60,83 L 60,120 M 60,83 L 58.4,35 M 55,32 L 65,42 M 65,32 L 55,42 M 56.9,50 L 51.9,50 L 51.9,44.5 L 45.9,44.5 L 45.9,50 L 40.9,50 M 58,68 L 53.5,68 M 53.5,64 L 41.5,68 L 53.5,72 Z',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 25,32 L 35,42 M 35,32 L 25,42 M 17,50 L 12,50 L 12,44.5 L 6,44.5 L 6,50 L 1,50 M 23.5,68 L 19,68 M 19,64 L 7,68 L 19,72 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 85,32 L 95,42 M 95,32 L 85,42 M 77,50 L 72,50 L 72,44.5 L 66,44.5 L 66,50 L 61,50 M 83.5,68 L 79,68 M 79,64 L 67,68 L 79,72 Z M 81.13,60 L 75.63,60 M 72.13,60 L 66.63,60 M 63.13,60 L 57.63,60 M 54.13,60 L 48.63,60 M 45.13,60 L 39.63,60 M 36.13,60 L 30.63,60 M 27.13,60 L 23.53,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 25,32 L 35,42 M 35,32 L 25,42 M 26.9,50 L 21.9,50 L 21.9,44.5 L 15.9,44.5 L 15.9,50 L 10.9,50 M 28,68 L 23.5,68 M 23.5,64 L 11.5,68 L 23.5,72 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 85,32 L 95,42 M 95,32 L 85,42 M 86.9,50 L 81.9,50 L 81.9,44.5 L 75.9,44.5 L 75.9,50 L 70.9,50 M 88,68 L 83.5,68 M 83.5,64 L 71.5,68 L 83.5,72 Z M 88.03,60 L 82.53,60 M 79.03,60 L 73.53,60 M 70.03,60 L 64.53,60 M 61.03,60 L 55.53,60 M 52.03,60 L 46.53,60 M 43.03,60 L 37.53,60 M 34.03,60 L 30.43,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 25,32 L 35,42 M 35,32 L 25,42 M 17,50 L 12,50 L 12,44.5 L 6,44.5 L 6,50 L 1,50 M 23.5,68 L 19,68 M 19,64 L 7,68 L 19,72 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 85,32 L 95,42 M 95,32 L 85,42 M 77,50 L 72,50 L 72,44.5 L 66,44.5 L 66,50 L 61,50 M 83.5,68 L 79,68 M 79,64 L 67,68 L 79,72 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 145,32 L 155,42 M 155,32 L 145,42 M 137,50 L 132,50 L 132,44.5 L 126,44.5 L 126,50 L 121,50 M 143.5,68 L 139,68 M 139,64 L 127,68 L 139,72 Z M 141.13,60 L 135.63,60 M 132.13,60 L 126.63,60 M 123.13,60 L 117.63,60 M 114.13,60 L 108.63,60 M 105.13,60 L 99.63,60 M 96.13,60 L 90.63,60 M 87.13,60 L 81.63,60 M 78.13,60 L 72.63,60 M 69.13,60 L 63.63,60 M 60.13,60 L 54.63,60 M 51.13,60 L 45.63,60 M 42.13,60 L 36.63,60 M 33.13,60 L 27.63,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 25,32 L 35,42 M 35,32 L 25,42 M 26.9,50 L 21.9,50 L 21.9,44.5 L 15.9,44.5 L 15.9,50 L 10.9,50 M 28,68 L 23.5,68 M 23.5,64 L 11.5,68 L 23.5,72 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 85,32 L 95,42 M 95,32 L 85,42 M 86.9,50 L 81.9,50 L 81.9,44.5 L 75.9,44.5 L 75.9,50 L 70.9,50 M 88,68 L 83.5,68 M 83.5,64 L 71.5,68 L 83.5,72 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 145,32 L 155,42 M 155,32 L 145,42 M 146.9,50 L 141.9,50 L 141.9,44.5 L 135.9,44.5 L 135.9,50 L 130.9,50 M 148,68 L 143.5,68 M 143.5,64 L 131.5,68 L 143.5,72 Z M 148.03,60 L 142.53,60 M 139.03,60 L 133.53,60 M 130.03,60 L 124.53,60 M 121.03,60 L 115.53,60 M 112.03,60 L 106.53,60 M 103.03,60 L 97.53,60 M 94.03,60 L 88.53,60 M 85.03,60 L 79.53,60 M 76.03,60 L 70.53,60 M 67.03,60 L 61.53,60 M 58.03,60 L 52.53,60 M 49.03,60 L 43.53,60 M 40.03,60 L 34.53,60',
        },
        styles: {},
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
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 15,38 M 25,32 L 35,42 M 35,32 L 25,42 M 17,50 L 12,50 L 12,44.5 L 6,44.5 L 6,50 L 1,50 M 23.5,68 L 19,68 M 19,64 L 7,68 L 19,72 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 75,38 M 85,32 L 95,42 M 95,32 L 85,42 M 77,50 L 72,50 L 72,44.5 L 66,44.5 L 66,50 L 61,50 M 83.5,68 L 79,68 M 79,64 L 67,68 L 79,72 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 135,38 M 145,32 L 155,42 M 155,32 L 145,42 M 137,50 L 132,50 L 132,44.5 L 126,44.5 L 126,50 L 121,50 M 143.5,68 L 139,68 M 139,64 L 127,68 L 139,72 Z M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 195,38 M 205,32 L 215,42 M 215,32 L 205,42 M 197,50 L 192,50 L 192,44.5 L 186,44.5 L 186,50 L 181,50 M 203.5,68 L 199,68 M 199,64 L 187,68 L 199,72 Z M 201.13,60 L 195.63,60 M 192.13,60 L 186.63,60 M 183.13,60 L 177.63,60 M 174.13,60 L 168.63,60 M 165.13,60 L 159.63,60 M 156.13,60 L 150.63,60 M 147.13,60 L 141.63,60 M 138.13,60 L 132.63,60 M 129.13,60 L 123.63,60 M 120.13,60 L 114.63,60 M 111.13,60 L 105.63,60 M 102.13,60 L 96.63,60 M 93.13,60 L 87.63,60 M 84.13,60 L 78.63,60 M 75.13,60 L 69.63,60 M 66.13,60 L 60.63,60 M 57.13,60 L 51.63,60 M 48.13,60 L 42.63,60 M 39.13,60 L 33.63,60 M 30.13,60 L 24.63,60',
        },
        styles: {},
      },
      mainPath2: {
        tag: 'path',
        attrs: {
          d: 'M 30,0 L 30,37 M 30,83 L 30,120 M 30,83 L 28.4,35 M 25,32 L 35,42 M 35,32 L 25,42 M 26.9,50 L 21.9,50 L 21.9,44.5 L 15.9,44.5 L 15.9,50 L 10.9,50 M 28,68 L 23.5,68 M 23.5,64 L 11.5,68 L 23.5,72 Z M 90,0 L 90,37 M 90,83 L 90,120 M 90,83 L 88.4,35 M 85,32 L 95,42 M 95,32 L 85,42 M 86.9,50 L 81.9,50 L 81.9,44.5 L 75.9,44.5 L 75.9,50 L 70.9,50 M 88,68 L 83.5,68 M 83.5,64 L 71.5,68 L 83.5,72 Z M 150,0 L 150,37 M 150,83 L 150,120 M 150,83 L 148.4,35 M 145,32 L 155,42 M 155,32 L 145,42 M 146.9,50 L 141.9,50 L 141.9,44.5 L 135.9,44.5 L 135.9,50 L 130.9,50 M 148,68 L 143.5,68 M 143.5,64 L 131.5,68 L 143.5,72 Z M 210,0 L 210,37 M 210,83 L 210,120 M 210,83 L 208.4,35 M 205,32 L 215,42 M 215,32 L 205,42 M 206.9,50 L 201.9,50 L 201.9,44.5 L 195.9,44.5 L 195.9,50 L 190.9,50 M 208,68 L 203.5,68 M 203.5,64 L 191.5,68 L 203.5,72 Z M 208.03,60 L 202.53,60 M 199.03,60 L 193.53,60 M 190.03,60 L 184.53,60 M 181.03,60 L 175.53,60 M 172.03,60 L 166.53,60 M 163.03,60 L 157.53,60 M 154.03,60 L 148.53,60 M 145.03,60 L 139.53,60 M 136.03,60 L 130.53,60 M 127.03,60 L 121.53,60 M 118.03,60 L 112.53,60 M 109.03,60 L 103.53,60 M 100.03,60 L 94.53,60 M 91.03,60 L 85.53,60 M 82.03,60 L 76.53,60 M 73.03,60 L 67.53,60 M 64.03,60 L 58.53,60 M 55.03,60 L 49.53,60 M 46.03,60 L 40.53,60 M 37.03,60 L 31.53,60',
        },
        styles: {},
      },
    },
  },
};
