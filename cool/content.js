export const story = {
  "version": "0.4.8",
  "source": "v2 / v10; new narrative design, provisional balance",
  "max": 12,
  "threshold": 6,
  "initial": {
    "street": {
      "cr": 1,
      "cm": 0,
      "$": 6,
      "st": 0,
      "au": 2
    },
    "house": {
      "ex": 7,
      "co": 3,
      "ct": 1
    }
  },
  "tags": {
    "weave": [
      "Strategy",
      "Meet high-fashion standards"
    ],
    "logic": [
      "Strategy",
      "Show your artistry"
    ],
    "reconf": [
      "Strategy",
      "Rethink everyday products"
    ],
    "roots": [
      "Strategy",
      "Keep your street ties"
    ],
    "fields": [
      "Strategy",
      "Connect through music and culture"
    ],
    "alt": [
      "Strategy",
      "Find new ways to reach people"
    ],
    "comp": [
      "Strategy",
      "Limit collaborations"
    ],
    "excl": [
      "Strategy",
      "Keep products exclusive"
    ],
    "defer": [
      "Strategy",
      "Welcome new designers"
    ],
    "legacy": [
      "Strategy",
      "Keep house traditions"
    ],
    "token": [
      "Strategy",
      "Limit new designers’ roles"
    ],
    "control": [
      "Strategy",
      "Buy control of a label"
    ],
    "amb": [
      "Strategy",
      "Leave room for different interpretations"
    ],
    "access": [
      "Strategy",
      "Keep products within reach"
    ],
    "critique": [
      "Strategy",
      "Question who gets respect"
    ],
    "subvert": [
      "Strategy",
      "Change house traditions"
    ],
    "auto": [
      "Strategy",
      "Keep creative freedom"
    ],
    "indep": [
      "Strategy",
      "Stay independent"
    ],
    "ctx": [
      "Strategy",
      "Borrow from streetwear"
    ],
    "mass": [
      "Strategy",
      "Reach a wider market"
    ],
    "coopt": [
      "Strategy",
      "Bring streetwear into the house"
    ],
    "bound": [
      "Strategy",
      "Keep the house exclusive"
    ],
    "compat": [
      "Strategy",
      "Find common ground"
    ],
    "newint": [
      "Strategy",
      "Work with new voices in fashion"
    ],
    "watch": [
      "Strategy",
      "Watch new designers"
    ],
    "dilute": [
      "Strategy",
      "Bring new ideas into the main collection"
    ],
    "cede": [
      "Strategy",
      "Give up some control"
    ],
    "equity": [
      "Strategy",
      "Share decisions"
    ],
    "capture": [
      "Strategy",
      "Keep the benefits within the house"
    ],
    "agreement": [
      "Strategy",
      "Agree on ownership and permission"
    ],
    "boardvote": [
      "Strategy",
      "Agree on who decides"
    ],
    "showroom": [
      "Strategy",
      "Share access to buyers"
    ],
    "reciprocity": [
      "Strategy",
      "Give credit and make amends"
    ]
  },
  "market": {
    "2010": "Runway watch: luxury brands borrow street looks, while small labels struggle to get into the shows.",
    "2013": "From clubs to shops: independent labels are finding their own ways to sell and get noticed.",
    "2016": "Fashion news: critics are calling a new wave of labels “luxury streetwear.” Other designers helped make it happen, whatever your own route.",
    "2017": "The big houses are taking notice. New collaborations sit alongside efforts to keep the old rules in place.",
    "2020": "Luxury streetwear is here to stay. Who gets a place in fashion, and who gets the last word, is still up for debate."
  },
  "slots": {
    "street": [
      [
        {
          "scene": "copy"
        }
      ],
      [
        {
          "scene": "public-echo",
          "when": {
            "picked": [
              "copy.1"
            ]
          }
        },
        {
          "scene": "legal-reply",
          "when": {
            "picked": [
              "copy.2"
            ]
          }
        }
      ],
      [
        {
          "scene": "make"
        }
      ],
      [
        {
          "scene": "mood"
        }
      ],
      [
        {
          "scene": "night"
        }
      ],
      [
        {
          "scene": "club-night",
          "when": {
            "picked": [
              "night.1"
            ]
          }
        },
        {
          "scene": "tour-merch",
          "when": {
            "picked": [
              "night.2"
            ]
          }
        },
        {
          "scene": "flash-rights",
          "when": {
            "picked": [
              "night.3"
            ]
          }
        }
      ],
      [
        {
          "scene": "shelf"
        }
      ],
      [
        {
          "scene": "post"
        }
      ],
      [
        {
          "scene": "paris"
        }
      ],
      [
        {
          "scene": "name"
        }
      ],
      [
        {
          "scene": "italian-terms",
          "when": {
            "picked": [
              "make.1"
            ]
          }
        },
        {
          "scene": "local-capacity"
        }
      ],
      [
        {
          "scene": "crew-credit",
          "when": {
            "picked": [
              "name.1"
            ]
          }
        }
      ],
      [
        {
          "scene": "couture",
          "when": {
            "min": {
              "cm": 5,
              "cr": 4
            },
            "any": [
              {
                "flags": [
                  "credible_runway"
                ]
              },
              {
                "picked": [
                  "paris.2"
                ]
              },
              {
                "picked": [
                  "post.2",
                  "name.2"
                ]
              },
              {
                "picked": [
                  "mood.1",
                  "name.2"
                ]
              }
            ]
          }
        },
        {
          "scene": "off-calendar"
        }
      ],
      [
        {
          "scene": "collab",
          "when": {
            "min": {
              "cm": 6,
              "cr": 7
            },
            "any": [
              {
                "flags": [
                  "credible_runway"
                ]
              },
              {
                "picked": [
                  "paris.2"
                ]
              },
              {
                "picked": [
                  "couture.1"
                ]
              },
              {
                "picked": [
                  "couture.2"
                ]
              },
              {
                "picked": [
                  "couture.3"
                ]
              }
            ]
          }
        },
        {
          "scene": "outside-deal"
        }
      ],
      [
        {
          "scene": "bomber",
          "when": {
            "min": {
              "cm": 6,
              "cr": 6
            }
          }
        }
      ],
      [
        {
          "scene": "funding-crisis",
          "when": {
            "max": {
              "$": 2
            }
          }
        }
      ],
      [
        {
          "scene": "partner-terms",
          "when": {
            "notFlags": [
              "paused_label",
              "partner_terms_reviewed"
            ],
            "min": {
              "cr": 6,
              "cm": 6
            },
            "any": [
              {
                "flags": [
                  "rafi_partner"
                ]
              },
              {
                "flags": [
                  "shared_credit"
                ]
              },
              {
                "flags": [
                  "collective_credit"
                ]
              }
            ]
          }
        }
      ],
      [
        {
          "scene": "partner-counter",
          "when": {
            "flags": [
              "partner_refused"
            ],
            "notFlags": [
              "partner_counter_done"
            ]
          }
        }
      ],
      [
        {
          "scene": "offer",
          "when": {
            "min": {
              "cm": 8,
              "cr": 7
            },
            "notFlags": [
              "paused_label"
            ],
            "any": [
              {
                "flags": [
                  "collab"
                ]
              },
              {
                "flags": [
                  "credible_runway"
                ],
                "picked": [
                  "couture.1"
                ]
              },
              {
                "flags": [
                  "credible_runway"
                ],
                "picked": [
                  "couture.2"
                ]
              },
              {
                "picked": [
                  "paris.2",
                  "couture.3"
                ]
              }
            ]
          }
        },
        {
          "scene": "quiet-season",
          "when": {
            "max": {
              "cm": 5,
              "cr": 5
            },
            "notFlags": [
              "paused_label"
            ]
          }
        },
        {
          "scene": "no-offer"
        }
      ],
      [
        {
          "scene": "partner-terms",
          "when": {
            "notFlags": [
              "paused_label",
              "partner_terms_reviewed",
              "cd"
            ],
            "min": {
              "cr": 6,
              "cm": 6
            },
            "any": [
              {
                "flags": [
                  "rafi_partner"
                ]
              },
              {
                "flags": [
                  "shared_credit"
                ]
              },
              {
                "flags": [
                  "collective_credit"
                ]
              }
            ]
          }
        }
      ],
      [
        {
          "scene": "partner-counter",
          "when": {
            "flags": [
              "partner_refused"
            ],
            "notFlags": [
              "partner_counter_done"
            ]
          }
        }
      ],
      [
        {
          "scene": "heritage",
          "when": {
            "flags": [
              "cd"
            ]
          }
        },
        {
          "scene": "stake",
          "when": {
            "min": {
              "cm": 6,
              "cr": 6
            },
            "notFlags": [
              "paused_label"
            ]
          }
        }
      ],
      [
        {
          "scene": "story",
          "when": {
            "flags": [
              "cd"
            ]
          }
        },
        {
          "scene": "forward"
        }
      ],
      [
        {
          "scene": "showroom-selection",
          "when": {
            "flags": [
              "shared_showroom"
            ]
          }
        }
      ],
      [
        {
          "scene": "reverse-rope",
          "when": {
            "flags": [
              "commissioning_authority"
            ]
          }
        },
        {
          "scene": "access-rope"
        }
      ]
    ],
    "house": [
      [
        {
          "scene": "h-outlets"
        }
      ],
      [
        {
          "scene": "h-outlet-pressure",
          "when": {
            "any": [
              {
                "picked": [
                  "h-outlets.1"
                ]
              },
              {
                "picked": [
                  "h-outlets.3"
                ]
              }
            ]
          }
        }
      ],
      [
        {
          "scene": "h-street-look"
        }
      ],
      [
        {
          "scene": "h-monogram"
        }
      ],
      [
        {
          "scene": "h-generation-gap"
        }
      ],
      [
        {
          "scene": "h-archive",
          "when": {
            "picked": [
              "h-monogram.3"
            ]
          }
        }
      ],
      [
        {
          "scene": "h-paris"
        }
      ],
      [
        {
          "scene": "h-sweatshirt"
        }
      ],
      [
        {
          "scene": "h-committee"
        }
      ],
      [
        {
          "scene": "h-official"
        }
      ],
      [
        {
          "scene": "h-coalition"
        }
      ],
      [
        {
          "scene": "h-collab"
        }
      ],
      [
        {
          "scene": "h-bomber"
        }
      ],
      [
        {
          "scene": "h-board-review",
          "when": {
            "notFlags": [
              "joint_mandate"
            ]
          }
        }
      ],
      [
        {
          "scene": "h-hire"
        }
      ],
      [
        {
          "scene": "h-codes",
          "when": {
            "flags": [
              "hired"
            ]
          }
        },
        {
          "scene": "h-stake"
        }
      ],
      [
        {
          "scene": "h-workshop",
          "when": {
            "flags": [
              "hired"
            ]
          }
        }
      ],
      [
        {
          "scene": "h-story",
          "when": {
            "flags": [
              "hired"
            ]
          }
        },
        {
          "scene": "h-drops"
        }
      ],
      [
        {
          "scene": "h-final-rope"
        }
      ]
    ]
  },
  "scenes": {
    "copy": {
      "id": "copy",
      "role": "street",
      "year": 2010,
      "title": "Your print in Paris",
      "location": "Basement studio",
      "setup": "You and Maya print forty shirts a week in a basement. Maison Vauclair has dressed people in Paris for 160 years.",
      "dialogue": [
        [
          "MAYA",
          "Forty shirts. Rent’s due. Think we’ll sell them all?"
        ],
        [
          "YOU",
          "Maya, look. That’s our print on Vauclair’s runway."
        ],
        [
          "CAPTION",
          "In the basement, the ink is still wet. In Paris, the cameras are flashing."
        ],
        [
          "MAYA",
          "They have a palace. We have a damp ceiling. Do we post the photos, call a lawyer or get back to printing?"
        ]
      ],
      "choices": [
        {
          "l": "Post our shirt beside the runway photo",
          "tg": "ctx",
          "e": {
            "cr": 2
          },
          "o": "The comparison spreads through the forums. Someone posts a photograph of your original tee from last summer. Vauclair declines to comment.",
          "id": "copy.1",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        },
        {
          "l": "Have a lawyer write to Vauclair",
          "tg": "ctx",
          "e": {
            "$": -2
          },
          "o": "Vauclair’s lawyers deny copying your print and question your right to use your own logo. Your lawyer asks for more money to keep fighting.",
          "id": "copy.2",
          "finance": {
            "reason": "Legal retainer",
            "kind": "operations"
          }
        },
        {
          "l": "Print a new design and sell it this weekend",
          "tg": "roots",
          "e": {
            "cr": 1,
            "$": 1
          },
          "o": "The new shirts sell out by Sunday. An old customer writes, “Glad you’re still doing your thing.”",
          "id": "copy.3",
          "finance": {
            "reason": "Net proceeds from the new tee run",
            "kind": "operations"
          }
        }
      ],
      "source": "v2 choices / v10 dialogue, adapted where documented",
      "act": 1
    },
    "make": {
      "id": "make",
      "role": "street",
      "year": 2011,
      "title": "Who makes the shirts?",
      "location": "Sample room",
      "setup": "Luc runs a local print shop. He shows you a sample of the fabric an Italian factory wants to sell you.",
      "dialogue": [
        [
          "LUC",
          "Feel this. Italian cloth. Makes you want to apologize to your old shirts."
        ],
        [
          "YOU",
          "At that price, I might have to apologize to my customers."
        ],
        [
          "LUC",
          "I can print them here for less. Feel the difference at the seam."
        ],
        [
          "YOU",
          "So what goes on the price tag? I’ve seen a local tee sell for as much as an Italian one."
        ]
      ],
      "choices": [
        {
          "l": "Pay for Italian samples and reserve factory time",
          "tg": "weave",
          "e": {
            "cm": 2,
            "$": -3
          },
          "o": "The Italian factory sends samples with finer stitching than you can get locally. A buyer asks who made them. Your deposit leaves less cash for production.",
          "id": "make.1",
          "finance": {
            "reason": "Italian sampling and production deposit",
            "kind": "operations"
          }
        },
        {
          "l": "Print with Luc and sell affordable tees",
          "tg": "roots",
          "e": {
            "cr": 1,
            "$": 2
          },
          "o": "Luc delivers a box on Friday. The regulars can still afford the tees. The fashion desk never replies to your email.",
          "id": "make.2",
          "finance": {
            "reason": "Net proceeds from affordable local tees",
            "kind": "operations"
          }
        },
        {
          "l": "Charge luxury prices for Luc’s locally printed tees",
          "tg": "weave",
          "e": {
            "cm": 1,
            "cr": -1,
            "$": 3
          },
          "o": "A fashion buyer takes a second look at your shirts. Regulars ask why the same local printing now costs so much.",
          "id": "make.3",
          "finance": {
            "reason": "Net proceeds at higher prices",
            "kind": "operations"
          }
        }
      ],
      "source": "v2 choices / v10 dialogue, adapted where documented",
      "act": 1
    },
    "mood": {
      "id": "mood",
      "role": "street",
      "year": 2011,
      "title": "The next collection",
      "location": "Studio wall",
      "setup": "Your crew is looking for an idea that will make people recognize your next collection.",
      "dialogue": [
        [
          "MAYA",
          "I took down our board of sketches and photos. It looked like a catalogue of other people’s ideas."
        ],
        [
          "YOU",
          "You left the climbing jacket."
        ],
        [
          "MAYA",
          "And the artist’s invitation. She wants to work with us. Please tell me you’re not wearing that wrench."
        ],
        [
          "YOU",
          "It’s a perfectly good necklace."
        ]
      ],
      "choices": [
        {
          "l": "Commission an artist for the collection",
          "tg": "logic",
          "e": {
            "cm": 2,
            "$": -1
          },
          "o": "A fashion editor sees the artist at your photo shoot and puts your collection alongside the experimental designers.",
          "id": "mood.1",
          "finance": {
            "reason": "Artist fee and shoot",
            "kind": "operations"
          }
        },
        {
          "l": "Borrow shapes from climbing gear and surplus uniforms",
          "tg": "roots",
          "e": {
            "cr": 2
          },
          "o": "A customer spots the clasp from a climbing harness on your jacket and posts the two pictures together.",
          "id": "mood.2",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        },
        {
          "l": "Turn the wrench into a fashion accessory",
          "tg": "reconf",
          "e": {
            "cm": 1,
            "cr": 1
          },
          "o": "A critic photographs the wrench on its pedestal. “Can a tool from the hardware store be a luxury accessory?”",
          "id": "mood.3",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        }
      ],
      "source": "v2 choices / v10 dialogue, adapted where documented",
      "act": 1
    },
    "night": {
      "id": "night",
      "role": "street",
      "year": 2012,
      "title": "After hours",
      "location": "After hours",
      "setup": "Your friends are DJs, tattoo artists and rappers. The scene around the clothes matters as much as the clothes.",
      "dialogue": [
        [
          "CAPTION",
          "Your shirts are all over the dance floor."
        ],
        [
          "DJ",
          "Rafi needs tour shirts. Ines has room at her tattoo studio."
        ],
        [
          "YOU",
          "We could run our own night. I know two designers who’d split the door."
        ],
        [
          "DJ",
          "I’m in. But you’ve only got so many weekends."
        ]
      ],
      "choices": [
        {
          "l": "Run ticketed nights with two designer friends",
          "tg": "fields",
          "e": {
            "cr": 2,
            "$": 1
          },
          "o": "Your nights draw a regular crowd. By the third week, half the dance floor is wearing your shirts.",
          "id": "night.1",
          "finance": {
            "reason": "Net club-night takings",
            "kind": "operations"
          }
        },
        {
          "l": "Make and sell tour shirts with Rafi",
          "tg": "fields",
          "e": {
            "cr": 1,
            "$": 2
          },
          "f": "rapper",
          "o": "At the third show, the last shirt sells before Rafi walks onstage. He asks you to stay after the set.",
          "id": "night.2",
          "finance": {
            "reason": "Net tour merchandise proceeds",
            "kind": "operations"
          }
        },
        {
          "l": "Learn to draw tattoo designs with Ines",
          "tg": "fields",
          "e": {
            "cr": 2
          },
          "o": "Ines shows you how to transfer a drawing to fabric. A few of her regulars gather around to see your first sample.",
          "id": "night.3",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        }
      ],
      "source": "v2 choices / v10 dialogue, adapted where documented",
      "act": 1
    },
    "shelf": {
      "id": "shelf",
      "role": "street",
      "year": 2013,
      "title": "No room on the luxury floor",
      "location": "Luxury boutique",
      "setup": "A department store will stock your label, but the buyer has a particular floor in mind.",
      "dialogue": [
        [
          "BUYER",
          "I like the clothes. But they’re not quite fashion."
        ],
        [
          "YOU",
          "They’re hanging on hangers. What else do they need?"
        ],
        [
          "BUYER",
          "Our luxury floor is full. I can offer you a rack in casualwear."
        ],
        [
          "YOU",
          "Or we sell online. Or give a DJ and a tattoo artist the keys to an empty shop for a weekend."
        ]
      ],
      "choices": [
        {
          "l": "Sell small batches on your website",
          "tg": "alt",
          "e": {
            "cr": 1,
            "$": 3
          },
          "o": "Customers buy each small batch within minutes. You can release new clothes between fashion seasons.",
          "id": "shelf.1",
          "finance": {
            "reason": "Net direct-to-customer sales",
            "kind": "operations"
          }
        },
        {
          "l": "Open a pop-up with a tattoo artist and a DJ",
          "tg": "alt",
          "e": {
            "cr": 2,
            "cm": 1,
            "$": -1
          },
          "o": "The line goes around the block. A luxury retailer asks about a temporary space next spring.",
          "id": "shelf.2",
          "finance": {
            "reason": "Pop-up costs after takings",
            "kind": "operations"
          }
        },
        {
          "l": "Sell on the department store’s casualwear floor",
          "tg": "weave",
          "e": {
            "cm": 1,
            "cr": -1,
            "$": 2
          },
          "o": "The store pays for its first order. Your rack sits between two mall brands in casualwear.",
          "id": "shelf.3",
          "finance": {
            "reason": "Net department-store orders",
            "kind": "operations"
          }
        }
      ],
      "source": "v2 choices / v10 dialogue, adapted where documented",
      "act": 2
    },
    "post": {
      "id": "post",
      "role": "street",
      "year": 2013,
      "title": "Twelve hoodies left",
      "location": "Phone screen",
      "setup": "A famous rapper posts a photo in your hoodie. Your phone will not stop buzzing.",
      "dialogue": [
        [
          "PHONE",
          "Buzz. Buzz. Buzz."
        ],
        [
          "FRIEND",
          "A rapper just posted a photo in your hoodie. Look at the orders."
        ],
        [
          "YOU",
          "Twelve left. Not twelve hundred."
        ],
        [
          "FRIEND",
          "The fashion desk wants samples, too. Can you afford another batch?"
        ]
      ],
      "choices": [
        {
          "l": "Repost the photo and sell the last twelve",
          "tg": "alt",
          "e": {
            "cr": 2,
            "$": 2
          },
          "bonus": "rapper",
          "o": "The hoodie sells out. The fashion desk’s sample request sits unanswered while you pack orders.",
          "id": "post.1",
          "finance": {
            "reason": "Net hoodie sales",
            "kind": "operations"
          }
        },
        {
          "l": "Send hoodies to critics instead of selling them",
          "tg": "weave",
          "e": {
            "cm": 1,
            "$": -1
          },
          "o": "Two critics reply to your samples. One asks for an invitation to the next collection.",
          "id": "post.2",
          "finance": {
            "reason": "Samples and postage",
            "kind": "operations"
          }
        },
        {
          "l": "Order another batch and set aside press samples",
          "tg": "alt",
          "e": {
            "cr": 1,
            "cm": 1,
            "$": -1
          },
          "o": "You hold back samples for the critics and pay to produce more hoodies. Orders keep moving, but there is less cash for the next collection.",
          "id": "post.3",
          "finance": {
            "reason": "Extra production and press samples",
            "kind": "operations"
          }
        }
      ],
      "source": "v2 choices / v10 dialogue, adapted where documented",
      "variants": [
        {
          "when": {
            "picked": [
              "night.2"
            ]
          },
          "replace": [
            [
              "RAFI",
              "Remember the tour shirts? I posted the hoodie. My phone is melting."
            ],
            [
              "YOU",
              "I have twelve left. Not twelve hundred."
            ],
            [
              "RAFI",
              "The fashion desk wants samples, too. Do I tell them to wait for another batch?"
            ]
          ]
        }
      ],
      "act": 2
    },
    "paris": {
      "id": "paris",
      "role": "street",
      "year": 2014,
      "title": "Six minutes in Paris",
      "location": "Paris Fashion Week",
      "setup": "A label has cancelled an independent show during Paris Fashion Week. You can take its place, but the show is outside the official schedule.",
      "dialogue": [
        [
          "SHOW PRODUCER",
          "A label dropped out. Want its slot during Paris Fashion Week?"
        ],
        [
          "YOU",
          "Six minutes in Paris. How much?"
        ],
        [
          "SHOW PRODUCER",
          "Five thousand for the runway. Two thousand to meet buyers in a showroom."
        ],
        [
          "YOU",
          "Five thousand? I could stay home and sell online without ironing a single shirt."
        ]
      ],
      "choices": [
        {
          "l": "Stage the runway show",
          "tg": "weave",
          "e": {
            "cm": 2,
            "$": -5
          },
          "f": "show",
          "o": "The runway exposes the collection to a wider audience. Its reception depends on the credibility you bring to it.",
          "id": "paris.1",
          "finance": {
            "reason": "Runway production and travel",
            "kind": "operations"
          }
        },
        {
          "l": "Meet buyers in a Paris showroom",
          "tg": "weave",
          "e": {
            "cm": 1,
            "$": -2
          },
          "o": "Three boutiques place small orders. They’ll pay you next season, after delivery.",
          "id": "paris.2",
          "finance": {
            "reason": "Showroom booking and travel",
            "kind": "operations"
          }
        },
        {
          "l": "Stay home and sell online during Fashion Week",
          "tg": "alt",
          "e": {
            "cr": 1,
            "$": 2
          },
          "o": "You pack online orders at home while the critics cover the Paris shows.",
          "id": "paris.3",
          "finance": {
            "reason": "Net online drop sales",
            "kind": "operations"
          }
        }
      ],
      "source": "v2 choices / v10 dialogue, adapted where documented",
      "variants": [
        {
          "when": {
            "picked": [
              "make.1"
            ]
          },
          "prepend": [
            "ELENA",
            "I can introduce you to a buyer who knows our factory. A runway is still your own expense."
          ]
        },
        {
          "when": {
            "picked": [
              "night.1"
            ]
          },
          "prepend": [
            "MAYA",
            "The DJ collective could bring an audience to a show outside the official schedule."
          ]
        },
        {
          "when": {
            "picked": [
              "mood.1"
            ]
          },
          "prepend": [
            "EDITOR",
            "Your art references have attracted interest. Buyers will still want to see the clothes."
          ]
        }
      ],
      "act": 2
    },
    "name": {
      "id": "name",
      "role": "street",
      "year": 2015,
      "title": "One name on the cover",
      "location": "Photo studio",
      "setup": "A magazine offers you a solo cover. A gallery has also invited you to show your paintings to editors.",
      "dialogue": [
        [
          "EDITOR",
          "We want your face on the cover. Readers want to meet the designer."
        ],
        [
          "YOU",
          "Maya and I drew the prints with our crew. We’ve talked about owning the designs together. Could we share the cover?"
        ],
        [
          "EDITOR",
          "One face gets the cover. I can name everyone inside."
        ],
        [
          "YOU",
          "The gallery offered to show my paintings. I could meet the fashion press there instead."
        ]
      ],
      "choices": [
        {
          "l": "Take the cover and put your name on the label",
          "tg": "logic",
          "e": {
            "cm": 1,
            "cr": 0
          },
          "o": "Your portrait runs next to the collection. The editor calls you a designer by name. Maya leaves a copy of the magazine on your desk without comment.",
          "id": "name.1",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        },
        {
          "l": "Skip the cover and exhibit your paintings",
          "tg": "logic",
          "e": {
            "cm": 2,
            "$": -2
          },
          "o": "At your exhibition, an editor who ignored your emails asks to see the collection.",
          "id": "name.2",
          "finance": {
            "reason": "Gallery and exhibition costs",
            "kind": "operations"
          }
        },
        {
          "l": "Credit the whole team and share ownership of the designs",
          "tg": "roots",
          "e": {
            "cr": 1
          },
          "o": "The magazine names the whole crew. You all sign an agreement giving each of you a vote on deals involving those designs.",
          "id": "name.3",
          "f": "collective_credit",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        }
      ],
      "source": "v2 choices / v10 dialogue, adapted where documented",
      "act": 2,
      "variants": [
        {
          "when": {
            "flags": [
              "crew_credit"
            ]
          },
          "prepend": [
            "MAYA",
            "That local magazine managed to print more than one name."
          ]
        },
        {
          "when": {
            "flags": [
              "public_face"
            ]
          },
          "prepend": [
            "MAYA",
            "The local magazine put you in the headline. Will this one name the rest of us?"
          ]
        }
      ]
    },
    "couture": {
      "id": "couture",
      "role": "street",
      "year": 2016,
      "title": "Couture week",
      "location": "Couture week",
      "setup": "You have been invited to show during Paris couture week, when luxury houses present their most elaborate handmade clothes.",
      "dialogue": [
        [
          "PRODUCER",
          "Look at this. Your name, on a couture-week invitation."
        ],
        [
          "YOU",
          "Do they know I make sweatshirts?"
        ],
        [
          "PRODUCER",
          "They expect hand stitching. Imagine their faces if we sent them to the workwear floor of a department store."
        ],
        [
          "YOU",
          "Or give a sweatshirt the grand entrance of a wedding gown."
        ]
      ],
      "choices": [
        {
          "l": "Stage a workwear show in a department store",
          "tg": "reconf",
          "e": {
            "cm": 2,
            "cr": 2,
            "$": -3
          },
          "o": "Workwear comes down a runway between department-store racks. A critic asks why the clothes upstairs should count as fashion and these should not.",
          "id": "couture.1",
          "finance": {
            "reason": "Show production costs",
            "kind": "operations"
          }
        },
        {
          "l": "Use everyday clothes to poke fun at luxury fashion",
          "tg": "reconf",
          "e": {
            "cm": 1,
            "cr": 1
          },
          "o": "A critic photographs the hoodie as if it were a gallery piece. Another calls it a joke. Both stay to look at the rest.",
          "id": "couture.2",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        },
        {
          "l": "Show a hand-finished couture collection",
          "tg": "weave",
          "e": {
            "cm": 2,
            "cr": -2,
            "$": -2
          },
          "o": "The hand-finished pieces make the reviews. Under the photographs, familiar names from the old forum ask where the label they knew went.",
          "id": "couture.3",
          "finance": {
            "reason": "Hand-finishing and materials",
            "kind": "operations"
          }
        }
      ],
      "source": "v2 choices / v10 dialogue, adapted where documented",
      "act": 2
    },
    "collab": {
      "id": "collab",
      "role": "street",
      "year": 2017,
      "title": "A season with Vauclair",
      "location": "Vauclair pop-up",
      "setup": "Vauclair wants six pieces for its own pop-up stores. The proposal covers one season.",
      "dialogue": [
        [
          "VAUCLAIR REPRESENTATIVE",
          "Six pieces. One season in our pop-ups. Both names on the label."
        ],
        [
          "YOU",
          "Could we put both names on every collection?"
        ],
        [
          "VAUCLAIR REPRESENTATIVE",
          "Let’s not get ahead of ourselves."
        ],
        [
          "YOU",
          "So our name comes off the label after one season?"
        ]
      ],
      "choices": [
        {
          "l": "Accept the one-season deal",
          "tg": "comp",
          "e": {
            "st": 1,
            "$": 4,
            "au": -1
          },
          "f": "collab",
          "o": "The six pieces sell out. Both names appear on the tags. You and Vauclair share the rights to those six designs.",
          "id": "collab.1",
          "requires": {
            "notFlags": [
              "exclusive_distribution"
            ]
          },
          "reason": "Your distributor has the only right to sell your clothes. Ask permission first.",
          "finance": {
            "reason": "Net small joint collection proceeds",
            "kind": "operations"
          }
        },
        {
          "l": "Ask for both names on every collection, risking the deal",
          "tg": "amb",
          "e": {
            "au": 0
          },
          "ok": {
            "st": 1,
            "$": 2
          },
          "okf": "collab",
          "o": "You ask Vauclair to put both names on every main collection.",
          "id": "collab.2",
          "test": {
            "min": {
              "cr": 8
            }
          },
          "requires": {
            "notFlags": [
              "shared_credit",
              "collective_credit",
              "rafi_partner",
              "exclusive_distribution"
            ]
          },
          "reason": "Your existing contracts rule out a permanent deal.",
          "finance": {
            "reason": "Net proceeds if the house agrees",
            "kind": "operations"
          }
        },
        {
          "l": "Decline the collaboration",
          "tg": "indep",
          "e": {
            "au": 1
          },
          "o": "You turn down the deal. Vauclair signs another streetwear label.",
          "id": "collab.3",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        },
        {
          "id": "collab.4",
          "l": "Pay the distributor’s fee and accept one season",
          "tg": "comp",
          "e": {
            "st": 1,
            "$": 3,
            "au": -1
          },
          "f": "collab",
          "grant": [
            "distributor_exception"
          ],
          "requires": {
            "flags": [
              "exclusive_distribution"
            ],
            "min": {
              "$": 1
            }
          },
          "reason": "You need some cash to ask your distributor to change the deal.",
          "o": "You pay the distributor $1,000 for permission to sell these six pieces through Vauclair.",
          "visibleWhen": {
            "flags": [
              "exclusive_distribution"
            ]
          },
          "finance": {
            "reason": "Income from the joint collection after the distributor’s fee",
            "kind": "operations"
          }
        }
      ],
      "source": "v2 choices / v10 dialogue, adapted where documented",
      "variants": [
        {
          "when": {
            "picked": [
              "legal-reply.1"
            ]
          },
          "prepend": [
            "VAUCLAIR REPRESENTATIVE",
            "We settled the dispute over that first shirt. This time, let’s agree on whose name goes on the tag."
          ]
        },
        {
          "when": {
            "picked": [
              "copy.1"
            ]
          },
          "prepend": [
            "VAUCLAIR REPRESENTATIVE",
            "Your old comparison still turns up whenever we post. We both remember that shirt."
          ]
        },
        {
          "when": {
            "picked": [
              "copy.2"
            ]
          },
          "prepend": [
            "VAUCLAIR REPRESENTATIVE",
            "I remember the letter you sent about that first shirt. Let’s put the terms in writing this time."
          ]
        },
        {
          "when": {
            "picked": [
              "copy.3"
            ]
          },
          "prepend": [
            "VAUCLAIR REPRESENTATIVE",
            "We’ve watched your collections for a while. We never did talk about that first graphic."
          ]
        }
      ],
      "act": 3
    },
    "bomber": {
      "id": "bomber",
      "role": "street",
      "year": 2017,
      "title": "The $30,000 bomber",
      "location": "Vauclair flagship",
      "setup": "The house releases its own take on your signature bomber, lined in mink, at thirty thousand dollars.",
      "dialogue": [
        [
          "FRIEND",
          "Look at that bomber. Mink lining."
        ],
        [
          "YOU",
          "Thirty thousand dollars. We based ours on a surplus jacket."
        ],
        [
          "FRIEND",
          "Raise your price or make fewer jackets and the resellers will do it for you."
        ],
        [
          "YOU",
          "I’d like the people who bought our first one to afford the next one."
        ]
      ],
      "choices": [
        {
          "l": "Raise the price of your bomber",
          "tg": "weave",
          "e": {
            "cm": 1,
            "cr": -2,
            "$": 2
          },
          "o": "The extra margin helps pay for the next run. Several regulars leave without buying when they see the new price.",
          "id": "bomber.1",
          "finance": {
            "reason": "Extra net margin on sales",
            "kind": "operations"
          }
        },
        {
          "l": "Limit supply and let buyers resell the jackets",
          "tg": "access",
          "e": {
            "cr": 2,
            "$": 1
          },
          "o": "The jackets sell out. Resellers raise the price beyond what some of your regulars can pay.",
          "id": "bomber.2",
          "finance": {
            "reason": "Net proceeds from your initial sales; resale premiums go to resellers",
            "kind": "operations"
          }
        },
        {
          "l": "Keep your price and release schedule",
          "tg": "excl",
          "e": {},
          "o": "Your regulars can still afford the jacket. Shoppers who want the mink version go to Vauclair.",
          "id": "bomber.3",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        }
      ],
      "source": "v2 choices / v10 dialogue, adapted where documented",
      "act": 3
    },
    "offer": {
      "id": "offer",
      "role": "street",
      "year": 2018,
      "title": "The offer",
      "location": "Executive offices",
      "setup": "Maison Vauclair asks you to become artistic director of menswear. The fashion press is ready to call it history.",
      "dialogue": [
        [
          "VAUCLAIR CHAIR",
          "We want you to lead menswear at Vauclair. First show in January."
        ],
        [
          "YOU",
          "What happens to my label if I say yes?"
        ],
        [
          "VAUCLAIR CHAIR",
          "You keep it. Vauclair pays for its own collections. You get a bonus for launching on time. Our cutters get a say in the fit."
        ],
        [
          "YOU",
          "So I get the keys to the workshop. Who gets the last word at a fitting?"
        ]
      ],
      "choices": [
        {
          "l": "Become Vauclair’s menswear director",
          "tg": "defer",
          "e": {
            "st": 1,
            "au": -2,
            "$": 5
          },
          "f": "cd",
          "o": "You lead menswear at Vauclair. You put $5,000 of your pay into your label. An on-time launch earns you another $1,000.",
          "id": "offer.1",
          "requires": {
            "any": [
              {
                "notFlags": [
                  "rafi_partner",
                  "shared_credit",
                  "collective_credit"
                ]
              },
              {
                "flags": [
                  "partner_consent"
                ]
              },
              {
                "flags": [
                  "rights_ringfenced"
                ]
              }
            ]
          },
          "reason": "Your partners haven’t released the shared designs.",
          "grant": [
            "commissioning_authority"
          ],
          "finance": {
            "reason": "Portion of director compensation available for your own practice",
            "kind": "contribution"
          }
        },
        {
          "l": "Decline and keep running your label",
          "tg": "indep",
          "e": {
            "au": 1
          },
          "o": "You turn down the job. You keep running your label under your existing agreements.",
          "id": "offer.2",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        }
      ],
      "source": "v2 choices / v10 dialogue, adapted where documented",
      "act": 3,
      "variants": [
        {
          "when": {
            "flags": [
              "rights_preserved"
            ]
          },
          "replace": [
            [
              "VAUCLAIR CHAIR",
              "We want you to lead menswear. Can you sign for the designs you’d bring to Vauclair?"
            ],
            [
              "YOU",
              "We agreed to keep the collection together. I can’t sign for everyone."
            ],
            [
              "VAUCLAIR CHAIR",
              "Then we can’t offer you the job on those terms."
            ],
            [
              "YOU",
              "I gave them my word. The label stays with us."
            ]
          ]
        }
      ]
    },
    "heritage": {
      "id": "heritage",
      "role": "street",
      "year": 2019,
      "title": "The signature shoulder",
      "location": "Heritage workshop",
      "setup": "Your first collections must read as Vauclair. Clients and critics expect the heritage.",
      "dialogue": [
        [
          "WORKSHOP DIRECTOR",
          "That shoulder took twenty years to perfect."
        ],
        [
          "YOU",
          "I want it to fall differently."
        ],
        [
          "WORKSHOP DIRECTOR",
          "Then come downstairs. Show the cutters what you mean."
        ]
      ],
      "choices": [
        {
          "l": "Keep Vauclair’s signature cut",
          "tg": "legacy",
          "e": {
            "au": -1
          },
          "o": "The buyers recognize the Vauclair jacket at once. You can barely see your own ideas in the finished piece.",
          "id": "heritage.1",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        },
        {
          "l": "Ask the cutters to try a looser shoulder",
          "tg": "subvert",
          "e": {},
          "ok": {
            "au": 2
          },
          "o": "You ask the cutters to try a looser shoulder on Vauclair’s jacket.",
          "id": "heritage.2",
          "test": {
            "min": {
              "cr": 7
            }
          },
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        }
      ],
      "source": "v2 choices / v10 dialogue, adapted where documented",
      "act": 4
    },
    "story": {
      "id": "story",
      "role": "street",
      "year": 2019,
      "title": "Who gets the credit?",
      "location": "Press interview",
      "setup": "A reporter wants to tell the story of your rise from a basement to Vauclair.",
      "dialogue": [
        [
          "REPORTER",
          "From basement to Paris. I’ve got the headline already."
        ],
        [
          "YOU",
          "My crew helped. So did the committee that gave us a place at couture week. I could pay for two scholarships and introduce you to the designers."
        ],
        [
          "REPORTER",
          "I have eight hundred words. You, the committee or those two designers?"
        ]
      ],
      "choices": [
        {
          "l": "Let the reporter tell a rags-to-riches story",
          "tg": "token",
          "e": {
            "au": -1
          },
          "o": "The article makes it sound as if you did it all alone. A cutter folds the magazine shut. “Next time you want to change a pattern, bring it to us first.”",
          "id": "story.1",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        },
        {
          "l": "Name the people who decide who shows in Paris",
          "tg": "critique",
          "e": {
            "au": 1,
            "cr": 1
          },
          "o": "You name the people who gave you a place at couture week. The head cutter puts the article on your table. “You remembered who opened the door. Let’s try that new cut.”",
          "id": "story.2",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        },
        {
          "l": "Fund scholarships and introduce the recipients to the reporter",
          "tg": "auto",
          "e": {
            "au": 1,
            "cr": 1,
            "$": -3
          },
          "o": "You fund two scholarships and introduce the designers to the reporter. The head cutter offers them a fitting and gives you the lead on the next sample.",
          "id": "story.3",
          "finance": {
            "reason": "Scholarship funding",
            "kind": "operations"
          }
        }
      ],
      "source": "v2 choices / v10 dialogue, adapted where documented",
      "act": 4
    },
    "stake": {
      "id": "stake",
      "role": "street",
      "year": 2019,
      "title": "The price of control",
      "location": "Investment meeting",
      "setup": "A luxury group offers to buy a majority stake in your label.",
      "dialogue": [
        [
          "INVESTOR",
          "Our group will open three stores for you. We want 51% of the label."
        ],
        [
          "YOU",
          "What if I sell you less? I could always grow one collection at a time."
        ],
        [
          "INVESTOR",
          "At 51%, our board has the last word. With a smaller stake, we’ll advise you. You decide."
        ],
        [
          "YOU",
          "The music and tech investors offered less. They’ll back a collection before a single store places an order."
        ]
      ],
      "choices": [
        {
          "l": "Sell 51% and hand over control",
          "tg": "control",
          "e": {
            "$": 10,
            "au": -3
          },
          "f": "sold",
          "o": "The buyer owns 51% of the label and controls the business.",
          "id": "stake.1",
          "requires": {
            "any": [
              {
                "notFlags": [
                  "rafi_partner",
                  "shared_credit",
                  "collective_credit"
                ]
              },
              {
                "flags": [
                  "partner_consent"
                ]
              },
              {
                "flags": [
                  "rights_ringfenced"
                ]
              }
            ]
          },
          "reason": "You cannot sell the shared designs without your partners’ agreement.",
          "finance": {
            "reason": "Proceeds available from selling control; future earnings are shared",
            "kind": "capital"
          }
        },
        {
          "l": "Sell a minority share and keep creative control",
          "tg": "indep",
          "e": {
            "$": 4
          },
          "o": "The investor owns a smaller share. You keep the final say on your own designs.",
          "id": "stake.2",
          "finance": {
            "reason": "Minority investment proceeds available for the business",
            "kind": "capital"
          }
        },
        {
          "l": "Take less from music and tech investors for room to experiment",
          "tg": "indep",
          "e": {
            "$": 3,
            "au": 1
          },
          "o": "The music and tech investors take a stake and fund the next collection. You keep design approval.",
          "id": "stake.3",
          "finance": {
            "reason": "New investor capital; not operating income",
            "kind": "capital"
          }
        },
        {
          "l": "Turn down investment and grow from sales",
          "tg": "indep",
          "e": {},
          "f": "self_funded",
          "o": "You turn down the offer to open three stores. You keep the whole label and will pay for the next collection with your own cash and sales.",
          "id": "stake.4",
          "finance": {
            "reason": "No new capital or change in ownership",
            "kind": "operations"
          }
        }
      ],
      "source": "v2 choices / v10 dialogue, adapted where documented",
      "variants": [
        {
          "when": {
            "flags": [
              "partner_consent"
            ]
          },
          "prepend": [
            "COUNSEL",
            "Your partners signed. The sale can include the designs you agreed on."
          ]
        },
        {
          "when": {
            "flags": [
              "rights_ringfenced"
            ]
          },
          "prepend": [
            "COUNSEL",
            "The buyer gets none of the shared designs or votes you promised your partners."
          ]
        },
        {
          "when": {
            "flags": [
              "rafi_partner"
            ]
          },
          "prepend": [
            "RAFI",
            "That collection is still ours. No one has permission to sell it without both of us."
          ]
        },
        {
          "when": {
            "flags": [
              "shared_credit"
            ]
          },
          "prepend": [
            "MAYA",
            "Our creative agreement still stands. Any sale has to preserve it."
          ]
        },
        {
          "when": {
            "flags": [
              "collective_credit"
            ]
          },
          "prepend": [
            "COUNSEL",
            "The crew still owns its work together. A buyer needs their signatures."
          ]
        }
      ],
      "act": 4
    },
    "forward": {
      "id": "forward",
      "role": "street",
      "year": 2019,
      "title": "Who gets a start?",
      "location": "Back at the studio",
      "setup": "Lina, a young designer, brings her sketchbook to your studio.",
      "dialogue": [
        [
          "LINA",
          "I still have your first shirt. The print is nearly gone."
        ],
        [
          "YOU",
          "That shirt paid our rent. I’ve been offered a commission, but I could make time to teach."
        ],
        [
          "LINA",
          "Could you help pay for training? Or hire me to draw prints? I brought my sketchbook."
        ]
      ],
      "choices": [
        {
          "l": "Fund scholarships and mentor young designers",
          "tg": "auto",
          "e": {
            "$": -3,
            "au": 1,
            "cr": 1
          },
          "o": "You fund two scholarships. Every Friday morning, you meet Lina and the other designer to go through their sketches.",
          "id": "forward.1",
          "finance": {
            "reason": "Scholarships and mentoring budget",
            "kind": "operations"
          }
        },
        {
          "l": "Take a paid design job instead of mentoring",
          "tg": "roots",
          "e": {
            "$": 2
          },
          "o": "You take the commission. Lina leaves with her sketchbook and a promise to show you what she makes.",
          "id": "forward.2",
          "finance": {
            "reason": "Paid work contributed to available funds",
            "kind": "contribution"
          }
        },
        {
          "l": "Hire new designers and choose which prints to produce",
          "tg": "control",
          "e": {
            "$": -2
          },
          "o": "Three designers join your team, including Lina. You choose two prints and promise to put each designer’s name on their work.",
          "f": "commissioning_authority",
          "requires": {
            "min": {
              "$": 6,
              "cr": 6,
              "cm": 6
            },
            "notFlags": [
              "paused_label",
              "sold"
            ]
          },
          "reason": "You need a working independent label, enough orders and enough money to hire.",
          "id": "forward.3",
          "finance": {
            "reason": "Design team costs",
            "kind": "operations"
          }
        }
      ],
      "source": "v2 choices / v10 dialogue, adapted where documented",
      "variants": [
        {
          "when": {
            "flags": [
              "paused_label"
            ]
          },
          "replace": [
            [
              "LINA",
              "I kept one of your first tees. I’m trying to start my own label."
            ],
            [
              "YOU",
              "Mine is on hold. I still have work, just not a collection every season."
            ],
            [
              "LINA",
              "Would you have time to help someone like me?"
            ]
          ]
        },
        {
          "when": {
            "flags": [
              "shared_showroom"
            ]
          },
          "prepend": [
            "LINA",
            "You set up a showroom for small labels. How do you decide who gets a rack?"
          ]
        }
      ],
      "act": 4
    },
    "h-outlets": {
      "id": "h-outlets",
      "role": "house",
      "year": 2010,
      "title": "The outlet dilemma",
      "location": "Vauclair headquarters",
      "setup": "2010. You chair Maison Vauclair, a profitable 160-year-old fashion house. Its name still carries prestige. The next generation is finding its heroes elsewhere.",
      "dialogue": [
        [
          "FINANCE DIRECTOR",
          "A small label says we copied its print. And we have twenty new outlets to approve."
        ],
        [
          "YOU",
          "More outlets? Our monogram is already half price next to a toaster."
        ],
        [
          "FINANCE DIRECTOR",
          "Outlets pay the bills. They also sell our logo for half the price."
        ],
        [
          "YOU",
          "We put their print on our runway. Young buyers still queue at their shop. Why?"
        ]
      ],
      "choices": [
        {
          "l": "Open twenty more outlets",
          "tg": "mass",
          "e": {
            "ex": -2
          },
          "o": "Twenty new outlets bring in more shoppers. A boutique client asks why she should pay full price for the same initials.",
          "id": "h-outlets.1"
        },
        {
          "l": "Close the outlets and retire the cheaper line",
          "tg": "bound",
          "e": {
            "ex": 2
          },
          "o": "You close the profitable outlets and stop making the cheaper line. Private clients return for fittings. Younger shoppers still walk past.",
          "id": "h-outlets.2"
        },
        {
          "l": "Keep the existing outlets and product lines",
          "tg": "mass",
          "e": {
            "ex": -1
          },
          "o": "The outlets keep making money. Boutique clients keep seeing the same initials on discounted clothes.",
          "id": "h-outlets.3"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 1,
      "variants": []
    },
    "h-street-look": {
      "id": "h-street-look",
      "role": "house",
      "year": 2011,
      "title": "The queue at the skate shop",
      "location": "Design studio",
      "setup": "A designer brings a photograph of a queue to a collection planning meeting.",
      "dialogue": [
        [
          "CREATIVE TEAM",
          "See this queue? It went right around the block."
        ],
        [
          "YOU",
          "What were they waiting for?"
        ],
        [
          "CREATIVE TEAM",
          "One hoodie. They knew who drew it, who sewed it, even where the cloth came from."
        ],
        [
          "YOU",
          "Six weeks to go. Do we call the designer, cut our own version or put the suits back in the show?"
        ]
      ],
      "choices": [
        {
          "l": "Adapt the skate label’s hoodie without hiring its designer",
          "tg": "coopt",
          "e": {
            "co": 1,
            "ex": -1
          },
          "o": "The fashion pages like the runway photographs. On a skate forum, someone posts a picture of your hoodie beside the original. The comment thread is less flattering.",
          "id": "h-street-look.1"
        },
        {
          "l": "Pay a skate designer to work with the house",
          "tg": "compat",
          "e": {
            "co": 2
          },
          "o": "The skate designer introduces your team to the artists behind the designs. Editors want to interview them about the collection.",
          "id": "h-street-look.2"
        },
        {
          "l": "Keep the runway focused on Vauclair classics",
          "tg": "bound",
          "e": {
            "ex": 1,
            "co": -1
          },
          "o": "Your regular clients place orders. The junior designers point out how few of those clients brought their children.",
          "id": "h-street-look.3"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 1,
      "variants": []
    },
    "h-monogram": {
      "id": "h-monogram",
      "role": "house",
      "year": 2012,
      "title": "Our initials on a skateboard",
      "location": "Archive office",
      "setup": "An unauthorized skateboard has appeared bearing the house pattern.",
      "dialogue": [
        [
          "LEGAL COUNSEL",
          "That’s our monogram. On a skateboard. We never agreed to this."
        ],
        [
          "YOU",
          "How many did they sell?"
        ],
        [
          "LEGAL COUNSEL",
          "They sold every board. Resale prices have doubled. Shall I tell them to stop using our initials?"
        ],
        [
          "YOU",
          "How much would it cost to get a few for the archive? I want our designers to see them."
        ]
      ],
      "choices": [
        {
          "l": "Demand that the skate label stop using your initials",
          "tg": "bound",
          "e": {
            "ex": 1,
            "co": -1
          },
          "o": "The skate label stops production. The remaining boards become collectors’ items. Skaters post your legal letter online as a joke.",
          "id": "h-monogram.1"
        },
        {
          "l": "Leave the boards in circulation",
          "tg": "compat",
          "e": {
            "ex": -1,
            "co": 1
          },
          "o": "Skaters who have never visited a boutique now know your pattern. Your lawyers warn that other labels may start using it too.",
          "id": "h-monogram.2"
        },
        {
          "l": "Buy a few boards for the archive",
          "tg": "watch",
          "e": {
            "ct": 1
          },
          "o": "The archivist buys several skateboards, records who made them and suggests inviting the makers to the studio.",
          "id": "h-monogram.3"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 1,
      "variants": []
    },
    "h-generation-gap": {
      "id": "h-generation-gap",
      "role": "house",
      "year": 2013,
      "title": "The generation gap",
      "location": "Market briefing",
      "setup": "Marketing reviews the next campaign with the chair. The team needs a clear message for a changing audience.",
      "dialogue": [
        [
          "MARKETING DIRECTOR",
          "Our clients love the bags. Their children call them “old money.”"
        ],
        [
          "YOU",
          "We built a business on that phrase."
        ],
        [
          "MARKETING DIRECTOR",
          "Their children follow a rapper who wears our bags. We could call him, film the makers or open a pop-up where he plays."
        ]
      ],
      "choices": [
        {
          "l": "Show the craft behind a Vauclair piece",
          "tg": "bound",
          "e": {
            "ex": 1,
            "co": -1
          },
          "o": "Private clients love the film. A younger viewer tags a friend. “Your grandmother would love this.”",
          "id": "h-generation-gap.1"
        },
        {
          "l": "Commission a campaign with a rapper",
          "tg": "newint",
          "e": {
            "co": 2,
            "ex": -1
          },
          "o": "Fans share the rapper’s campaign. Longtime clients ask if Vauclair is becoming a music brand. Marketing waits to see if the new fans buy anything.",
          "id": "h-generation-gap.2"
        },
        {
          "l": "Open pop-up shops and promote them on social media",
          "tg": "newint",
          "e": {
            "co": 1
          },
          "o": "A small crowd comes to your first pop-ups. Customers leave their email addresses so you can invite them back.",
          "id": "h-generation-gap.3"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 2,
      "variants": [],
      "memory": [
        [
          {
            "when": {
              "picked": [
                "h-street-look.1"
              ]
            },
            "line": [
              "MARKETING DIRECTOR",
              "The hoodie show gave us photographs, but the skate forums made clear that we still have work to do."
            ]
          },
          {
            "when": {
              "picked": [
                "h-street-look.2"
              ]
            },
            "line": [
              "MARKETING DIRECTOR",
              "The guest designer’s introductions helped. Let’s decide whether we want that relationship to grow."
            ]
          },
          {
            "when": {
              "picked": [
                "h-street-look.3"
              ]
            },
            "line": [
              "MARKETING DIRECTOR",
              "We kept the show traditional. Our regulars liked it. Their children stayed home."
            ]
          }
        ]
      ]
    },
    "h-paris": {
      "id": "h-paris",
      "role": "house",
      "year": 2014,
      "title": "The Paris calendar",
      "location": "Fashion Week committee",
      "setup": "The fashion week committee is reconsidering its official schedule in Paris.",
      "dialogue": [
        [
          "COMMITTEE MEMBER",
          "Streetwear labels want a place on the schedule. Two houses threaten to withdraw if we say yes."
        ],
        [
          "YOU",
          "The buyers are going to see those shows anyway."
        ],
        [
          "COMMITTEE MEMBER",
          "Our invitation goes on their posters. Do you want a vote today or an independent review first?"
        ]
      ],
      "choices": [
        {
          "l": "Lobby to keep streetwear off the official schedule",
          "tg": "bound",
          "e": {
            "ex": 1,
            "co": -1
          },
          "o": "The committee keeps streetwear off the official schedule. Buyers squeeze the independent shows between appointments. The labels know you opposed them.",
          "id": "h-paris.1"
        },
        {
          "l": "Vote to admit streetwear labels",
          "tg": "compat",
          "e": {
            "co": 1,
            "ex": -1
          },
          "o": "The list expands. Your collection is reviewed beside the newcomers’, and younger buyers start moving between the shows.",
          "id": "h-paris.2"
        },
        {
          "l": "Abstain and request an independent review",
          "tg": "watch",
          "e": {
            "ct": 1
          },
          "o": "You sit out the vote. An independent critic reports that buyers already take the streetwear shows seriously.",
          "id": "h-paris.3"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 2,
      "variants": [],
      "memory": [
        [
          {
            "when": {
              "flags": [
                "archive_dialogue"
              ]
            },
            "line": [
              "YOU",
              "Some of these designers are friends of the makers who exhibited in our archive. I am not keen to pretend we do not know them."
            ]
          },
          {
            "when": {
              "picked": [
                "h-monogram.1"
              ]
            },
            "line": [
              "YOU",
              "Our legal letter already made its way around that scene. They know where we stand."
            ]
          }
        ]
      ]
    },
    "h-sweatshirt": {
      "id": "h-sweatshirt",
      "role": "house",
      "year": 2015,
      "title": "The $580 sweatshirt",
      "location": "Merchandising office",
      "setup": "The merchandising team presents sales figures as the workshop prepares its annual investment request.",
      "dialogue": [
        [
          "MERCHANDISER",
          "This label sells thousands of sweatshirts at $580 each."
        ],
        [
          "YOU",
          "And if we saved the profits from bags and perfume for a partnership instead?"
        ],
        [
          "MERCHANDISER",
          "That fund could sit there for years. We can put hoodies and sneakers in stores this season."
        ],
        [
          "WORKSHOP DIRECTOR",
          "I need two machines. And someone to train the apprentices before our best cutters retire."
        ]
      ],
      "choices": [
        {
          "l": "Add luxury hoodies and sneakers to the main line",
          "tg": "coopt",
          "e": {
            "co": 1,
            "ex": -2
          },
          "o": "The hoodies and sneakers earn a good profit. A private client asks why there’s a hoodie next to a handmade gown.",
          "id": "h-sweatshirt.1"
        },
        {
          "l": "Reserve handbag and perfume profits for the next partnership",
          "tg": "mass",
          "e": {},
          "o": "You set aside profits from handbags and perfume. Marketing can now support a promising partnership even if the audience is still small.",
          "id": "h-sweatshirt.2"
        },
        {
          "l": "Buy machines and train apprentices",
          "tg": "bound",
          "e": {
            "ex": 2
          },
          "o": "The new machines arrive and the apprentices start training. The workshop director will support a future collaboration.",
          "id": "h-sweatshirt.3"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 2,
      "variants": [],
      "memory": [
        [
          {
            "when": {
              "flags": [
                "segmented_outlets"
              ]
            },
            "line": [
              "FINANCE DIRECTOR",
              "We renamed the outlets to protect Vauclair. What happens if we sell hoodies in our main store?"
            ]
          },
          {
            "when": {
              "flags": [
                "shared_outlet_identity"
              ]
            },
            "line": [
              "FINANCE DIRECTOR",
              "Our initials sell a lot of discount clothing. Will clients still pay full price if we put them on thousands of hoodies?"
            ]
          },
          {
            "when": {
              "picked": [
                "h-outlets.2"
              ]
            },
            "line": [
              "FINANCE DIRECTOR",
              "We closed the outlets to stay exclusive. Shareholders want to know how we’ll replace those sales."
            ]
          }
        ]
      ]
    },
    "h-official": {
      "id": "h-official",
      "role": "house",
      "year": 2016,
      "title": "Between seasons",
      "location": "Executive briefing",
      "setup": "In 2016, major fashion and streetwear publications begin treating streetwear as luxury.",
      "dialogue": [
        [
          "PRESS OFFICER",
          "“Streetwear is luxury.” The editor wants a comment."
        ],
        [
          "YOU",
          "And what are the shops saying?"
        ],
        [
          "MERCHANDISER",
          "Their short runs sell out before our season starts. Let me try one."
        ]
      ],
      "choices": [
        {
          "l": "Publicly defend the seasonal calendar",
          "tg": "bound",
          "e": {
            "ex": 1,
            "co": -2
          },
          "o": "Private clients like the familiar schedule. Younger readers share your statement as proof that Vauclair has stopped listening.",
          "id": "h-official.1"
        },
        {
          "l": "Try small releases and track repeat purchases",
          "tg": "watch",
          "e": {
            "ct": 1
          },
          "o": "Smaller releases sell with fewer markdowns. The shop keeps track of which buyers come back.",
          "id": "h-official.2"
        },
        {
          "l": "Keep the plan and decline to comment",
          "tg": "watch",
          "e": {
            "co": -1
          },
          "o": "You keep the seasonal schedule. Competitors spend another season testing smaller releases.",
          "id": "h-official.3"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 2,
      "variants": [],
      "memory": [
        [
          {
            "when": {
              "flags": [
                "open_criteria"
              ]
            },
            "line": [
              "PRESS OFFICER",
              "You supported their committee seat. The editor will remember that."
            ]
          },
          {
            "when": {
              "flags": [
                "separate_showcase"
              ]
            },
            "line": [
              "PRESS OFFICER",
              "The separate showcase was a hit. The editor is asking why its designers are still separate."
            ]
          },
          {
            "when": {
              "flags": [
                "closed_criteria"
              ]
            },
            "line": [
              "PRESS OFFICER",
              "We kept the selection rules. The editor wants to know if that position still holds."
            ]
          }
        ]
      ]
    },
    "h-collab": {
      "id": "h-collab",
      "role": "house",
      "year": 2017,
      "title": "Two names on the label",
      "location": "Flagship strategy meeting",
      "setup": "The partner’s founder arrives at Vauclair with samples and a proposed agreement.",
      "dialogue": [
        [
          "STRATEGY DIRECTOR",
          "They want equal billing and a say over their work."
        ],
        [
          "PARTNER DESIGNER",
          "My customers know who made these clothes. I want them to see our name too."
        ],
        [
          "YOU",
          "Let’s talk about where the pieces will be sold and for how long."
        ]
      ],
      "choices": [
        {
          "l": "Put both names on the collection for one season",
          "tg": "comp",
          "e": {
            "co": 3
          },
          "o": "The pop-ups sell out. Both names are on the tags. Next season, anyone looking for the label will have to shop elsewhere.",
          "id": "h-collab.1"
        },
        {
          "l": "Share design approval and billing every season",
          "tg": "dilute",
          "e": {
            "co": 3,
            "ex": -2
          },
          "o": "Both teams sign off on the main line. Young buyers ask about the next collection. A longtime client misses the days when the tag said Vauclair alone.",
          "id": "h-collab.2",
          "requires": {
            "flags": [
              "joint_mandate"
            ]
          },
          "reason": "The board only approved one season."
        },
        {
          "l": "Decline the partnership",
          "tg": "bound",
          "e": {
            "ex": 1,
            "co": -2
          },
          "o": "You turn down the collection. The founder signs with a rival whose campaign reaches the young buyers Vauclair wanted.",
          "id": "h-collab.3"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "variants": [],
      "act": 3,
      "memory": [
        [
          {
            "when": {
              "flags": [
                "board_veto"
              ]
            },
            "line": [
              "FINANCE DIRECTOR",
              "The board must approve any commitment. You cannot offer a permanent place in the main collection."
            ]
          },
          {
            "when": {
              "flags": [
                "joint_mandate"
              ]
            },
            "line": [
              "STRATEGY DIRECTOR",
              "We can offer one season or keep both names on the main line. A lasting partnership could bring buyers back, but some clients want Vauclair alone."
            ]
          },
          {
            "when": {
              "flags": [
                "board_pilot"
              ]
            },
            "line": [
              "FINANCE DIRECTOR",
              "One season is all we can offer. What will bring those customers back once the pop-ups close?"
            ]
          }
        ]
      ]
    },
    "h-bomber": {
      "id": "h-bomber",
      "role": "house",
      "year": 2017,
      "title": "The bomber",
      "location": "Private showroom",
      "setup": "The client-relations team considers how to serve buyers with very different expectations.",
      "dialogue": [
        [
          "CLIENT RELATIONS",
          "A longtime client wants a bomber jacket nobody else will have."
        ],
        [
          "YOU",
          "What would make her order one?"
        ],
        [
          "CLIENT RELATIONS",
          "Mink lining. Private fittings. Thirty thousand dollars. Or a simpler jacket our younger customers could buy. We can’t make both."
        ]
      ],
      "choices": [
        {
          "l": "Offer a $30,000 mink bomber by appointment",
          "tg": "excl",
          "e": {
            "ex": 2
          },
          "o": "Only a few clients can buy the jacket.",
          "id": "h-bomber.1"
        },
        {
          "l": "Make a less expensive bomber for younger buyers",
          "tg": "dilute",
          "e": {
            "co": 1,
            "ex": -2
          },
          "o": "You sell more jackets to young buyers. A longtime client says she saw three people wearing hers on the way to lunch.",
          "id": "h-bomber.2"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 3,
      "variants": [],
      "memory": [
        [
          {
            "when": {
              "picked": [
                "h-collab.1"
              ]
            },
            "line": [
              "CLIENT RELATIONS",
              "Some shoppers who came to the pop-ups now visit our main store."
            ]
          },
          {
            "when": {
              "picked": [
                "h-collab.2"
              ]
            },
            "line": [
              "CLIENT RELATIONS",
              "The joint collection brought younger buyers into our main store. Regular clients have noticed."
            ]
          },
          {
            "when": {
              "picked": [
                "h-collab.3"
              ]
            },
            "line": [
              "MARKETING DIRECTOR",
              "We turned down the partnership. Now young buyers are lining up at our rival’s stores."
            ]
          }
        ]
      ]
    },
    "h-hire": {
      "id": "h-hire",
      "role": "house",
      "year": 2018,
      "title": "Who leads menswear?",
      "location": "Boardroom",
      "setup": "The original portfolios are on the boardroom table. Today you choose who will lead menswear.",
      "dialogue": [
        [
          "HR DIRECTOR",
          "A workshop veteran, a couture star and an independent designer. Three portfolios."
        ],
        [
          "YOU",
          "What does the independent designer want from us?"
        ],
        [
          "HR DIRECTOR",
          "His own collection. He thinks we want his audience more than his ideas."
        ],
        [
          "YOU",
          "And the veteran has waited years for this job."
        ]
      ],
      "choices": [
        {
          "l": "Appoint the streetwear designer",
          "tg": "defer",
          "e": {
            "co": 3
          },
          "f": "hired",
          "o": "The press wants the first interview.",
          "id": "h-hire.1",
          "requires": {
            "any": [
              {
                "flags": [
                  "joint_mandate"
                ]
              },
              {
                "flags": [
                  "renewed_mandate"
                ]
              }
            ]
          },
          "reason": "The board limited the search to established fashion designers."
        },
        {
          "l": "Promote the workshop veteran",
          "tg": "bound",
          "e": {
            "ex": 1,
            "co": -2
          },
          "o": "The cutters celebrate their colleague’s promotion. Critics praise the workmanship. Few new customers come in.",
          "id": "h-hire.2"
        },
        {
          "l": "Recruit the couture designer",
          "tg": "coopt",
          "e": {
            "co": 1
          },
          "o": "The couture star makes the fashion pages.",
          "id": "h-hire.3"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "variants": [
        {
          "when": {
            "flags": [
              "restricted_mandate"
            ]
          },
          "replace": [
            [
              "HR DIRECTOR",
              "Two candidates remain. Our workshop veteran and a couture designer from another house."
            ],
            [
              "YOU",
              "What would the veteran do with this collection?"
            ],
            [
              "HR DIRECTOR",
              "The cutters know every line of that sketch. The couture star would start over."
            ],
            [
              "YOU",
              "Which of the two could bring a new crowd through the door?"
            ]
          ]
        }
      ],
      "act": 3,
      "memory": [
        [
          {
            "when": {
              "picked": [
                "h-paris.1"
              ],
              "notFlags": [
                "restricted_mandate"
              ]
            },
            "line": [
              "HR DIRECTOR",
              "The streetwear designer remembers how hard we fought to keep him off the schedule. He’ll want an explanation."
            ]
          },
          {
            "when": {
              "picked": [
                "h-paris.2"
              ],
              "notFlags": [
                "restricted_mandate"
              ]
            },
            "line": [
              "HR DIRECTOR",
              "The streetwear designer agreed to meet us because we backed his place on the Paris schedule."
            ]
          }
        ],
        [
          {
            "when": {
              "flags": [
                "joint_mandate"
              ]
            },
            "line": [
              "HR DIRECTOR",
              "The board has agreed that we can hire this designer."
            ]
          },
          {
            "when": {
              "flags": [
                "renewed_mandate"
              ]
            },
            "line": [
              "HR DIRECTOR",
              "The board agreed to interview the streetwear designer. Colette’s team gets training and a seat at reviews."
            ]
          },
          {
            "when": {
              "flags": [
                "restricted_mandate"
              ]
            },
            "line": [
              "HR DIRECTOR",
              "I’ll call the independent designer and explain the board’s decision."
            ]
          }
        ]
      ]
    },
    "h-codes": {
      "id": "h-codes",
      "role": "house",
      "year": 2019,
      "title": "The signature shoulder",
      "location": "Workshop review",
      "setup": "The new artistic director’s first collection is in development. The house’s recognizable shoulder is at the centre of a disagreement.",
      "dialogue": [
        [
          "ARTISTIC DIRECTOR",
          "The shoulder on this jacket has barely changed in twenty years. Let me try a different cut."
        ],
        [
          "WORKSHOP DIRECTOR",
          "Our clients recognize that shape. Try your idea with the cutters before you change it."
        ],
        [
          "YOU",
          "How much can we change before our clients stop recognizing a Vauclair jacket?"
        ]
      ],
      "choices": [
        {
          "l": "Require the director to keep the signature cuts",
          "tg": "legacy",
          "e": {
            "ct": 2
          },
          "o": "The director keeps the signature cuts. You promise the workshop a say in any future changes.",
          "id": "h-codes.1",
          "f": "codes_lock"
        },
        {
          "l": "Let the director and cutters change the signature cut",
          "tg": "cede",
          "e": {
            "co": 2,
            "ex": -1,
            "ct": -2
          },
          "f": "cede",
          "o": "The cutters adapt an old technique to change the shoulder. Some clients barely recognize the jacket.",
          "id": "h-codes.2"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "variants": [],
      "act": 4,
      "memory": [
        [
          {
            "when": {
              "flags": [
                "renewed_mandate"
              ]
            },
            "line": [
              "WORKSHOP DIRECTOR",
              "The board promised us a place in the reviews. I expect that promise to mean something."
            ]
          },
          {
            "when": {
              "flags": [
                "joint_mandate"
              ]
            },
            "line": [
              "ARTISTIC DIRECTOR",
              "Your board was willing to share control with another label. Let me try this cut with the workshop."
            ]
          }
        ]
      ]
    },
    "h-story": {
      "id": "h-story",
      "role": "house",
      "year": 2019,
      "title": "The next appointment",
      "location": "Communications office",
      "setup": "The press team has prepared a campaign about the artistic director’s journey.",
      "dialogue": [
        [
          "PRESS OFFICER",
          "“From street kid to king of Paris.” Imagine that beside the portrait."
        ],
        [
          "ARTISTIC DIRECTOR",
          "I was already running a label. How does the next designer even get an interview?"
        ],
        [
          "HR DIRECTOR",
          "We recruit at three schools. Every applicant has to work an unpaid trial."
        ],
        [
          "YOU",
          "Could the campaign budget pay for scholarships and help us recruit at other schools?"
        ]
      ],
      "choices": [
        {
          "l": "Build the campaign around the director’s rise",
          "tg": "token",
          "e": {
            "ct": 1
          },
          "o": "Three magazines want the director’s life story. Applicants still have to work an unpaid trial.",
          "id": "h-story.1"
        },
        {
          "l": "Fund scholarships and recruit beyond the usual schools",
          "tg": "equity",
          "e": {
            "co": 1,
            "ct": -1
          },
          "o": "You fund scholarships and accept applications from more schools. The next round of interviews will show who gets hired.",
          "id": "h-story.2"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 4,
      "variants": [],
      "memory": [
        [
          {
            "when": {
              "flags": [
                "joint_council"
              ]
            },
            "line": [
              "ARTISTIC DIRECTOR",
              "The joint council changed who gets to speak in a review. I would like to see who gets into the room in the first place."
            ]
          },
          {
            "when": {
              "flags": [
                "atelier_veto"
              ]
            },
            "line": [
              "WORKSHOP DIRECTOR",
              "We still need people who can learn the craft. A wider intake could work if we support their training."
            ]
          },
          {
            "when": {
              "flags": [
                "director_mandate"
              ]
            },
            "line": [
              "ARTISTIC DIRECTOR",
              "You gave me creative approval. I would like the next generation to have a way in that does not depend on my fame."
            ]
          }
        ]
      ]
    },
    "h-stake": {
      "id": "h-stake",
      "role": "house",
      "year": 2019,
      "title": "Buying into a label",
      "location": "Acquisitions office",
      "setup": "Without an independent designer leading menswear, the board considers investing in a successful outside label.",
      "dialogue": [
        [
          "INVESTMENT DIRECTOR",
          "The founders want money and space in our shops."
        ],
        [
          "YOU",
          "And what do the founders want to keep?"
        ],
        [
          "INVESTMENT DIRECTOR",
          "The right to design the collection. They worry our board will take over."
        ]
      ],
      "choices": [
        {
          "l": "Buy a controlling stake",
          "tg": "control",
          "e": {
            "ct": 3,
            "co": 1
          },
          "o": "Vauclair appoints board members and approves the budget. The founders can sell in your stores but now need your approval for major decisions.",
          "id": "h-stake.1",
          "requires": {
            "any": [
              {
                "notFlags": [
                  "board_veto"
                ]
              },
              {
                "min": {
                  "co": 6
                }
              }
            ]
          },
          "reason": "The board needs stronger demand from new buyers before it will approve a takeover."
        },
        {
          "l": "Invest and leave the founders in control",
          "tg": "capture",
          "e": {
            "co": 1,
            "ct": 1
          },
          "o": "The founders use your investment to grow. Vauclair gets a share of future profits and the founders decide what to design.",
          "id": "h-stake.2"
        },
        {
          "l": "Pass on the investment",
          "tg": "bound",
          "e": {},
          "o": "The founders look for funding elsewhere. They keep full ownership. Vauclair gets no share of future profits.",
          "id": "h-stake.3"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 4,
      "variants": [],
      "memory": [
        [
          {
            "when": {
              "picked": [
                "h-hire.2"
              ]
            },
            "line": [
              "INVESTMENT DIRECTOR",
              "The workshop veteran is in menswear. This would let us enter another market without changing that appointment."
            ]
          },
          {
            "when": {
              "picked": [
                "h-hire.3"
              ]
            },
            "line": [
              "INVESTMENT DIRECTOR",
              "Our new couture director is settling in. This would give us a separate business with an audience of its own."
            ]
          }
        ]
      ]
    },
    "h-drops": {
      "id": "h-drops",
      "role": "house",
      "year": 2019,
      "title": "Twelve minutes",
      "location": "Merchandising meeting",
      "setup": "Merchandising proposes a new release schedule for the house.",
      "dialogue": [
        [
          "MERCHANDISER",
          "A streetwear label sold its whole collection in twelve minutes. We’re still marking down last season’s stock."
        ],
        [
          "WORKSHOP DIRECTOR",
          "I can’t embroider a coat on that schedule."
        ],
        [
          "MERCHANDISER",
          "Keep the time you need for the coats. Let me release the smaller pieces early."
        ],
        [
          "YOU",
          "Can we run two calendars in one workshop?"
        ]
      ],
      "choices": [
        {
          "l": "Release small items early and save the coats for Paris",
          "tg": "capture",
          "e": {
            "co": 1
          },
          "o": "The shop sells more of each small batch before it has to cut prices. The cutters keep the time they need for the coats.",
          "id": "h-drops.1"
        },
        {
          "l": "Keep the seasonal calendar",
          "tg": "bound",
          "e": {
            "ex": 1
          },
          "o": "The cutters finish the coats on schedule. The shop still has to keep buyers interested between collections.",
          "id": "h-drops.2"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 4,
      "variants": [],
      "memory": [
        [
          {
            "when": {
              "picked": [
                "h-official.2"
              ]
            },
            "line": [
              "MERCHANDISER",
              "We sold more at full price during the trial. Should we release small batches every season?"
            ]
          },
          {
            "when": {
              "picked": [
                "h-official.1"
              ]
            },
            "line": [
              "PRESS OFFICER",
              "We publicly defended the seasonal calendar. If we change it now, we should explain why."
            ]
          },
          {
            "when": {
              "picked": [
                "h-official.3"
              ]
            },
            "line": [
              "MERCHANDISER",
              "Our rivals tested small releases last year. We’ve seen their sales figures, but we haven’t tried it ourselves."
            ]
          }
        ]
      ]
    },
    "public-echo": {
      "id": "public-echo",
      "role": "street",
      "year": 2010,
      "title": "A magazine calls",
      "location": "Basement studio",
      "setup": "",
      "dialogue": [
        [
          "MAYA",
          "We’re famous. Someone printed our complaint on a shirt."
        ],
        [
          "YOU",
          "That’s a sentence I never wanted to hear."
        ],
        [
          "MAYA",
          "The magazine wants a name for the story. Yours or the whole crew’s? Readers want the file to print their own shirts, too."
        ]
      ],
      "choices": [
        {
          "id": "public-echo.1",
          "l": "Name everyone who made the shirts",
          "tg": "roots",
          "e": {
            "cr": 1
          },
          "o": "The magazine names everyone who made the shirts. Maya pins the article to the workshop wall.",
          "f": "crew_credit",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        },
        {
          "id": "public-echo.2",
          "l": "Ask the magazine to feature you alone",
          "tg": "logic",
          "e": {
            "cm": 1,
            "cr": 1
          },
          "o": "The article puts your name in the headline. Maya asks why the rest of the crew went unmentioned.",
          "f": "public_face",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        },
        {
          "id": "public-echo.3",
          "l": "Release the artwork for anyone to print",
          "tg": "alt",
          "e": {
            "cr": 2,
            "$": -1
          },
          "o": "People print your drawing on their own shirts. It reaches more people, and you can no longer decide where it appears.",
          "f": "open_graphic",
          "finance": {
            "reason": "Preparing and sharing artwork",
            "kind": "operations"
          }
        }
      ],
      "source": "new fictional episode",
      "act": 1
    },
    "legal-reply": {
      "id": "legal-reply",
      "role": "street",
      "year": 2010,
      "title": "Vauclair writes back",
      "location": "Legal aid office",
      "setup": "",
      "dialogue": [
        [
          "COUNSEL",
          "Vauclair denies copying the shirt. Now they say your logo belongs to them."
        ],
        [
          "YOU",
          "Of course. Their letter is on nicer paper than our shirts."
        ],
        [
          "COUNSEL",
          "We could settle, ask the artists’ rights group for help or stop printing that design."
        ]
      ],
      "choices": [
        {
          "id": "legal-reply.1",
          "l": "Settle with Vauclair so both sides drop their claims",
          "tg": "indep",
          "e": {
            "$": -1
          },
          "o": "Vauclair drops its claim against your logo. You drop the copying complaint. Neither side apologizes.",
          "f": "release",
          "finance": {
            "reason": "Settlement negotiation fees",
            "kind": "operations"
          }
        },
        {
          "id": "legal-reply.2",
          "l": "Ask an artists’ rights group for help",
          "tg": "fields",
          "e": {
            "cr": 1
          },
          "o": "The artists’ group helps you answer Vauclair’s letter. Neither side has agreed to settle.",
          "f": "rights_network",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        },
        {
          "id": "legal-reply.3",
          "l": "Stop printing the graphic",
          "tg": "roots",
          "e": {},
          "o": "You stop selling the shirt with the disputed print. You can still afford to keep the workshop open.",
          "f": "withdrawn",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        }
      ],
      "source": "new fictional episode",
      "act": 1
    },
    "club-night": {
      "id": "club-night",
      "role": "street",
      "year": 2012,
      "title": "The upstairs room",
      "location": "Club loading dock",
      "setup": "",
      "dialogue": [
        [
          "MAYA",
          "The promoter wants us upstairs. Bigger room, sponsor money."
        ],
        [
          "YOU",
          "Upstairs has a dress code."
        ],
        [
          "MAYA",
          "The sponsor would pay the DJs. Down here we can book whoever we like. Upstairs, their logo goes on every poster."
        ]
      ],
      "choices": [
        {
          "id": "club-night.1",
          "l": "Stay downstairs and invite new DJs",
          "tg": "fields",
          "e": {
            "cr": 2
          },
          "o": "New DJs get their first gig. Ticket sales just cover the cost of the night.",
          "f": "club_coalition",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        },
        {
          "id": "club-night.2",
          "l": "Take the sponsorship and move upstairs",
          "tg": "alt",
          "e": {
            "$": 2
          },
          "o": "The sponsor pays the performers and wants its logo on every poster.",
          "f": "club_sponsor",
          "finance": {
            "reason": "Sponsor payment net of event costs",
            "kind": "operations"
          }
        }
      ],
      "source": "new fictional episode",
      "act": 1
    },
    "tour-merch": {
      "id": "tour-merch",
      "role": "street",
      "year": 2012,
      "title": "After the tour",
      "location": "Backstage",
      "setup": "",
      "dialogue": [
        [
          "RAFI",
          "Sold out before I went on stage. I should’ve opened with your shirts."
        ],
        [
          "YOU",
          "We can print another run."
        ],
        [
          "RAFI",
          "A fee and a cut of sales would be nice. I’d rather co-own the designs for the next collection."
        ]
      ],
      "choices": [
        {
          "id": "tour-merch.1",
          "l": "Share ownership and sales of the next tour collection",
          "tg": "fields",
          "e": {
            "cr": 1,
            "$": 1
          },
          "o": "You and Rafi each own half the designs for the next tour. Neither of you can sell those designs alone.",
          "f": "rafi_partner",
          "finance": {
            "reason": "Your share of merchandise proceeds",
            "kind": "operations"
          }
        },
        {
          "id": "tour-merch.2",
          "l": "Pay Rafi a fee and royalties. Keep the designs",
          "tg": "indep",
          "e": {
            "au": 1,
            "$": -1
          },
          "o": "Rafi takes the fee. You keep the designs and your label; he goes back on tour.",
          "f": "rafi_fee",
          "finance": {
            "reason": "Payment to Rafi",
            "kind": "operations"
          }
        }
      ],
      "source": "new fictional episode",
      "act": 1
    },
    "flash-rights": {
      "id": "flash-rights",
      "role": "street",
      "year": 2012,
      "title": "Who owns the drawing?",
      "location": "Tattoo studio",
      "setup": "",
      "dialogue": [
        [
          "INES",
          "Nice sample. That’s somebody’s drawing."
        ],
        [
          "YOU",
          "I thought it was yours."
        ],
        [
          "INES",
          "Three of us drew it. Pay us a share or pull up a chair. We can start a new one together."
        ]
      ],
      "choices": [
        {
          "id": "flash-rights.1",
          "l": "Pay the artists for permission and share sales",
          "tg": "roots",
          "e": {
            "cr": 1,
            "$": -1
          },
          "o": "The artists give you permission to print the drawing in return for a share of sales.",
          "f": "artist_agreement",
          "finance": {
            "reason": "Artist payments",
            "kind": "operations"
          }
        },
        {
          "id": "flash-rights.2",
          "l": "Draw a new graphic together",
          "tg": "logic",
          "e": {
            "cm": 1
          },
          "o": "You and Ines draw a new design together. The other artists keep the original.",
          "f": "original_flash",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        }
      ],
      "source": "new fictional episode",
      "act": 1
    },
    "local-capacity": {
      "id": "local-capacity",
      "role": "street",
      "year": 2015,
      "title": "Luc’s workshop",
      "location": "Luc’s workshop",
      "setup": "",
      "dialogue": [
        [
          "LUC",
          "A thousand orders. My machines can do three hundred."
        ],
        [
          "YOU",
          "Another factory can do a thousand in two weeks."
        ],
        [
          "LUC",
          "Give me a second press and an apprentice and we can grow. Send it all away and my crew’s out of work."
        ]
      ],
      "choices": [
        {
          "id": "local-capacity.1",
          "l": "Pay for new equipment and train an apprentice",
          "tg": "auto",
          "e": {
            "$": -3,
            "cr": 1
          },
          "o": "Luc hires an apprentice. The delivery takes longer, but capacity grows.",
          "f": "local_invest",
          "finance": {
            "reason": "Equipment and apprentice training",
            "kind": "operations"
          }
        },
        {
          "id": "local-capacity.2",
          "l": "Keep key pieces with Luc and send extra orders elsewhere",
          "tg": "weave",
          "e": {
            "cm": 1,
            "$": -1
          },
          "o": "A second supplier takes the extra orders. Luc still makes the pieces your label is known for.",
          "f": "split_production",
          "finance": {
            "reason": "Outsourcing setup and costs",
            "kind": "operations"
          }
        },
        {
          "id": "local-capacity.3",
          "l": "Limit production to what Luc can make",
          "tg": "roots",
          "e": {
            "cr": 1,
            "$": 1
          },
          "o": "Luc sells out of the smaller batches. Some stores get fewer shirts than they ordered.",
          "f": "limited_capacity",
          "finance": {
            "reason": "Net proceeds from smaller releases",
            "kind": "operations"
          }
        }
      ],
      "source": "new fictional episode",
      "act": 2,
      "variants": [
        {
          "when": {
            "max": {
              "cr": 4
            }
          },
          "replace": [
            [
              "LUC",
              "Only a few small orders this month. I can keep the press free, but I need to know whether you’re staying."
            ],
            [
              "YOU",
              "If demand returns, we’ll have to be ready. If it doesn’t, I can’t pay for an empty machine."
            ],
            [
              "LUC",
              "Do we invest, split future orders or keep the operation small?"
            ]
          ]
        }
      ]
    },
    "italian-terms": {
      "id": "italian-terms",
      "role": "street",
      "year": 2015,
      "title": "The minimum order",
      "location": "Italian factory",
      "setup": "",
      "dialogue": [
        [
          "ELENA",
          "The mill wants a bigger order next time."
        ],
        [
          "YOU",
          "I love your cloth. Your invoices are a different story."
        ],
        [
          "ELENA",
          "Pay a little more per piece or simplify the cut. A distributor will pay up front if you sell only through them."
        ]
      ],
      "choices": [
        {
          "id": "italian-terms.1",
          "l": "Pay more per garment for a smaller order",
          "tg": "weave",
          "e": {
            "cm": 1,
            "$": -2
          },
          "o": "You keep the fabric you wanted without ordering more than you can use. The higher price per garment leaves less cash for the next release.",
          "f": "small_run",
          "finance": {
            "reason": "Extra cost of a smaller order",
            "kind": "operations"
          }
        },
        {
          "id": "italian-terms.2",
          "l": "Give a distributor exclusive sales rights for funding",
          "tg": "weave",
          "e": {
            "$": 2,
            "au": -1
          },
          "o": "The distributor pays for production. In return, you need its approval to sell through anyone else.",
          "f": "exclusive_distribution",
          "finance": {
            "reason": "Distributor production financing; exclusive rights granted",
            "kind": "production-funding"
          }
        },
        {
          "id": "italian-terms.3",
          "l": "Simplify the design and cut the order",
          "tg": "indep",
          "e": {
            "$": 1
          },
          "o": "You can order fewer pieces, but you have to give up the hand-finished details.",
          "f": "simpler_run",
          "finance": {
            "reason": "Net funds released by simplifying the order",
            "kind": "operations"
          }
        }
      ],
      "source": "new fictional episode",
      "act": 2
    },
    "off-calendar": {
      "id": "off-calendar",
      "role": "street",
      "year": 2016,
      "title": "Off the calendar",
      "location": "Shared studio",
      "setup": "",
      "dialogue": [
        [
          "MAYA",
          "No couture invite. Three other labels are renting a room together."
        ],
        [
          "YOU",
          "Does it come with buyers?"
        ],
        [
          "MAYA",
          "A few. And a leaky roof. We could sell online together if you’re tired of waiting for Paris to call."
        ]
      ],
      "choices": [
        {
          "id": "off-calendar.1",
          "l": "Rent a shared showroom with the other labels",
          "tg": "alt",
          "e": {
            "cr": 1,
            "cm": 1,
            "$": -1
          },
          "o": "Buyers visit the shared showroom. The other labels ask you to help decide who gets space next season.",
          "f": "shared_showroom",
          "finance": {
            "reason": "Shared showroom rent",
            "kind": "operations"
          }
        },
        {
          "id": "off-calendar.2",
          "l": "Sell the collection together online",
          "tg": "alt",
          "e": {
            "cr": 1,
            "$": 1
          },
          "o": "Customers order directly from the four labels online during fashion week.",
          "f": "joint_drop",
          "finance": {
            "reason": "Net online sales",
            "kind": "operations"
          }
        },
        {
          "id": "off-calendar.3",
          "l": "Wait for an official invitation",
          "tg": "weave",
          "e": {
            "cm": 1
          },
          "o": "You spend the season improving the clothes and meeting buyers. You’re still waiting for an invitation.",
          "f": "future_invite",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        }
      ],
      "source": "new fictional episode",
      "act": 2,
      "variants": [
        {
          "when": {
            "flags": [
              "maya_departed"
            ]
          },
          "replace": [
            [
              "OPERATIONS MANAGER",
              "No couture invite. Three other labels are renting a room together."
            ],
            [
              "YOU",
              "Does it come with buyers?"
            ],
            [
              "OPERATIONS MANAGER",
              "A few. And a leaky roof. We could sell online together if you’re tired of waiting for Paris to call."
            ]
          ]
        }
      ]
    },
    "outside-deal": {
      "id": "outside-deal",
      "role": "street",
      "year": 2017,
      "title": "No call from Vauclair",
      "location": "Studio",
      "setup": "",
      "dialogue": [
        [
          "MAYA",
          "Vauclair picked another label for the pop-up. Look, they’ve posted the collection."
        ],
        [
          "YOU",
          "Well. At least I can stop checking my phone."
        ],
        [
          "MAYA",
          "Three labels want to share a showroom. Another brand needs a designer. Or we can keep doing small runs."
        ]
      ],
      "choices": [
        {
          "id": "outside-deal.1",
          "l": "Open a showroom with other independent labels",
          "tg": "alt",
          "e": {
            "$": -1,
            "cm": 1,
            "cr": 1
          },
          "o": "Buyers can see several independent collections in one visit. Each label sets its own prices.",
          "f": "shared_showroom",
          "finance": {
            "reason": "Shared showroom setup",
            "kind": "operations"
          }
        },
        {
          "id": "outside-deal.2",
          "l": "Take paid design work for another brand",
          "tg": "weave",
          "e": {
            "$": 2,
            "au": -1,
            "cr": -1,
            "cm": -1
          },
          "o": "The contract pays the bills. With less time to make your own pieces, you lose some attention from buyers and fashion editors.",
          "f": "contract_work",
          "finance": {
            "reason": "Paid design work contributed to available funds",
            "kind": "contribution"
          }
        },
        {
          "id": "outside-deal.3",
          "l": "Keep selling small collections",
          "tg": "roots",
          "e": {
            "$": 2,
            "cr": 1
          },
          "o": "Sales from each small collection cover the cost of making the next one.",
          "f": "small_label",
          "finance": {
            "reason": "Net collection sales",
            "kind": "operations"
          }
        }
      ],
      "source": "new fictional episode",
      "act": 3,
      "variants": [
        {
          "when": {
            "flags": [
              "maya_departed"
            ],
            "picked": [
              "off-calendar.1"
            ]
          },
          "replace": [
            [
              "OPERATIONS MANAGER",
              "Vauclair picked another label for the pop-up. Look, they’ve posted the collection."
            ],
            [
              "YOU",
              "Well. At least I can stop checking my phone."
            ],
            [
              "OPERATIONS MANAGER",
              "Three more labels want to join our showroom. Another brand needs a designer. Or we can keep doing small runs."
            ]
          ]
        },
        {
          "when": {
            "picked": [
              "off-calendar.1"
            ]
          },
          "replace": [
            [
              "MAYA",
              "Vauclair picked another label for the pop-up. Look, they’ve posted the collection."
            ],
            [
              "YOU",
              "Well. At least I can stop checking my phone."
            ],
            [
              "MAYA",
              "Three more labels want to join our showroom. Another brand needs a designer. Or we can keep doing small runs."
            ]
          ]
        },
        {
          "when": {
            "flags": [
              "maya_departed"
            ]
          },
          "replace": [
            [
              "OPERATIONS MANAGER",
              "Vauclair picked another label for the pop-up. Look, they’ve posted the collection."
            ],
            [
              "YOU",
              "Well. At least I can stop checking my phone."
            ],
            [
              "OPERATIONS MANAGER",
              "Three labels want to share a showroom. Another brand needs a designer. Or we can keep doing small runs."
            ]
          ]
        }
      ]
    },
    "crew-credit": {
      "id": "crew-credit",
      "role": "street",
      "year": 2016,
      "title": "Maya’s share",
      "location": "Studio after closing",
      "setup": "",
      "dialogue": [
        [
          "MAYA",
          "I helped design that collection. Your interview makes it sound like you did everything."
        ],
        [
          "YOU",
          "They wanted one name on the cover."
        ],
        [
          "MAYA",
          "Then buy my share and I’ll go. If I stay, I want a vote. What about everyone else who drew those prints?"
        ]
      ],
      "choices": [
        {
          "id": "crew-credit.1",
          "l": "Share credit and design approval with Maya",
          "tg": "auto",
          "e": {
            "au": -1,
            "cr": 1
          },
          "o": "Maya stays. From now on, you decide together which designs to produce.",
          "f": "shared_credit",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        },
        {
          "id": "crew-credit.2",
          "l": "Buy Maya’s rights and continue without her",
          "tg": "logic",
          "e": {
            "cm": 1,
            "$": -1
          },
          "o": "Maya accepts your payment for her design rights and leaves the label. You keep the designs.",
          "f": "maya_departed",
          "finance": {
            "reason": "Payment to Maya",
            "kind": "operations"
          }
        },
        {
          "id": "crew-credit.3",
          "l": "Share credit and ownership with the whole crew",
          "tg": "roots",
          "e": {
            "cr": 1
          },
          "o": "The crew signs a joint ownership agreement. Everyone’s name goes on the tags.",
          "f": "collective_credit",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        }
      ],
      "source": "new fictional episode",
      "act": 2,
      "variants": [
        {
          "when": {
            "flags": [
              "public_face"
            ]
          },
          "prepend": [
            "MAYA",
            "First the local magazine. Now this."
          ]
        },
        {
          "when": {
            "flags": [
              "crew_credit"
            ]
          },
          "prepend": [
            "MAYA",
            "That first article named everyone. Why stop now?"
          ]
        }
      ]
    },
    "funding-crisis": {
      "id": "funding-crisis",
      "role": "street",
      "year": 2018,
      "title": "Payroll is due",
      "location": "Studio accounts",
      "setup": "",
      "dialogue": [
        [
          "ACCOUNTANT",
          "Friday. That’s when the bills are due."
        ],
        [
          "YOU",
          "Next month. That’s when the money arrives."
        ],
        [
          "MAYA",
          "And in between? People need their wages. Smaller collection, an advance, or paid work?"
        ]
      ],
      "choices": [
        {
          "id": "funding-crisis.1",
          "l": "Make fewer pieces and pay suppliers in 2020",
          "tg": "roots",
          "e": {
            "$": 2
          },
          "o": "You make fewer pieces. Suppliers agree to wait until your final decision in 2020 for the $2,000 you owe.",
          "f": "restructure",
          "finance": {
            "reason": "Cash released by deferred supplier bills; repayment remains due",
            "kind": "deferral"
          }
        },
        {
          "id": "funding-crisis.2",
          "l": "Take an advance and let the distributor set release dates",
          "tg": "control",
          "e": {
            "$": 4,
            "au": -2
          },
          "o": "The distributor advances $4,000 to cover your bills. It now sets release dates and takes the next $4,000 from sales.",
          "f": "advance",
          "finance": {
            "reason": "Distributor advance; repaid from future sales income",
            "kind": "advance"
          }
        },
        {
          "id": "funding-crisis.3",
          "l": "Pause the label and take paid commissions",
          "tg": "indep",
          "e": {
            "$": 3
          },
          "o": "You pause regular production and take paid design work to cover the bills.",
          "f": "paused_label",
          "finance": {
            "reason": "Paid design work contributed to available funds",
            "kind": "contribution"
          }
        }
      ],
      "source": "new fictional episode",
      "act": 3,
      "variants": [
        {
          "when": {
            "flags": [
              "maya_departed"
            ]
          },
          "replace": [
            [
              "ACCOUNTANT",
              "Friday. That’s when the bills are due."
            ],
            [
              "YOU",
              "Next month. That’s when the money arrives."
            ],
            [
              "OPERATIONS MANAGER",
              "And in between? People need their wages. Smaller collection, an advance, or paid work?"
            ]
          ]
        }
      ]
    },
    "no-offer": {
      "id": "no-offer",
      "role": "street",
      "year": 2018,
      "title": "Beyond Vauclair",
      "location": "Independent showroom",
      "setup": "",
      "dialogue": [
        [
          "BUYER",
          "Vauclair hired someone else to lead menswear. My customers still ask for your clothes."
        ],
        [
          "YOU",
          "Do you know anyone who’d take a small run?"
        ],
        [
          "BUYER",
          "Three shops. I could also get you a paid design job. A full collection would have to come out of your savings."
        ]
      ],
      "choices": [
        {
          "id": "no-offer.1",
          "l": "Sell through independent shops",
          "tg": "alt",
          "e": {
            "$": 1,
            "cr": 1
          },
          "o": "Three independent shops order a small run. The first payment reaches your account on Friday.",
          "f": "retail_alliance",
          "requires": {
            "notFlags": [
              "paused_label"
            ]
          },
          "reason": "Your label is on hold. You have no new collection to sell.",
          "finance": {
            "reason": "Net independent-shop sales",
            "kind": "operations"
          }
        },
        {
          "id": "no-offer.2",
          "l": "Take paid jobs and keep your label small",
          "tg": "indep",
          "e": {
            "$": 2,
            "cr": -1,
            "cm": -1
          },
          "o": "Paid work keeps the lights on. Your own collection appears less often, and buyers and fans start forgetting the label.",
          "f": "contract_work",
          "finance": {
            "reason": "Paid design work contributed to available funds",
            "kind": "contribution"
          }
        },
        {
          "id": "no-offer.3",
          "l": "Spend your savings on a new collection",
          "tg": "weave",
          "e": {
            "$": -2,
            "cm": 2
          },
          "o": "The work gains a wider audience, while your financial buffer shrinks.",
          "f": "ambitious_line",
          "requires": {
            "notFlags": [
              "paused_label"
            ]
          },
          "reason": "Your label is on hold for now.",
          "finance": {
            "reason": "Savings invested in new collection",
            "kind": "operations"
          }
        }
      ],
      "source": "new fictional episode",
      "act": 3,
      "variants": [
        {
          "when": {
            "flags": [
              "paused_label"
            ]
          },
          "replace": [
            [
              "BUYER",
              "I heard you’ve put the label on hold. A client of mine needs a designer."
            ],
            [
              "YOU",
              "I’m taking paid jobs now. A regular collection would be another commitment."
            ],
            [
              "BUYER",
              "Then let’s find a paid brief you actually want to work on. The collection can wait."
            ]
          ]
        },
        {
          "when": {
            "max": {
              "cr": 4,
              "cm": 4
            }
          },
          "replace": [
            [
              "BUYER",
              "Vauclair filled the menswear job. I know a few shops that might take your work."
            ],
            [
              "YOU",
              "A steady contract would help more than another announcement."
            ],
            [
              "BUYER",
              "Do you want to focus on paid work, or take another chance on your own collection?"
            ]
          ]
        }
      ]
    },
    "reverse-rope": {
      "id": "reverse-rope",
      "role": "street",
      "year": 2020,
      "title": "Whose drawing is it?",
      "location": "Design review",
      "setup": "",
      "dialogue": [
        [
          "ASSISTANT",
          "An illustrator says we printed their drawing without asking."
        ],
        [
          "YOU",
          "How close is it? Let me see the original."
        ],
        [
          "ASSISTANT",
          "We can pay the illustrator privately today. Printing their name means a delay. One retailer will cancel if we’re late."
        ],
        [
          "YOU",
          "I remember checking every inch of that Vauclair shirt for my name."
        ]
      ],
      "choices": [
        {
          "id": "reverse-rope.1",
          "l": "Delay the launch, credit the artist and pay a fee",
          "tg": "reciprocity",
          "e": {
            "$": -1,
            "cr": 1
          },
          "o": "You pay the illustrator and print their name on the shirts. The delay costs you the retailer’s $1,000 order.",
          "f": "shared_redress",
          "finance": {
            "reason": "Illustrator’s fee",
            "kind": "operations"
          }
        },
        {
          "id": "reverse-rope.2",
          "l": "Settle privately and launch on time",
          "tg": "reciprocity",
          "e": {
            "$": 0
          },
          "o": "The retailer’s $1,000 order covers the private settlement. The shirts launch on time without the illustrator’s name.",
          "f": "quiet_redress",
          "finance": {
            "reason": "Order covers the settlement",
            "kind": "operations"
          }
        },
        {
          "id": "reverse-rope.3",
          "l": "Launch without a settlement after legal review",
          "tg": "reciprocity",
          "e": {
            "$": 1,
            "cr": -1
          },
          "o": "You keep the order and launch without a settlement. The illustrator’s supporters share the original drawing online.",
          "f": "defend_graphic",
          "finance": {
            "reason": "Order after legal costs",
            "kind": "operations"
          }
        }
      ],
      "source": "new fictional episode",
      "act": 4,
      "variants": [
        {
          "when": {
            "flags": [
              "artist_agreement"
            ],
            "picked": [
              "forward.3"
            ]
          },
          "replace": [
            [
              "ASSISTANT",
              "Lina sent me these. She follows the illustrator who posted this drawing last spring. Look at our shirt."
            ],
            [
              "YOU",
              "Did anyone ask the illustrator?"
            ],
            [
              "ASSISTANT",
              "They say we didn’t. Here’s what Lina wrote. “When you hired me, you said we’d all get credit for our work.”"
            ],
            [
              "YOU",
              "We can pay the illustrator today. If we reprint the shirts with their name, we lose the order."
            ]
          ],
          "prepend": [
            "YOU",
            "We got permission from Ines and the other artists and shared the sales. Did anyone ask this illustrator?"
          ]
        },
        {
          "when": {
            "picked": [
              "copy.2",
              "forward.3"
            ]
          },
          "replace": [
            [
              "ASSISTANT",
              "Lina sent me these. She follows the illustrator who posted this drawing last spring. Look at our shirt."
            ],
            [
              "YOU",
              "Did anyone ask the illustrator?"
            ],
            [
              "ASSISTANT",
              "They say we didn’t. Here’s what Lina wrote. “When you hired me, you said we’d all get credit for our work.”"
            ],
            [
              "YOU",
              "We can pay the illustrator today. If we reprint the shirts with their name, we lose the order."
            ]
          ],
          "prepend": [
            "YOU",
            "I remember what it cost me just to get a lawyer to read my letter."
          ]
        },
        {
          "when": {
            "picked": [
              "copy.1",
              "forward.3"
            ]
          },
          "replace": [
            [
              "ASSISTANT",
              "Lina sent me these. She follows the illustrator who posted this drawing last spring. Look at our shirt."
            ],
            [
              "YOU",
              "Did anyone ask the illustrator?"
            ],
            [
              "ASSISTANT",
              "They say we didn’t. Here’s what Lina wrote. “When you hired me, you said we’d all get credit for our work.”"
            ],
            [
              "YOU",
              "We can pay the illustrator today. If we reprint the shirts with their name, we lose the order."
            ]
          ],
          "prepend": [
            "YOU",
            "My phone hasn’t stopped buzzing. Who put those two pictures up?"
          ]
        },
        {
          "when": {
            "picked": [
              "forward.3"
            ]
          },
          "replace": [
            [
              "ASSISTANT",
              "Lina sent me these. She follows the illustrator who posted this drawing last spring. Look at our shirt."
            ],
            [
              "YOU",
              "Did anyone ask the illustrator?"
            ],
            [
              "ASSISTANT",
              "They say we didn’t. Here’s what Lina wrote. “When you hired me, you said we’d all get credit for our work.”"
            ],
            [
              "YOU",
              "We can pay the illustrator today. If we reprint the shirts with their name, we lose the order."
            ]
          ]
        },
        {
          "when": {
            "flags": [
              "artist_agreement"
            ]
          },
          "prepend": [
            "YOU",
            "We got permission from Ines and the other artists and shared the sales. Did anyone ask this illustrator?"
          ]
        },
        {
          "when": {
            "picked": [
              "copy.2"
            ]
          },
          "prepend": [
            "YOU",
            "I remember what it cost me just to get a lawyer to read my letter."
          ]
        },
        {
          "when": {
            "picked": [
              "copy.1"
            ]
          },
          "prepend": [
            "YOU",
            "My phone hasn’t stopped buzzing. Who put those two pictures up?"
          ]
        }
      ]
    },
    "access-rope": {
      "id": "access-rope",
      "role": "street",
      "year": 2020,
      "title": "Lina’s first collection",
      "location": "Your studio",
      "setup": "Lina is back at your studio with samples from her first collection.",
      "dialogue": [
        [
          "LINA",
          "I’ve finished my first collection. I can’t get a buyer to call me back."
        ],
        [
          "YOU",
          "I could call Camille. Or see if I can afford to split the rent on a room. Either way, I’d have to turn down a paying job."
        ],
        [
          "LINA",
          "One meeting would help. So would a place to hang the samples."
        ]
      ],
      "choices": [
        {
          "id": "access-rope.1",
          "l": "Introduce Lina to Camille and explain how buyers choose",
          "tg": "auto",
          "e": {
            "cr": 1
          },
          "o": "You explain how buyers choose their collections and introduce Lina to Camille.",
          "f": "individual_access",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        },
        {
          "id": "access-rope.2",
          "l": "Share the rent so new designers can put on a show",
          "tg": "alt",
          "e": {
            "$": -1,
            "cr": 1
          },
          "o": "You split the rent with several designers so Lina can show her first collection.",
          "f": "collective_access",
          "finance": {
            "reason": "Shared space contribution",
            "kind": "operations"
          }
        },
        {
          "id": "access-rope.3",
          "l": "Keep the time for a paying client",
          "tg": "indep",
          "e": {
            "$": 1
          },
          "o": "You finish the drawings for your client. Lina leaves without an introduction.",
          "f": "own_focus",
          "finance": {
            "reason": "Funds from retained paid work",
            "kind": "contribution"
          }
        }
      ],
      "source": "new fictional episode",
      "act": 4,
      "variants": [
        {
          "when": {
            "picked": [
              "forward.1"
            ],
            "flags": [
              "paused_label"
            ]
          },
          "replace": [
            [
              "LINA",
              "Remember those Friday mornings? I made the jacket we sketched together. I know your label’s on hold. Would a buyer still take your call?"
            ],
            [
              "YOU",
              "I could call Camille. Or see if I can afford to split the rent on a room. Either way, I’d have to turn down a paying job."
            ],
            [
              "LINA",
              "One meeting would help. So would a place to hang the samples."
            ]
          ]
        },
        {
          "when": {
            "picked": [
              "forward.1"
            ],
            "max": {
              "cm": 3
            }
          },
          "replace": [
            [
              "LINA",
              "Remember those Friday mornings? I made the jacket we sketched together. Six buyers have seen my samples. Nobody’s called back."
            ],
            [
              "YOU",
              "I could call Camille. Or see if I can afford to split the rent on a room. Either way, I’d have to turn down a paying job."
            ],
            [
              "LINA",
              "One meeting would help. So would a place to hang the samples."
            ]
          ]
        },
        {
          "when": {
            "picked": [
              "forward.1"
            ]
          },
          "replace": [
            [
              "LINA",
              "Remember those Friday mornings? I made the jacket we sketched together. Now I need a buyer. I can’t get anyone to call me back."
            ],
            [
              "YOU",
              "I could call Camille. Or see if I can afford to split the rent on a room. Either way, I’d have to turn down a paying job."
            ],
            [
              "LINA",
              "One meeting would help. So would a place to hang the samples."
            ]
          ]
        },
        {
          "when": {
            "picked": [
              "forward.2"
            ],
            "flags": [
              "paused_label"
            ]
          },
          "replace": [
            [
              "LINA",
              "You had that commission, so I found another mentor. Look, I finished the jacket. I know your label’s on hold. Would a buyer still take your call?"
            ],
            [
              "YOU",
              "I could call Camille. Or see if I can afford to split the rent on a room. Either way, I’d have to turn down a paying job."
            ],
            [
              "LINA",
              "One meeting would help. So would a place to hang the samples."
            ]
          ]
        },
        {
          "when": {
            "picked": [
              "forward.2"
            ],
            "max": {
              "cm": 3
            }
          },
          "replace": [
            [
              "LINA",
              "You had that commission, so I found another mentor. Look, I finished the jacket. Six buyers have seen my samples. Nobody’s called back."
            ],
            [
              "YOU",
              "I could call Camille. Or see if I can afford to split the rent on a room. Either way, I’d have to turn down a paying job."
            ],
            [
              "LINA",
              "One meeting would help. So would a place to hang the samples."
            ]
          ]
        },
        {
          "when": {
            "picked": [
              "forward.2"
            ]
          },
          "replace": [
            [
              "LINA",
              "You had that commission, so I found another mentor. Look, I finished the jacket. Now I need a buyer. I can’t get anyone to call me back."
            ],
            [
              "YOU",
              "I could call Camille. Or see if I can afford to split the rent on a room. Either way, I’d have to turn down a paying job."
            ],
            [
              "LINA",
              "One meeting would help. So would a place to hang the samples."
            ]
          ]
        }
      ]
    },
    "h-outlet-pressure": {
      "id": "h-outlet-pressure",
      "role": "house",
      "year": 2011,
      "title": "One name, two prices",
      "location": "Board meeting",
      "setup": "The outlet business is profitable. The board is divided over what its visibility means for the main house.",
      "dialogue": [
        [
          "FINANCE DIRECTOR",
          "A new name for the outlets would cost us years of recognition."
        ],
        [
          "WORKSHOP DIRECTOR",
          "I’ll back a new name if my cutters get a vote on the main collection. Every outlet rush order costs us a fitting."
        ],
        [
          "YOU",
          "And if we keep the initials, the workshop goes on fitting coats between batches of tracksuits?"
        ]
      ],
      "choices": [
        {
          "id": "h-outlet-pressure.1",
          "l": "Give the outlets a new name and the workshop a vote",
          "tg": "comp",
          "e": {
            "ex": 1
          },
          "o": "You give the outlets a different name. Boutique clients can tell the lines apart, and the workshop gets a vote on plans for the main collection.",
          "f": "segmented_outlets"
        },
        {
          "id": "h-outlet-pressure.2",
          "l": "Keep the same monogram on both lines",
          "tg": "mass",
          "e": {
            "ex": -1
          },
          "o": "Shoppers recognize the logo and the outlets keep selling. The workshop director asks how exclusive a half-price monogram can be.",
          "f": "shared_outlet_identity"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 1,
      "variants": [
        {
          "when": {
            "picked": [
              "h-outlets.3"
            ]
          },
          "replace": [
            [
              "FINANCE DIRECTOR",
              "The existing outlets still make money. Shoppers know the monogram."
            ],
            [
              "WORKSHOP DIRECTOR",
              "I’ll back a new name if my cutters get a vote on the main collection. Every outlet rush order costs us a fitting."
            ],
            [
              "YOU",
              "And if we keep the initials, the workshop goes on fitting coats between batches of tracksuits?"
            ]
          ]
        }
      ]
    },
    "h-archive": {
      "id": "h-archive",
      "role": "house",
      "year": 2013,
      "title": "Who tells the story?",
      "location": "Archive room",
      "setup": "The archivist has traced the makers of the skateboards you acquired.",
      "dialogue": [
        [
          "ARCHIVIST",
          "The label wants to know what we’ll do with the boards."
        ],
        [
          "LEGAL COUNSEL",
          "We own the boards. The makers still own the designs."
        ],
        [
          "YOU",
          "We could invite them to curate a show. Or keep the boards for the studio."
        ]
      ],
      "choices": [
        {
          "id": "h-archive.1",
          "l": "Pay the skateboard makers to tell their story in an exhibition",
          "tg": "compat",
          "e": {
            "co": 1
          },
          "o": "The skateboard makers organize their own exhibition. New visitors see who designed each board. You invite the makers back.",
          "f": "archive_dialogue"
        },
        {
          "id": "h-archive.2",
          "l": "Keep the boards for private research",
          "tg": "watch",
          "e": {
            "ct": 1
          },
          "o": "Your team studies the boards in private. The makers keep their design rights and have no say in how Vauclair describes their work.",
          "f": "archive_intel"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 2,
      "variants": []
    },
    "h-committee": {
      "id": "h-committee",
      "role": "house",
      "year": 2015,
      "title": "Who gets a seat?",
      "location": "Fashion council corridor",
      "setup": "The committee returns to the question of access after a season of successful independent shows.",
      "dialogue": [
        [
          "BUYER",
          "I missed two appointments to see the independent shows. So did half the buyers."
        ],
        [
          "WORKSHOP DIRECTOR",
          "Buyers like the clothes. I still want to see how well they’re made."
        ],
        [
          "YOU",
          "Do we give those designers seats here, fund their own show or keep choosing for them?"
        ]
      ],
      "choices": [
        {
          "id": "h-committee.1",
          "l": "Publish the rules and give street designers a vote",
          "tg": "compat",
          "e": {
            "co": 1,
            "ct": -1
          },
          "o": "Streetwear designers get a vote. The established houses must now explain which standards applicants have to meet.",
          "f": "open_criteria"
        },
        {
          "id": "h-committee.2",
          "l": "Fund a separate streetwear showcase",
          "tg": "comp",
          "e": {
            "co": 1,
            "ex": 1
          },
          "o": "Buyers attend both shows. You keep your place on the Paris calendar. The new labels start planning their own fashion week.",
          "f": "separate_showcase"
        },
        {
          "id": "h-committee.3",
          "l": "Let the current committee keep choosing",
          "tg": "bound",
          "e": {
            "ex": 1,
            "co": -1
          },
          "o": "The committee keeps its seats. Buyers look to independent shows for the labels missing from the official schedule.",
          "f": "closed_criteria"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 2,
      "variants": [],
      "memory": [
        [
          {
            "when": {
              "picked": [
                "h-paris.1"
              ]
            },
            "line": [
              "BUYER",
              "Last year you argued against admitting them. I am asking you to reconsider."
            ]
          },
          {
            "when": {
              "picked": [
                "h-paris.2"
              ]
            },
            "line": [
              "COMMITTEE MEMBER",
              "Last year you let new labels show. Should they also get a vote on who shows next year?"
            ]
          },
          {
            "when": {
              "picked": [
                "h-paris.3"
              ]
            },
            "line": [
              "YOU",
              "I have the critic’s report on the table. It confirmed that buyers are already treating these collections seriously."
            ]
          }
        ]
      ]
    },
    "h-coalition": {
      "id": "h-coalition",
      "role": "house",
      "year": 2017,
      "title": "Before the negotiation",
      "location": "Vauclair boardroom",
      "setup": "A street label has proposed a collaboration. Before you can negotiate terms, Vauclair needs an agreement on what you can offer.",
      "dialogue": [
        [
          "MARKETING DIRECTOR",
          "Their customers are the people we’ve spent years trying to reach. Will they buy a Vauclair jacket?"
        ],
        [
          "WORKSHOP DIRECTOR",
          "My team will make the pieces. Who gets to approve them?"
        ],
        [
          "STRATEGY DIRECTOR",
          "And if both names go on our main line, what makes it ours?"
        ],
        [
          "YOU",
          "I can offer one season and ask Nora to study demand. Shared control takes a vote. Or the board keeps the last word."
        ]
      ],
      "choices": [
        {
          "id": "h-coalition.1",
          "l": "Authorize talks for one season and request a review",
          "tg": "boardvote",
          "e": {
            "ct": 1
          },
          "o": "The board allows talks for one season. Marketing will study demand before the hiring vote, even if you decide against the collection.",
          "f": "board_pilot",
          "grant": [
            "review_commissioned"
          ]
        },
        {
          "id": "h-coalition.2",
          "l": "Ask for joint creative control",
          "tg": "boardvote",
          "e": {
            "co": 1,
            "ct": -1
          },
          "o": "The board agrees that both teams can approve designs. You can offer the founder a permanent place in the main collection.",
          "f": "joint_mandate",
          "reactions": [
            {
              "when": {
                "voteFails": true
              },
              "effects": {},
              "grant": [
                "board_pilot"
              ],
              "outcome": "You lose the vote on shared control. The board will allow one season. Marketing won’t conduct a formal review."
            }
          ]
        },
        {
          "id": "h-coalition.3",
          "l": "Reserve final approval for the board",
          "tg": "boardvote",
          "e": {
            "ct": 2
          },
          "o": "The board keeps final approval. You can offer one season. A permanent partnership is off the table.",
          "f": "board_veto"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 3,
      "variants": [],
      "memory": [
        [
          {
            "when": {
              "picked": [
                "h-sweatshirt.3"
              ]
            },
            "line": [
              "WORKSHOP DIRECTOR",
              "You funded my workroom. I will support a project if that investment remains useful."
            ]
          },
          {
            "when": {
              "picked": [
                "h-sweatshirt.1"
              ]
            },
            "line": [
              "FINANCE DIRECTOR",
              "The hoodies sold at a good profit. How much would we keep if we shared sales with another label?"
            ]
          },
          {
            "when": {},
            "line": [
              "FINANCE DIRECTOR",
              "We set aside the handbag and perfume profits. How much more would we have to spend?"
            ]
          }
        ]
      ]
    },
    "h-workshop": {
      "id": "h-workshop",
      "role": "house",
      "year": 2019,
      "title": "The last signature",
      "location": "Workshop fitting room",
      "setup": "A successful collection has not settled who controls the next one. The workroom asks for a clear approval process.",
      "dialogue": [
        [
          "WORKSHOP DIRECTOR",
          "We spent three weeks on that jacket. The director changed it the night before production."
        ],
        [
          "ARTISTIC DIRECTOR",
          "Your team rejected two of my sketches before we even tried them."
        ],
        [
          "YOU",
          "Training could help. Do you both sign the order, or does one of you get the last word?"
        ]
      ],
      "choices": [
        {
          "id": "h-workshop.1",
          "l": "Fund training and require both teams to approve designs",
          "tg": "cede",
          "e": {
            "co": 1,
            "ct": -1
          },
          "o": "Training starts this week. The director and workshop must both approve changes to a design.",
          "f": "joint_council"
        },
        {
          "id": "h-workshop.2",
          "l": "Give the workshop final approval",
          "tg": "legacy",
          "e": {
            "ct": 1,
            "ex": 1
          },
          "o": "The director can try new ideas. The workshop decides which designs go into production.",
          "f": "atelier_veto"
        },
        {
          "id": "h-workshop.3",
          "l": "Fund training and let the director decide",
          "tg": "cede",
          "e": {
            "co": 2,
            "ex": -1,
            "ct": -1
          },
          "o": "The director approves a bold new cut in one fitting. Young buyers line up. Regulars miss the old silhouette. You fund the training.",
          "f": "director_mandate",
          "requires": {
            "notFlags": [
              "codes_lock"
            ]
          },
          "reason": "You already guaranteed the workshop a say over signature cuts."
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 4,
      "variants": [],
      "memory": [
        [
          {
            "when": {
              "flags": [
                "codes_lock"
              ]
            },
            "line": [
              "WORKSHOP DIRECTOR",
              "You promised us a say in any changes to the signature cuts. Does that still stand?"
            ]
          },
          {
            "when": {
              "flags": [
                "cede"
              ]
            },
            "line": [
              "ARTISTIC DIRECTOR",
              "You let us change the shoulder. I want the same freedom on the next jacket."
            ]
          }
        ]
      ]
    },
    "h-final-rope": {
      "id": "h-final-rope",
      "role": "house",
      "year": 2020,
      "title": "The poppy print",
      "location": "Communications office",
      "setup": "2020. Vauclair faces an accusation from an independent illustrator just before a major campaign launches.",
      "dialogue": [
        [
          "LEGAL COUNSEL",
          "An illustrator says we copied this poppy. The posters go up tomorrow. Giving credit means printing them all again."
        ],
        [
          "MARKETING DIRECTOR",
          "The retailer promised a private preview tonight. Even a private settlement means missing it."
        ],
        [
          "YOU",
          "Last time I saw two pictures like that, it was a shirt from a basement studio. Get me the artist’s number."
        ]
      ],
      "choices": [
        {
          "id": "h-final-rope.1",
          "l": "Delay the launch, credit the artist and pay a fee",
          "tg": "reciprocity",
          "e": {
            "co": 1,
            "ex": -1,
            "ct": -1
          },
          "o": "You pay and credit the artist. Young buyers share the new poster. The retailer gives its private preview to a rival.",
          "f": "house_redress"
        },
        {
          "id": "h-final-rope.2",
          "l": "Pay privately and cancel tonight’s preview",
          "tg": "reciprocity",
          "e": {
            "ct": 1
          },
          "o": "The artist accepts a fee for the posters. The launch stays on schedule. The retailer cancels the private preview while the paperwork clears.",
          "f": "house_private"
        },
        {
          "id": "h-final-rope.3",
          "l": "Keep tonight’s preview and launch without settling",
          "tg": "reciprocity",
          "e": {
            "co": -1,
            "ex": 1
          },
          "o": "The private preview sells out. You stand by the design. Young buyers share the artist’s sketch beside your poster.",
          "f": "house_defend"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "act": 4,
      "variants": [],
      "memory": [
        [
          {
            "when": {
              "flags": [
                "archive_dialogue"
              ]
            },
            "line": [
              "YOU",
              "We invited the skateboard makers to tell their story. Shouldn’t the illustrator get to tell theirs too?"
            ]
          },
          {
            "when": {
              "picked": [
                "h-monogram.1"
              ]
            },
            "line": [
              "YOU",
              "In 2012 we told a skate label to stop using our initials. Now an artist is asking us to respect their work."
            ]
          },
          {
            "when": {
              "picked": [
                "h-monogram.2"
              ]
            },
            "line": [
              "YOU",
              "We once decided to let a skate label use our pattern without a fight. Now we are on the other side of that decision."
            ]
          },
          {
            "when": {
              "picked": [
                "h-monogram.3"
              ]
            },
            "line": [
              "YOU",
              "We bought those skateboards for our archive. That didn’t give us the right to copy the artwork."
            ]
          }
        ],
        [
          {
            "when": {
              "flags": [
                "open_criteria"
              ]
            },
            "line": [
              "MARKETING DIRECTOR",
              "We argued that selection rules should be public. The artist’s followers are asking for the same transparency here."
            ]
          },
          {
            "when": {
              "flags": [
                "joint_council"
              ]
            },
            "line": [
              "ARTISTIC DIRECTOR",
              "The workshop and I agreed that both teams should have a voice. This artist has not even been invited into the room."
            ]
          },
          {
            "when": {
              "flags": [
                "director_mandate"
              ]
            },
            "line": [
              "ARTISTIC DIRECTOR",
              "You gave me the authority to approve my own work. I can see why the artist wants a say in how theirs is used."
            ]
          }
        ]
      ]
    },
    "quiet-season": {
      "id": "quiet-season",
      "role": "street",
      "year": 2018,
      "act": 3,
      "title": "Two orders",
      "location": "Shared studio",
      "setup": "You need to pay the rent. A client has offered you paid work, but that leaves less time for your own collection.",
      "dialogue": [
        [
          "YOU",
          "Two orders today. One from my aunt."
        ],
        [
          "MAYA",
          "A contract could cover rent. Or we could spend what we have on a new collection."
        ],
        [
          "YOU",
          "She wants to learn to print. Maybe we could run workshops and sell a few shirts here."
        ]
      ],
      "choices": [
        {
          "id": "quiet-season.1",
          "l": "Take paid jobs and keep a few pieces on sale",
          "tg": "indep",
          "e": {
            "$": 2
          },
          "o": "A client pays enough to cover another month’s rent. Your samples stay on the rack. No new buyers call.",
          "f": "quiet_contract",
          "finance": {
            "reason": "Paid design work contributed to available funds",
            "kind": "contribution"
          }
        },
        {
          "id": "quiet-season.2",
          "l": "Make a new collection and meet buyers",
          "tg": "weave",
          "e": {
            "$": -2,
            "cm": 2
          },
          "o": "A few buyers ask to see the new pieces. You’ve paid for samples and meetings without a firm order yet.",
          "f": "quiet_relaunch",
          "finance": {
            "reason": "New collection and buyer appointments",
            "kind": "operations"
          }
        },
        {
          "id": "quiet-season.3",
          "l": "Host workshops and small releases",
          "tg": "roots",
          "e": {
            "$": -1,
            "cr": 2
          },
          "o": "Local makers come to the workshops. You sell a few pieces at a time and keep making your own designs.",
          "f": "quiet_community",
          "finance": {
            "reason": "Workshop and release costs",
            "kind": "operations"
          }
        }
      ],
      "source": "0.2 authored extension",
      "variants": [
        {
          "when": {
            "flags": [
              "maya_departed"
            ]
          },
          "replace": [
            [
              "YOU",
              "Two orders today. One from my aunt."
            ],
            [
              "OPERATIONS MANAGER",
              "A contract could cover rent. Or we could spend what we have on a new collection."
            ],
            [
              "YOU",
              "She wants to learn to print. Maybe we could run workshops and sell a few shirts here."
            ]
          ]
        }
      ]
    },
    "partner-terms": {
      "id": "partner-terms",
      "role": "street",
      "year": 2018,
      "act": 3,
      "title": "Whose signature counts?",
      "location": "Studio, contracts on the table",
      "setup": "Before you negotiate with another company, your lawyer wants to settle which designs you can offer.",
      "dialogue": [
        [
          "YOU",
          "If another company wants our designs, what can I sign on my own?"
        ],
        [
          "COUNSEL",
          "Only the pieces you own outright. Your partners have a vote on the rest."
        ],
        [
          "YOU",
          "Could I leave our shared designs out of the deal?"
        ],
        [
          "COUNSEL",
          "Yes. You could also buy their share if they agree. Keep it all together and you can’t sign alone."
        ]
      ],
      "choices": [
        {
          "id": "partner-terms.1",
          "l": "Offer to buy your partners’ rights and keep their names on the work",
          "tg": "agreement",
          "e": {
            "$": -3,
            "au": 1
          },
          "o": "Your partners sell you their rights to the shared designs. Their names stay on the work.",
          "f": "partner_consent",
          "grant": [
            "partner_terms_reviewed"
          ],
          "reactions": [
            {
              "when": {
                "flags": [
                  "rafi_partner"
                ]
              },
              "effects": {},
              "grant": [
                "partner_refused",
                "partner_terms_reviewed"
              ],
              "outcome": "Rafi slides the cheque back. “I wanted to build something, not sell my name. Leave our collection out of the deal.” You keep your money, but need another plan."
            },
            {
              "when": {
                "flags": [
                  "shared_credit",
                  "public_face"
                ]
              },
              "effects": {},
              "grant": [
                "partner_refused",
                "partner_terms_reviewed"
              ],
              "outcome": "Maya folds the contract. “You got the cover. I stayed because we agreed to decide together. I’m not selling that.” No money changes hands."
            }
          ],
          "finance": {
            "reason": "Rights buyout, only if agreed",
            "kind": "operations"
          }
        },
        {
          "id": "partner-terms.2",
          "l": "Exclude shared designs and sign only for your own",
          "tg": "agreement",
          "e": {
            "au": -1
          },
          "o": "Your partners keep their rights and votes on shared work. You can sign a deal for your own designs.",
          "f": "rights_ringfenced",
          "grant": [
            "partner_terms_reviewed"
          ],
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        },
        {
          "id": "partner-terms.3",
          "l": "Keep rights shared. Rule out a takeover",
          "tg": "agreement",
          "e": {},
          "o": "You and your partners agree to keep deciding together which companies can use the designs.",
          "f": "rights_preserved",
          "grant": [
            "partner_terms_reviewed"
          ],
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        }
      ],
      "source": "0.2 authored extension"
    },
    "showroom-selection": {
      "id": "showroom-selection",
      "role": "street",
      "year": 2020,
      "act": 4,
      "title": "Twelve places for 27 labels",
      "location": "Collective showroom",
      "setup": "Twenty-seven labels have applied to show their clothes. Your showroom has space for twelve.",
      "dialogue": [
        [
          "YOUNG DESIGNER",
          "Twenty-seven labels. Twelve racks. I counted twice."
        ],
        [
          "BUYER",
          "The best sellers will pay for those racks. They’ll bring buyers, too. Where does that leave the newcomers?"
        ],
        [
          "YOU",
          "I used to be the one asking. We could pay judges to save places for newcomers."
        ],
        [
          "YOUNG DESIGNER",
          "Or put all twenty-seven names in a hat. I’ll lend you mine."
        ]
      ],
      "choices": [
        {
          "id": "showroom-selection.1",
          "l": "Pay a jury to choose labels and reserve places for newcomers",
          "tg": "showroom",
          "e": {
            "$": -1,
            "cr": 1
          },
          "o": "A different group of judges will choose the labels each season. New designers get places that used to go to the founders.",
          "f": "rotating_jury",
          "finance": {
            "reason": "Funding reserved places and independent selection",
            "kind": "operations"
          }
        },
        {
          "id": "showroom-selection.2",
          "l": "Rent the racks to labels with the strongest sales",
          "tg": "showroom",
          "e": {
            "$": 2,
            "cr": -1
          },
          "o": "The rack fees cover the rent. Your share of showroom orders brings in $2,000. Few newcomers get a place.",
          "f": "showroom_gatekeeping",
          "finance": {
            "reason": "Your share of showroom orders after costs",
            "kind": "operations"
          }
        },
        {
          "id": "showroom-selection.3",
          "l": "Draw twelve names at random from eligible labels",
          "tg": "showroom",
          "e": {
            "au": -1
          },
          "o": "Every eligible label has the same chance. Buyers say it’s harder to plan a visit when they don’t know who will be there.",
          "f": "showroom_lottery",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        }
      ],
      "source": "0.2 authored extension"
    },
    "h-board-review": {
      "id": "h-board-review",
      "role": "house",
      "year": 2018,
      "act": 3,
      "title": "The hiring vote",
      "location": "Boardroom",
      "setup": "The menswear director is leaving. The board must approve an interview with the streetwear designer. You make the appointment.",
      "dialogue": [
        [
          "STRATEGY DIRECTOR",
          "The streetwear designer has a following. Can he win over our regulars?"
        ],
        [
          "WORKSHOP DIRECTOR",
          "It can take my cutters three weeks to turn a sketch into a sample. I want training for my team and a seat at design reviews."
        ],
        [
          "YOU",
          "If we promise both, will you let me interview him for menswear?"
        ]
      ],
      "choices": [
        {
          "id": "h-board-review.1",
          "l": "Request an open search with training and workshop reviews",
          "tg": "boardvote",
          "e": {
            "ct": -1
          },
          "o": "The board agrees to interview the independent designer. The workshop gets training and a seat at design reviews.",
          "f": "renewed_mandate",
          "reactions": [
            {
              "when": {
                "voteFails": true
              },
              "effects": {},
              "grant": [
                "restricted_mandate"
              ],
              "outcome": "You lose the vote to interview the independent designer. You can still choose the workshop veteran or the couture designer."
            }
          ]
        },
        {
          "id": "h-board-review.2",
          "l": "Limit the search to established fashion designers",
          "tg": "boardvote",
          "e": {
            "ct": 1
          },
          "o": "Only the workshop veteran and the couture designer are eligible. The independent designer is out of the running.",
          "f": "restricted_mandate"
        }
      ],
      "source": "0.5.6 house revision: cultural relevance, distinction and authority; commercial consequences qualitative. Dolbec (2025), pp. 7, 11–14. Fictional decisions and thresholds.",
      "variants": [],
      "memory": [
        [
          {
            "when": {
              "picked": [
                "h-collab.1"
              ]
            },
            "line": [
              "MARKETING DIRECTOR",
              "The pop-ups sold well. Would those buyers come back if we gave a streetwear designer the menswear job?"
            ]
          },
          {
            "when": {
              "picked": [
                "h-collab.3"
              ]
            },
            "line": [
              "MARKETING DIRECTOR",
              "We turned down the collection. We know how it sold for our rival, but we can only guess how it would have sold here."
            ]
          }
        ],
        [
          {
            "when": {
              "flags": [
                "review_commissioned"
              ]
            },
            "line": [
              "STRATEGY DIRECTOR",
              "Marketing has finished the study we requested. We know more about what younger buyers want."
            ]
          },
          {
            "when": {
              "flags": [
                "board_veto"
              ]
            },
            "line": [
              "STRATEGY DIRECTOR",
              "The board still has final approval over designs. Would he take the job on those terms?"
            ]
          },
          {
            "when": {},
            "line": [
              "STRATEGY DIRECTOR",
              "We did not commission a formal review last time. We will make this decision on the evidence we have."
            ]
          }
        ]
      ]
    },
    "partner-counter": {
      "id": "partner-counter",
      "role": "street",
      "year": 2018,
      "act": 3,
      "title": "Your partners refuse to sell",
      "location": "Studio, later that evening",
      "setup": "Your partners want to keep their rights. You can still negotiate over the work you own alone.",
      "dialogue": [
        [
          "YOU",
          "I can’t sell designs that also belong to my partners."
        ],
        [
          "COUNSEL",
          "Then limit the deal to your own designs. Or walk away from the deal."
        ],
        [
          "YOU",
          "So I can still sign if I leave our shared designs out?"
        ]
      ],
      "variants": [
        {
          "when": {
            "flags": [
              "rafi_partner",
              "shared_credit"
            ]
          },
          "replace": [
            [
              "RAFI",
              "I’m keeping our collection. I’m not selling my name."
            ],
            [
              "MAYA",
              "And the work we share stays ours. I still want a say here."
            ],
            [
              "YOU",
              "I can negotiate for my own designs and leave both collections out of the deal."
            ]
          ]
        },
        {
          "when": {
            "flags": [
              "rafi_partner"
            ]
          },
          "replace": [
            [
              "RAFI",
              "I’m not trying to kill your deal. I’m trying to keep ours."
            ],
            [
              "YOU",
              "If we keep our collection separate, would you let me sign?"
            ],
            [
              "RAFI",
              "Yes. The new company gets none of our designs. Both names stay on our collection."
            ]
          ]
        },
        {
          "when": {
            "flags": [
              "shared_credit"
            ]
          },
          "replace": [
            [
              "MAYA",
              "We agreed to choose designs together. I want to keep that vote."
            ],
            [
              "YOU",
              "What if we keep the shared designs out of their hands?"
            ],
            [
              "MAYA",
              "And we still make decisions together here. Then we can talk."
            ]
          ]
        }
      ],
      "choices": [
        {
          "id": "partner-counter.1",
          "l": "Exclude shared designs and negotiate for your own",
          "tg": "agreement",
          "e": {
            "au": -1
          },
          "f": "rights_ringfenced",
          "grant": [
            "partner_counter_done"
          ],
          "o": "Your partners agree. You can sign for your own designs. Everyone who made the shared pieces keeps their rights and their vote.",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        },
        {
          "id": "partner-counter.2",
          "l": "Keep rights shared and rule out a takeover",
          "tg": "agreement",
          "e": {},
          "f": "rights_preserved",
          "grant": [
            "partner_counter_done"
          ],
          "o": "You withdraw the offer. Your partners keep their rights to the designs.",
          "finance": {
            "reason": "No incremental cash movement is modeled for this decision.",
            "kind": "operations"
          }
        }
      ],
      "source": "0.3 fictional negotiation"
    }
  }
};
export const OPENING_ART = [
  "./assets/cf459c95a00e3a08.webp",
  "./assets/cc998a3c1abb1aed.webp",
  "./assets/6505128e823a1430.webp",
  "./assets/67edb134bbe00d22.webp"
];
export const ACT_ONE_ART = {
  "public-echo": [
    {
      "id": "street.public-echo.p01",
      "dialogue_index": 0,
      "speaker": "MAYA",
      "bubble": [
        0.5,
        0.65,
        0.48,
        0.3
      ],
      "mouth": [
        0.75,
        0.58
      ],
      "tail": "72.5,67.0 77.5,67.0 75.0,61.0",
      "alt": "Maya points at the laptop beneath a row of shirts bearing the upturned face from the Paris comparison.",
      "src": "./assets/03462fd64b000b65.webp"
    },
    {
      "id": "street.public-echo.p02",
      "dialogue_index": 1,
      "speaker": "YOU",
      "bubble": [
        0.5,
        0.65,
        0.48,
        0.3
      ],
      "mouth": [
        0.79,
        0.54
      ],
      "tail": "76.5,67.0 81.5,67.0 79.0,57.0",
      "alt": "The designer rubs his brow at the unexpected publicity.",
      "src": "./assets/84386e3043ac6a90.webp"
    },
    {
      "id": "street.public-echo.p03",
      "dialogue_index": 2,
      "speaker": "MAYA",
      "bubble": [
        0.5,
        0.55,
        0.48,
        0.3
      ],
      "mouth": [
        0.77,
        0.43
      ],
      "tail": "74.5,57.0 79.5,57.0 77.0,46.0",
      "alt": "Maya holds up a small zine as she asks who should receive credit.",
      "src": "./assets/adafa102ed305aa5.webp"
    },
    {
      "id": "street.public-echo.p04",
      "dialogue_index": null,
      "speaker": null,
      "bubble": [
        0.025,
        0.025,
        0.46,
        0.3
      ],
      "mouth": null,
      "alt": "A zine, photo proofs and the original upturned-face shirt share the printing table.",
      "src": "./assets/fe6023fd27530ac1.webp"
    }
  ],
  "legal-reply": [
    {
      "id": "street.legal-reply.p01",
      "dialogue_index": 0,
      "speaker": "COUNSEL",
      "bubble": [
        0.5,
        0.63,
        0.48,
        0.3
      ],
      "mouth": [
        0.8,
        0.51
      ],
      "tail": "77.5,65.0 82.5,65.0 80.0,54.0",
      "alt": "At a modest legal-aid desk, counsel hands the designer a letter.",
      "src": "./assets/ded4c80324872fc5.webp"
    },
    {
      "id": "street.legal-reply.p02",
      "dialogue_index": 1,
      "speaker": "YOU",
      "bubble": [
        0.49,
        0.65,
        0.48,
        0.3
      ],
      "mouth": [
        0.73,
        0.53
      ],
      "tail": "70.5,67.0 75.5,67.0 73.0,56.0",
      "alt": "The designer studies the cream stationery with a rueful smile.",
      "src": "./assets/90d01d4297c9e5e5.webp"
    },
    {
      "id": "street.legal-reply.p03",
      "dialogue_index": 2,
      "speaker": "COUNSEL",
      "bubble": [
        0.5,
        0.51,
        0.48,
        0.3
      ],
      "mouth": [
        0.8,
        0.39
      ],
      "tail": "77.5,53.0 82.5,53.0 80.0,42.0",
      "alt": "Counsel lays out the available responses across the desk.",
      "src": "./assets/7e07c88a74f26252.webp"
    },
    {
      "id": "street.legal-reply.p04",
      "dialogue_index": null,
      "speaker": null,
      "bubble": [
        0.025,
        0.025,
        0.46,
        0.3
      ],
      "mouth": null,
      "alt": "An envelope, folded shirt, pencil and case folder on the desk.",
      "src": "./assets/6a2fa871be90d0ac.webp"
    }
  ],
  "make": [
    {
      "id": "street.make.p01",
      "dialogue_index": 0,
      "speaker": "LUC",
      "bubble": [
        0.45999999999999996,
        0.51,
        0.48,
        0.3
      ],
      "mouth": [
        0.7,
        0.39
      ],
      "tail": "67.5,53.0 72.5,53.0 70.0,42.0",
      "alt": "Luc offers the designer a length of fine cloth across a cutting table.",
      "src": "./assets/1fd3ad640e4d47ad.webp"
    },
    {
      "id": "street.make.p02",
      "dialogue_index": 1,
      "speaker": "YOU",
      "bubble": [
        0.5,
        0.62,
        0.48,
        0.3
      ],
      "mouth": [
        0.76,
        0.5
      ],
      "tail": "73.5,64.0 78.5,64.0 76.0,53.0",
      "alt": "The designer feels the cloth while considering the cost.",
      "src": "./assets/e5f69805decdfea1.webp"
    },
    {
      "id": "street.make.p03",
      "dialogue_index": 2,
      "speaker": "LUC",
      "bubble": [
        0.5,
        0.38,
        0.48,
        0.3
      ],
      "mouth": [
        0.8,
        0.26
      ],
      "tail": "77.5,40.0 82.5,40.0 80.0,29.0",
      "alt": "Luc gestures toward the local printing equipment.",
      "src": "./assets/865ff5df3cb8eb06.webp"
    },
    {
      "id": "street.make.p04",
      "dialogue_index": 3,
      "speaker": "YOU",
      "bubble": [
        0.5,
        0.46,
        0.48,
        0.3
      ],
      "mouth": [
        0.75,
        0.34
      ],
      "tail": "72.5,48.0 77.5,48.0 75.0,37.0",
      "alt": "The designer weighs a fine fabric against a simple tee.",
      "src": "./assets/2a029310443ed7ed.webp"
    }
  ],
  "mood": [
    {
      "id": "street.mood.p01",
      "dialogue_index": 0,
      "speaker": "MAYA",
      "bubble": [
        0.44000000000000006,
        0.47,
        0.48,
        0.3
      ],
      "mouth": [
        0.68,
        0.35
      ],
      "tail": "65.5,49.0 70.5,49.0 68.0,38.0",
      "alt": "Maya takes old reference sheets off the studio moodboard.",
      "src": "./assets/19725e68f496300c.webp"
    },
    {
      "id": "street.mood.p02",
      "dialogue_index": 1,
      "speaker": "YOU",
      "bubble": [
        0.5,
        0.6,
        0.48,
        0.3
      ],
      "mouth": [
        0.81,
        0.48
      ],
      "tail": "78.5,62.0 83.5,62.0 81.0,51.0",
      "alt": "The designer points at the climbing jacket that remains.",
      "src": "./assets/81c1722820a01575.webp"
    },
    {
      "id": "street.mood.p03",
      "dialogue_index": 2,
      "speaker": "MAYA",
      "bubble": [
        0.5,
        0.56,
        0.48,
        0.3
      ],
      "mouth": [
        0.85,
        0.44
      ],
      "tail": "82.5,58.0 87.5,58.0 85.0,47.0",
      "alt": "Maya holds up a wrench beside the gallery invitation.",
      "src": "./assets/847001f24f78db63.webp"
    },
    {
      "id": "street.mood.p04",
      "dialogue_index": 3,
      "speaker": "YOU",
      "bubble": [
        0.5,
        0.56,
        0.48,
        0.3
      ],
      "mouth": [
        0.8,
        0.44
      ],
      "tail": "77.5,58.0 82.5,58.0 80.0,47.0",
      "alt": "The designer pauses over his sketchbook, considering the remaining references.",
      "src": "./assets/48d5b71f61c43305.webp"
    }
  ],
  "night": [
    {
      "id": "street.night.p01",
      "dialogue_index": 0,
      "speaker": "CAPTION",
      "bubble": [
        0.025,
        0.025,
        0.46,
        0.3
      ],
      "mouth": null,
      "layout": "below",
      "alt": "A packed club crowd wears the label’s portrait-print shirts.",
      "src": "./assets/944a3b46064782b0.webp"
    },
    {
      "id": "street.night.p02",
      "dialogue_index": 1,
      "speaker": "DJ",
      "bubble": [
        0.5,
        0.48,
        0.48,
        0.3
      ],
      "mouth": [
        0.78,
        0.36
      ],
      "tail": "75.5,50.0 80.5,50.0 78.0,39.0",
      "layout": "below",
      "alt": "The DJ gestures from her decks toward the people wearing the shirts.",
      "src": "./assets/4ea2f1b3e0b503c4.webp"
    },
    {
      "id": "street.night.p03",
      "dialogue_index": 2,
      "speaker": "YOU",
      "bubble": [
        0.44000000000000006,
        0.65,
        0.48,
        0.3
      ],
      "mouth": [
        0.68,
        0.57
      ],
      "tail": "65.5,67.0 70.5,67.0 68.0,60.0",
      "layout": "below",
      "alt": "The designer leans closer to hear the DJ over the music.",
      "src": "./assets/01a0d5cfdfdcc7dc.webp"
    },
    {
      "id": "street.night.p04",
      "dialogue_index": 3,
      "speaker": "DJ",
      "bubble": [
        0.5,
        0.55,
        0.48,
        0.3
      ],
      "mouth": [
        0.75,
        0.43
      ],
      "tail": "72.5,57.0 77.5,57.0 75.0,46.0",
      "layout": "below",
      "alt": "The DJ counts three possible collaborations on her fingers.",
      "src": "./assets/c73beaeda136b9f0.webp"
    },
    {
      "id": "street.night.p05",
      "dialogue_index": 4,
      "speaker": "YOU",
      "bubble": [
        0.5,
        0.52,
        0.48,
        0.3
      ],
      "mouth": [
        0.8,
        0.4
      ],
      "tail": "77.5,54.0 82.5,54.0 80.0,43.0",
      "layout": "below",
      "alt": "The designer considers the opportunities beside the club’s brick wall.",
      "src": "./assets/abe2ec4c97b9ba5f.webp"
    },
    {
      "id": "street.night.p06",
      "dialogue_index": null,
      "speaker": null,
      "bubble": [
        0.025,
        0.025,
        0.46,
        0.3
      ],
      "mouth": null,
      "layout": "below",
      "alt": "Headphones, a shirt and an abstract club flyer under warm light.",
      "src": "./assets/9847ff1b50247053.webp"
    }
  ],
  "club-night": [
    {
      "id": "street.club-night.p01",
      "dialogue_index": 0,
      "speaker": "MAYA",
      "bubble": [
        0.5,
        0.59,
        0.48,
        0.3
      ],
      "mouth": [
        0.81,
        0.47
      ],
      "tail": "78.5,61.0 83.5,61.0 81.0,50.0",
      "alt": "At the loading dock, Maya holds a folder beside the stairs to the larger venue.",
      "src": "./assets/15c3f6acd363483f.webp"
    },
    {
      "id": "street.club-night.p02",
      "dialogue_index": 1,
      "speaker": "YOU",
      "bubble": [
        0.5,
        0.63,
        0.48,
        0.3
      ],
      "mouth": [
        0.79,
        0.51
      ],
      "tail": "76.5,65.0 81.5,65.0 79.0,54.0",
      "alt": "The designer looks up toward the roped-off upstairs entrance.",
      "src": "./assets/a514d509247cf066.webp"
    },
    {
      "id": "street.club-night.p03",
      "dialogue_index": 2,
      "speaker": "MAYA",
      "bubble": [
        0.5,
        0.48,
        0.48,
        0.3
      ],
      "mouth": [
        0.83,
        0.36
      ],
      "tail": "80.5,50.0 85.5,50.0 83.0,39.0",
      "alt": "Maya rests her hand on the contract folder, asking who will choose the performers.",
      "src": "./assets/0f28df5f5d3ca53a.webp"
    },
    {
      "id": "street.club-night.p04",
      "dialogue_index": null,
      "speaker": null,
      "bubble": [
        0.025,
        0.025,
        0.46,
        0.3
      ],
      "mouth": null,
      "alt": "A speaker case and coiled cable sit below the stairs.",
      "src": "./assets/2a753fe8de35ae67.webp"
    }
  ],
  "tour-merch": [
    {
      "id": "street.tour-merch.p01",
      "dialogue_index": 0,
      "speaker": "RAFI",
      "bubble": [
        0.49,
        0.55,
        0.48,
        0.3
      ],
      "mouth": [
        0.73,
        0.43
      ],
      "tail": "70.5,57.0 75.5,57.0 73.0,46.0",
      "alt": "Rafi grins over an empty merchandise box backstage.",
      "src": "./assets/d833421ba6f9b28a.webp"
    },
    {
      "id": "street.tour-merch.p02",
      "dialogue_index": 1,
      "speaker": "YOU",
      "bubble": [
        0.5,
        0.47,
        0.48,
        0.3
      ],
      "mouth": [
        0.79,
        0.35
      ],
      "tail": "76.5,49.0 81.5,49.0 79.0,38.0",
      "alt": "The designer holds up a remaining sample shirt.",
      "src": "./assets/17ef951befd3a120.webp"
    },
    {
      "id": "street.tour-merch.p03",
      "dialogue_index": 2,
      "speaker": "RAFI",
      "bubble": [
        0.49,
        0.48,
        0.48,
        0.3
      ],
      "mouth": [
        0.73,
        0.36
      ],
      "tail": "70.5,50.0 75.5,50.0 73.0,39.0",
      "alt": "Rafi gestures toward an open sketchbook, proposing shared ownership.",
      "src": "./assets/d0785dc91c9a908a.webp"
    },
    {
      "id": "street.tour-merch.p04",
      "dialogue_index": null,
      "speaker": null,
      "bubble": [
        0.025,
        0.025,
        0.46,
        0.3
      ],
      "mouth": null,
      "alt": "An empty carton, sample shirt, microphone and open sketchbook on the table.",
      "src": "./assets/9d65ce1f2f499dca.webp"
    }
  ],
  "flash-rights": [
    {
      "id": "street.flash-rights.p01",
      "dialogue_index": 0,
      "speaker": "INES",
      "bubble": [
        0.5,
        0.64,
        0.48,
        0.3
      ],
      "mouth": [
        0.78,
        0.52
      ],
      "tail": "75.5,66.0 80.5,66.0 78.0,55.0",
      "alt": "Ines examines the botanical design on the designer’s sample shirt.",
      "src": "./assets/a622a58653f4d1d7.webp"
    },
    {
      "id": "street.flash-rights.p02",
      "dialogue_index": 1,
      "speaker": "YOU",
      "bubble": [
        0.5,
        0.55,
        0.48,
        0.3
      ],
      "mouth": [
        0.75,
        0.43
      ],
      "tail": "72.5,57.0 77.5,57.0 75.0,46.0",
      "alt": "The designer looks surprised that the drawing is not Ines’s alone.",
      "src": "./assets/2c1ad7c65bd906a5.webp"
    },
    {
      "id": "street.flash-rights.p03",
      "dialogue_index": 2,
      "speaker": "INES",
      "bubble": [
        0.5,
        0.5800000000000001,
        0.48,
        0.3
      ],
      "mouth": [
        0.81,
        0.46
      ],
      "tail": "78.5,60.0 83.5,60.0 81.0,49.0",
      "alt": "Ines points to several artists’ drawing sheets on the studio wall.",
      "src": "./assets/668fc11c8abf93ab.webp"
    },
    {
      "id": "street.flash-rights.p04",
      "dialogue_index": null,
      "speaker": null,
      "bubble": [
        0.025,
        0.025,
        0.46,
        0.3
      ],
      "mouth": null,
      "alt": "Different botanical drawing sheets and an unprinted tee lie on the studio desk.",
      "src": "./assets/6ce544fbae7be5f3.webp"
    }
  ],
  "h-outlets": [
    {
      "id": "house.h-outlets.p01",
      "dialogue_index": 0,
      "speaker": "FINANCE DIRECTOR",
      "bubble": [
        0.5,
        0.56,
        0.48,
        0.3
      ],
      "mouth": [
        0.81,
        0.44
      ],
      "tail": "78.5,58.0 83.5,58.0 81.0,47.0",
      "alt": "The finance director presents a ledger to the Vauclair chair.",
      "src": "./assets/de210844387d4dbe.webp"
    },
    {
      "id": "house.h-outlets.p02",
      "dialogue_index": 1,
      "speaker": "YOU",
      "bubble": [
        0.5,
        0.52,
        0.48,
        0.3
      ],
      "mouth": [
        0.81,
        0.4
      ],
      "tail": "78.5,54.0 83.5,54.0 81.0,43.0",
      "alt": "The chair holds a photograph of discounted clothes beside a toaster display.",
      "src": "./assets/411e95d31a1526e1.webp"
    },
    {
      "id": "house.h-outlets.p03",
      "dialogue_index": 2,
      "speaker": "FINANCE DIRECTOR",
      "bubble": [
        0.5,
        0.45,
        0.48,
        0.3
      ],
      "mouth": [
        0.84,
        0.33
      ],
      "tail": "81.5,47.0 86.5,47.0 84.0,36.0",
      "alt": "The finance director discusses the house’s commercial position.",
      "src": "./assets/7c9b9a187046966c.webp"
    },
    {
      "id": "house.h-outlets.p04",
      "dialogue_index": 3,
      "speaker": "YOU",
      "bubble": [
        0.5,
        0.54,
        0.48,
        0.3
      ],
      "mouth": [
        0.82,
        0.42
      ],
      "tail": "79.5,56.0 84.5,56.0 82.0,45.0",
      "alt": "The chair considers an inherited couture coat and what the house name means.",
      "src": "./assets/97d5e46e3774f5a2.webp"
    }
  ],
  "h-outlet-pressure": [
    {
      "id": "house.h-outlet-pressure.p01",
      "dialogue_index": 0,
      "speaker": "FINANCE DIRECTOR",
      "bubble": [
        0.5,
        0.52,
        0.48,
        0.3
      ],
      "mouth": [
        0.81,
        0.4
      ],
      "tail": "78.5,54.0 83.5,54.0 81.0,43.0",
      "alt": "The finance director places the outlet figures before the board.",
      "src": "./assets/0320eba22bd9b617.webp"
    },
    {
      "id": "house.h-outlet-pressure.p02",
      "dialogue_index": 1,
      "speaker": "WORKSHOP DIRECTOR",
      "bubble": [
        0.5,
        0.56,
        0.48,
        0.3
      ],
      "mouth": [
        0.8,
        0.44
      ],
      "tail": "77.5,58.0 82.5,58.0 80.0,47.0",
      "alt": "The workshop director shows a photograph of discounted tracksuits.",
      "src": "./assets/ed8f7974dec326cf.webp"
    },
    {
      "id": "house.h-outlet-pressure.p03",
      "dialogue_index": 2,
      "speaker": "YOU",
      "bubble": [
        0.5,
        0.49,
        0.48,
        0.3
      ],
      "mouth": [
        0.79,
        0.37
      ],
      "tail": "76.5,51.0 81.5,51.0 79.0,40.0",
      "alt": "The chair weighs workshop funding against the house’s reputation.",
      "src": "./assets/5d0349b96a1eceb6.webp"
    },
    {
      "id": "house.h-outlet-pressure.p04",
      "dialogue_index": null,
      "speaker": null,
      "bubble": [
        0.025,
        0.025,
        0.46,
        0.3
      ],
      "mouth": null,
      "alt": "A sewing pattern, ledger, photograph and cloth swatch share the boardroom table.",
      "src": "./assets/27d08de50d602552.webp"
    }
  ],
  "h-street-look": [
    {
      "id": "house.h-street-look.p01",
      "dialogue_index": 0,
      "speaker": "CREATIVE TEAM",
      "bubble": [
        0.5,
        0.47,
        0.48,
        0.3
      ],
      "mouth": [
        0.8,
        0.35
      ],
      "tail": "77.5,49.0 82.5,49.0 80.0,38.0",
      "alt": "A member of the creative team shows the chair a photograph of a skate-shop queue.",
      "src": "./assets/07b9cfa7590eedc1.webp"
    },
    {
      "id": "house.h-street-look.p02",
      "dialogue_index": 1,
      "speaker": "YOU",
      "bubble": [
        0.5,
        0.48,
        0.48,
        0.3
      ],
      "mouth": [
        0.75,
        0.36
      ],
      "tail": "72.5,50.0 77.5,50.0 75.0,39.0",
      "alt": "The chair looks up from sketches of tailored jackets.",
      "src": "./assets/755efe3cf38712a6.webp"
    },
    {
      "id": "house.h-street-look.p03",
      "dialogue_index": 2,
      "speaker": "CREATIVE TEAM",
      "bubble": [
        0.5,
        0.46,
        0.48,
        0.3
      ],
      "mouth": [
        0.8,
        0.34
      ],
      "tail": "77.5,48.0 82.5,48.0 80.0,37.0",
      "alt": "The creative team compares a hoodie with a couture jacket.",
      "src": "./assets/ac0ada73bfb7dbd2.webp"
    },
    {
      "id": "house.h-street-look.p04",
      "dialogue_index": 3,
      "speaker": "YOU",
      "bubble": [
        0.5,
        0.46,
        0.48,
        0.3
      ],
      "mouth": [
        0.81,
        0.34
      ],
      "tail": "78.5,48.0 83.5,48.0 81.0,37.0",
      "alt": "The chair considers the two garments before deciding on the collection.",
      "src": "./assets/0d4636f71d1279e2.webp"
    }
  ],
  "h-monogram": [
    {
      "id": "house.h-monogram.p01",
      "dialogue_index": 0,
      "speaker": "LEGAL COUNSEL",
      "bubble": [
        0.5,
        0.52,
        0.48,
        0.3
      ],
      "mouth": [
        0.78,
        0.4
      ],
      "tail": "75.5,54.0 80.5,54.0 78.0,43.0",
      "alt": "Legal counsel shows the chair a photograph of a skateboard carrying the house’s pattern.",
      "src": "./assets/9196831f4dc63ca0.webp"
    },
    {
      "id": "house.h-monogram.p02",
      "dialogue_index": 1,
      "speaker": "YOU",
      "bubble": [
        0.5,
        0.54,
        0.48,
        0.3
      ],
      "mouth": [
        0.77,
        0.42
      ],
      "tail": "74.5,56.0 79.5,56.0 77.0,45.0",
      "alt": "The chair studies the skateboard photograph with interest.",
      "src": "./assets/b9cabbbf4030af11.webp"
    },
    {
      "id": "house.h-monogram.p03",
      "dialogue_index": 2,
      "speaker": "LEGAL COUNSEL",
      "bubble": [
        0.49,
        0.48,
        0.48,
        0.3
      ],
      "mouth": [
        0.73,
        0.36
      ],
      "tail": "70.5,50.0 75.5,50.0 73.0,39.0",
      "alt": "Counsel holds the letter beside the image of the sold-out skateboard.",
      "src": "./assets/13bf42d6cf7b3126.webp"
    },
    {
      "id": "house.h-monogram.p04",
      "dialogue_index": 3,
      "speaker": "YOU",
      "bubble": [
        0.5,
        0.49,
        0.48,
        0.3
      ],
      "mouth": [
        0.82,
        0.37
      ],
      "tail": "79.5,51.0 84.5,51.0 82.0,40.0",
      "alt": "The chair gives a wry smile at the late arrival of the lawyers.",
      "src": "./assets/9321eaf77deca72f.webp"
    }
  ]
};
export const STREET_ART = {
  "scenes": {
    "shelf": {
      "src": "./assets/8be8f493523f882a.webp",
      "alts": [
        "Buyer examines a teal work jacket on a rail; designer waits across the room.",
        "The designer holds up a hanger and jacket, questioning the buyer’s distinction.",
        "Buyer gestures at the dividing doorway between luxury and contemporary departments.",
        "Designer gathers his garment bag at the glass exit, neither defeated nor triumphant."
      ]
    },
    "post": {
      "src": "./assets/ddc0301d4a2aafd5.webp",
      "alts": [
        "Overhead buzzing early-2010s phone beside a short stack of hoodies and order slips.",
        "Designer leans over the phone, surprise turning to concern.",
        "Close-up of the nearly empty hoodie shelf; twelve garments at most, open packing box.",
        "Designer holds a sample between an open shipping carton and a padded press envelope, undecided."
      ],
      "captionLayout": {
        "when": {
          "picked": [
            "night.2"
          ]
        },
        "frames": [
          0,
          2,
          3
        ]
      }
    },
    "paris": {
      "src": "./assets/be79b6e3f5bfe72a.webp",
      "alts": [
        "Producer and designer walk through an empty modest runway room, stacked chairs.",
        "Designer looks down the long empty runway; window light in his eyes.",
        "Producer indicates a seating plan and practical lighting equipment.",
        "Close designer with sample bag, considering the expense, empty venue reflected in a window."
      ]
    },
    "name": {
      "src": "./assets/7eab43746e288747.webp",
      "alts": [
        "The editor holds a magazine mockup beside the designer and a portrait backdrop.",
        "Designer gestures toward several garments and a group contact sheet on the table.",
        "Editor places one empty portrait frame upright under a studio lamp.",
        "Designer looks at the blank space for a portrait, not posing yet."
      ]
    },
    "couture": {
      "src": "./assets/f1d757fb2e195689.webp",
      "alts": [
        "Producer hands designer a cream invitation with abstract marks, no readable writing.",
        "Designer holds up his familiar sweatshirt beside the invitation with amused disbelief.",
        "Producer opens a curtain onto an empty raw venue awaiting a show.",
        "Overhead contrasting workwear, tailor shears and blank sketchbook; no collection chosen."
      ]
    },
    "collab": {
      "src": "./assets/02f1dc87fcf16edc.webp",
      "alts": [
        "Representative and designer face each other across a rail holding six unbranded garments.",
        "Designer examines two blank garment labels laid side by side.",
        "Representative closes a small seasonal sample folder, pleasant but noncommittal.",
        "Designer looks toward a velvet rope across the rear doorway; tension without villainy."
      ]
    },
    "bomber": {
      "src": "./assets/3691a71a20e436ab.webp",
      "alts": [
        "Mink-lined surplus-inspired bomber on a mannequin in a dramatically lit window.",
        "Designer studies the luxury bomber beside his own practical jacket reflected in glass.",
        "Detail of plush lining, polished hanger and price card with no readable writing.",
        "Designer pulls his own worn cuff straight, reflected city pedestrians behind him."
      ]
    },
    "offer": {
      "src": "./assets/4a5e2d31d812ae8c.webp",
      "alts": [
        "Chair stands beside a design department desk with sketches and staffing folders.",
        "Designer sits across from her, alert and surprised.",
        "Chair opens the office door toward a busy distant workshop.",
        "Designer touches the label on his own garment bag, considering whose name survives."
      ]
    },
    "heritage": {
      "src": "./assets/a3644f1e446f3e7d.webp",
      "alts": [
        "Workshop director shows the structured shoulder of an archive jacket on a dress form.",
        "Designer adjusts a draped shoulder with his fingers, testing a new line.",
        "Workshop director gestures toward the sewing table and waiting skilled makers.",
        "Both lean over the same unfinished shoulder, ready to try rather than already agreeing."
      ]
    },
    "story": {
      "src": "./assets/6a9620bc5f10ba84.webp",
      "alts": [
        "A silver-haired reporter switches on a recorder at the workshop table.",
        "Designer gestures toward sewing benches and the makers beyond him.",
        "Reporter pauses pen over the small notebook, listening.",
        "Designer looks from recorder to a pinboard of old workshop photographs, thoughtful."
      ]
    },
    "stake": {
      "src": "./assets/4f940f911c28c9f4.webp",
      "alts": [
        "Investor lays three shop-floor plans on a table.",
        "Designer studies the plans with a sample jacket across his chair.",
        "Investor points to seats around a boardroom table through glass.",
        "Close designer and unsigned contract folder; his hand rests beside it, no pen touching paper."
      ]
    },
    "forward": {
      "src": "./assets/0dbb530c8ad3932f.webp",
      "alts": [
        "Young designer unfolds a faded early portrait-print tee.",
        "Designer recognizes the print with a small rueful smile.",
        "Young designer opens a rough first-collection sketchbook.",
        "Their hands rest on opposite sides of the open sketchbook; no promise or hiring depicted."
      ],
      "panels": {
        "0": {
          "src": "./assets/d39145d71024be7b.webp",
          "alt": "The young designer unfolds a worn shirt. The diagonal stripe and dark triangle beneath the chin are still visible."
        },
        "1": {
          "src": "./assets/757738afa3792278.webp",
          "alt": "The designer recognizes the original stencil as she holds up the faded cotton."
        }
      }
    },
    "local-capacity": {
      "src": "./assets/a410a6784ee02f9a.webp",
      "alts": [
        "Luc stands beside a well-used printing machine with a stack of orders.",
        "Designer looks from the machine to a manufacturing sample on the table.",
        "Luc rests his hand on the machine, tired but proud; apprentice bench empty.",
        "Overhead maintenance tools and production samples, no new machine bought yet."
      ],
      "panels": {
        "0": {
          "src": "./assets/f4ec6543d160bd73.webp",
          "alt": "Luc stands beside an idle press. Two small slips lie on the bare table.",
          "when": {
            "max": {
              "cr": 4
            }
          }
        }
      }
    },
    "italian-terms": {
      "src": "./assets/03795fb151a76f39.webp",
      "alts": [
        "Elena unrolls fine cloth along a factory inspection table.",
        "Designer feels the fabric while watching the invoice folder.",
        "Elena compares a large fabric roll with a small cut length.",
        "Designer stands between cutting table and packed fabric rolls, choice still open."
      ]
    },
    "off-calendar": {
      "src": "./assets/71fa93e9e4d3e6a1.webp",
      "alts": [
        "Three garment bags from different independent labels lean together at the table.",
        "Designer looks across a small empty rented room, checking the ceiling.",
        "Rain collects in a bucket near an empty clothes rail; not comic exaggeration.",
        "Overhead joint venue sketch, sample garments and laptop, no final booking yet."
      ]
    },
    "outside-deal": {
      "src": "./assets/5233a22bd47228c5.webp",
      "alts": [
        "Phone displays a tiny generic luxury fashion campaign photo without readable text.",
        "Designer puts phone face down, resigned half-smile.",
        "Three sample hangers beside a folder of freelance design briefs.",
        "Designer reopens his own sketchbook under a warm task lamp."
      ],
      "panels": {
        "0": {
          "src": "./assets/dcbd98aee36bdfd4.webp",
          "alt": "An announcement on the phone shows two people presenting a new jacket together."
        }
      }
    },
    "crew-credit": {
      "src": "./assets/84d10ca885c3967d.webp",
      "alts": [
        "Maya places a magazine portrait of the designer on the table, hurt but composed.",
        "Designer looks from the portrait to Maya, defensive discomfort.",
        "Maya rests a hand on her own garment sketches, steady eye contact.",
        "Wide two collaborators at opposite ends of their shared cutting table, space between them, unsigned papers."
      ]
    },
    "funding-crisis": {
      "src": "./assets/17183e2f83065c1b.webp",
      "alts": [
        "Accountant places a stack of wage envelopes beside a desk calendar without writing.",
        "Designer points at a distant date on the calendar, worried.",
        "Close unpaid invoice folder, pencil and almost-empty cash tin; no numbers.",
        "Designer and accountant lean over the ledger, solutions still undecided."
      ],
      "panels": {
        "0": {
          "src": "./assets/15a299ddf62f5977.webp",
          "alt": "The accountant sets down pay envelopes beside a calendar with two dates marked far apart."
        },
        "1": {
          "src": "./assets/76418c24f88cffca.webp",
          "alt": "The designer points toward the later mark, weeks after the red payroll date."
        }
      }
    },
    "no-offer": {
      "src": "./assets/1783403f234247ba.webp",
      "alts": [
        "Buyer turns toward designer across a mostly empty clothes rail.",
        "Designer puts his sample bag beside the chair and listens.",
        "Buyer spreads freelance briefs and shop cards on the table, no legible text.",
        "Designer studies the options, with glass exit beyond; no new collection already produced."
      ]
    },
    "reverse-rope": {
      "src": "./assets/f8bafb078ad1a192.webp",
      "alts": [
        "Assistant lays two remarkably similar portrait graphics side by side.",
        "Designer lifts both sheets for a closer look, startled recognition.",
        "Assistant indicates a launch folder and a message on a screen, unreadable.",
        "Designer lowers the sheets with a serious expression; no settlement or launch chosen."
      ],
      "panels": {
        "0": {
          "src": "./assets/57c341a3ad08e498.webp",
          "alt": "The assistant sets a closed portfolio on the desk between them."
        },
        "1": {
          "src": "./assets/d2637a116a573ffd.webp",
          "alt": "The designer compares a pencil drawing and a strikingly similar ink print of a woman in an apron."
        }
      }
    },
    "access-rope": {
      "src": "./assets/c069fb447119e0f8.webp",
      "alts": [
        "Young designer holds an unanswered sample envelope and sketchbook.",
        "Designer listens at the threshold of a workroom, sympathetic but without assuming status.",
        "Young designer opens sketchbook to experimental garments.",
        "The young designer checks a phone beside the worktable while the established designer listens."
      ]
    },
    "quiet-season": {
      "src": "./assets/b5c3244a9cb1571e.webp",
      "alts": [
        "Two small orders beside a largely empty garment rail.",
        "Designer holds a folded tee and gives a rueful half-smile.",
        "A folder and garment sketches sit side by side on the workbench.",
        "Designer sits at the worktable with pencil poised; warm light and dignity, no defeat caricature."
      ],
      "order": [
        0,
        2,
        1,
        3
      ]
    },
    "partner-terms": {
      "src": "./assets/7d3a0aa92409f47b.webp",
      "alts": [
        "Designer faces counsel across several separate portfolios of garment designs.",
        "Counsel separates a jointly held portfolio from a single-author folder.",
        "Designer studies the space between the two folders, realizing the limit.",
        "Counsel leaves an unsigned document between them; no agreement chosen."
      ]
    },
    "showroom-selection": {
      "src": "./assets/299a120e9baa3f31.webp",
      "alts": [
        "Young designer counts limited garment rails, many applicant portfolios on table.",
        "Buyer points toward an entrance-facing rail.",
        "Designer looks toward the waiting independent labels through the window.",
        "Application folders and an empty rail plan await a decision about limited space."
      ],
      "panels": {
        "3": {
          "src": "./assets/d76ab8a63106024f.webp",
          "alt": "A showroom plan shows three rows of four rails. Folders of applications spill over the edges."
        }
      }
    },
    "partner-counter": {
      "src": "./assets/c9f90d4758d5573e.webp",
      "alts": [
        "Returned unsigned cheque and untouched contract beside shared-design portfolio, no readable text.",
        "Designer listens intently to unseen partner across table, no resentment.",
        "Close his hands separating a personal sketchbook from the shared portfolio.",
        "Designer closes his own pen; both folders stay on table, no signed deal yet."
      ],
      "panels": {
        "1": {
          "src": "./assets/7c9939492dd61d1f.webp",
          "alt": "A partner pushes the cheque back across the table. The designer looks down at it."
        },
        "2": {
          "src": "./assets/6fb711579988b7fb.webp",
          "alt": "A partner grips the shared portfolio as the designer moves a personal sketchbook aside."
        }
      }
    },
    "night": {
      "src": "./assets/7bacfa6f8fcfa561.webp",
      "alts": [
        "The label's shirts appear among a packed club crowd.",
        "The close-cropped-haired DJ suggests three collaborations.",
        "The designer looks across the crowd, weighing his limited time.",
        "The DJ waits for his answer beside the decks."
      ]
    }
  },
  "endings": {
    "You changed the house": {
      "src": "./assets/0d57b84f35b65aca.webp",
      "alt": "In a heritage workshop, the designer in dark tailored overshirt listens while a young apprentice demonstrates a shoulder drape; the grey-haired workshop director in cream coat watches with interest. Work still unfinished."
    },
    "Inside the house": {
      "src": "./assets/18ae2c547c89f159.webp",
      "alt": "Designer in dark tailored overshirt at an workshop fitting table, three sketches laid before him; two pushed aside and his hand on the remaining sketch. A structured archive jacket looms on dress form."
    },
    "Cashed out": {
      "src": "./assets/c1854e52063dd1db.webp",
      "alt": "Designer in his teal overshirt looks through glass at a board meeting discussing his label; garment racks and a shop key in foreground. He has no crown or celebratory cash; ownership is visibly separate from making."
    },
    "A different kind of career": {
      "src": "./assets/7ebcd80cf1af6b56.webp",
      "alt": "Carrying a portfolio of client sketches, the designer pauses outside a shop displaying a familiar colour-block jacket."
    },
    "A house of your own": {
      "src": "./assets/01fb8e7747ad11fc.webp",
      "alt": "The designer pins cloth to a dress form inside the studio. Beyond the closed glass door, a young designer waits with a green sketchbook."
    },
    "Luxury streetwear, on your terms": {
      "src": "./assets/0b13cf4ecd365621.webp",
      "alt": "At street level outside a modest independent shop, designer in teal overshirt holds a fashion magazine with no readable text while a passerby wears the same portrait tee pictured in it; relaxed ordinary scene."
    },
    "Still streetwear": {
      "src": "./assets/79d6af856cdb9a3c.webp",
      "alt": "Designer in teal overshirt hands a folded portrait tee over a small shop counter to a returning customer; familiar faces browse nearby, warm practical workshop, no luxury status symbols."
    },
    "Fashion without a home": {
      "src": "./assets/fa72e6841b631e9d.webp",
      "alt": "A hand slides a glossy fashion magazine beside several open cartons of unsold printed shirts."
    },
    "Lost in between": {
      "src": "./assets/b6fd56b7f4e73154.webp",
      "alt": "Designer in teal overshirt sits before a blank sketchbook in a quiet modest workroom, phone face down, an unfinished garment on chair. Warm pool of task light, dignity and possibility, not misery."
    }
  }
};
export const HOUSE_ART = {
  "h-generation-gap": {
    "src": "./assets/e71f9c6488775e8e.webp",
    "alts": [
      "The dark-haired marketing director presents a demographic report to the chair.",
      "The silver-blonde chair considers the report in a close-up.",
      "Marketing presents two campaign mood boards: a hand-finished garment and a musician.",
      "Campaign mockups, leather handbag, fabric swatches and a closed portfolio on the meeting table."
    ]
  },
  "h-archive": {
    "src": "./assets/f12f76623cb25f49.webp",
    "alts": [
      "An archivist opens a cabinet containing decorated skateboard decks.",
      "Legal counsel shows the chair an ownership file.",
      "The chair examines a decorated deck.",
      "An empty plinth beside the archive cabinet and gloves."
    ],
    "ratio": 1.5
  },
  "h-paris": {
    "src": "./assets/bd1e34bd44ced826.webp",
    "alts": [
      "Delegates gather in a formal meeting room.",
      "The chair and colleagues compare schedules.",
      "The chair listens to the delegates.",
      "A closed programme beside an unofficial event photograph."
    ],
    "ratio": 1.5
  },
  "h-sweatshirt": {
    "src": "./assets/39be6e0bb81f1b12.webp",
    "alts": [
      "A director holds a sweatshirt sample at a meeting.",
      "The chair studies fabric and construction details.",
      "The workshop director gestures towards workers and equipment.",
      "A sweatshirt and handbag sample beside a sewing machine."
    ],
    "ratio": 1.5
  },
  "h-committee": {
    "src": "./assets/95fbb855be3f205b.webp",
    "alts": [
      "A committee gathers around a table.",
      "A woman looks into the meeting room from the corridor.",
      "The chair compares reports and campaign imagery.",
      "An empty chair beside a folded schedule."
    ],
    "ratio": 1.5
  },
  "h-official": {
    "src": "./assets/6ba492855d385684.webp",
    "alts": [
      "The team examines market reports and fashion images.",
      "The chair examines a garment sample.",
      "A merchandiser studies a schedule beside garment racks.",
      "A showroom display with swatches and mannequins."
    ],
    "ratio": 1.5
  },
  "h-coalition": {
    "src": "./assets/5a921533321f6d0a.webp",
    "alts": [
      "Marketing presents audience research.",
      "Finance studies a ledger.",
      "The workshop director shows a production plan.",
      "The chair listens to the three directors."
    ],
    "ratio": 1.5
  },
  "h-collab": {
    "src": "./assets/9cbd1793342de1a6.webp",
    "alts": [
      "Participants gather around a negotiating table.",
      "Material samples pass between participants.",
      "Participants consider an open terms folder.",
      "Two blank garment labels on fabric swatches."
    ],
    "ratio": 1.5
  },
  "h-bomber": {
    "src": "./assets/c7d79ce3706f6c32.webp",
    "alts": [
      "An adviser presents two bomber jackets.",
      "The adviser compares their materials and designs.",
      "The chair considers both jackets.",
      "Close-up of two different collars and textiles."
    ],
    "ratio": 1.5
  },
  "h-board-review": {
    "src": "./assets/a272e5aaac0cf848.webp",
    "alts": [
      "The chair and finance director review an appointment dossier.",
      "A director studies garment drawings.",
      "The chair and colleagues discuss the appointment.",
      "A closed folder beside a financial chart."
    ],
    "ratio": 1.5
  },
  "h-hire": {
    "src": "./assets/4db046d2147c94aa.webp",
    "alts": [
      "Three fashion portfolios lie open on a table.",
      "The chair compares candidate work samples.",
      "Finance and the workshop director discuss the portfolios.",
      "Three closed candidate folders."
    ],
    "ratio": 1.5
  },
  "h-codes": {
    "src": "./assets/e4df234aa020416d.webp",
    "alts": [
      "A designer sketches the sharp shoulder of a new jacket.",
      "The workshop director points to the shoulder of a fitted teal jacket.",
      "Two drawings contrast a narrow shoulder with a broad angular cut.",
      "The chair considers the sketches beside a dress form."
    ],
    "ratio": 1.5
  },
  "h-workshop": {
    "src": "./assets/d3ce78b81371eb36.webp",
    "alts": [
      "A designer watches a fitting of a sculptural rust and navy jacket.",
      "The workshop director and a tailor pin the sleeve together.",
      "The chair watches rows of atelier staff working under lamps at night.",
      "A leather portfolio and a pinned sleeve pattern sit under a task lamp."
    ],
    "ratio": 1.5
  },
  "h-story": {
    "src": "./assets/c243a670f39a6275.webp",
    "alts": [
      "The press officer presents portraits of the new director.",
      "An open portfolio shows the designer’s earlier work on the runway and in the studio.",
      "The chair and a colleague talk beside a row of applicants holding portfolios.",
      "A closed portfolio rests on a chair outside the workroom."
    ],
    "ratio": 1.5
  },
  "h-stake": {
    "src": "./assets/a3fc1d602b77b610.webp",
    "alts": [
      "The chair and a director study a dossier among racks of clothing.",
      "Two founders explain their position in a studio filled with orders.",
      "A director points to two charts with different ownership shares.",
      "A closed leather folder sits beside the label’s rust jacket."
    ],
    "ratio": 1.5
  },
  "h-drops": {
    "src": "./assets/a758eaa337f9f249.webp",
    "alts": [
      "A merchandiser pulls an embroidered coat from a crowded rack.",
      "The chair considers a release calendar.",
      "The workshop director shows the fine gold embroidery on the coat.",
      "Two production calendars lie beside embroidered wool and thread."
    ],
    "ratio": 1.5
  },
  "h-final-rope": {
    "src": "./assets/dfddba077d16b7bc.webp",
    "alts": [
      "An original poppy drawing and a sweatshirt bearing the same flower are held up side by side.",
      "The marketing director examines the poppy campaign portrait.",
      "The chair scrutinizes the two prints.",
      "A printer feeds out the red poppy beside a sealed envelope."
    ],
    "ratio": 1.5
  }
};
export const HOUSE_END_ART = {
  "A beautiful museum": {
    "src": "./assets/35c0722e9e589eca.webp",
    "alt": "Visitors study an elaborately embroidered coat in a museum retrospective."
  },
  "Transformed from within": {
    "src": "./assets/5b7c030e2af61323.webp",
    "alt": "A young designer proposes a change to a pattern as the chair and atelier staff lean in."
  },
  "Lost luster": {
    "src": "./assets/a2347e2b74eadc7c.webp",
    "alt": "Friends show off matching jackets outside the crowded flagship while a longtime customer looks back."
  },
  "Faded house": {
    "src": "./assets/59c8499d68422aba.webp",
    "alt": "People walk past a solitary mannequin in a dim boutique window on a rainy evening."
  },
  "Subsumed, and stronger": {
    "src": "./assets/fef08e6b1c00c7e5.webp",
    "alt": "At the head of the table, the chair holds the pen while a young designer looks on."
  },
  "Renewed": {
    "src": "./assets/d3eff0a6476d27e9.webp",
    "alt": "Two generations admire the matching gold embroidery on a coat and a cropped jacket in a glowing shop window."
  }
};
