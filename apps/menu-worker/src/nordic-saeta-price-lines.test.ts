import {describe,it,expect} from "vitest";
import {saetaPriceLines} from "./nordic-saeta-price-lines.js";
describe("Saeta flattened menu price lines",()=>{
 it("preserves distinct prices, adjacent titles and trailing text",()=>{
  for(const [input,expected] of [
   [["bread basket","1.490 kr.","caramel popcorn","1.890 kr."],["bread basket","1.490 kr.","caramel popcorn","1.890 kr."]],
   [["bread basket 1.490 kr.caramel popcorn 1.890 kr."],["bread basket 1.490 kr.","caramel popcorn 1.890 kr."]],
   [["1.490 kr. caramel popcorn"],["1.490 kr.","caramel popcorn"]],
   [["790 kr.oyster mushrooms 690 kr.foie gras 1.990 kr."],["790 kr.","oyster mushrooms 690 kr.","foie gras 1.990 kr."]],
   [["description 200 g"],["description 200 g"]],
   [["1.490 kr"],["1.490 kr"]],
   [["1.49 kr."],["1.49 kr."]],
   [["1490 kr."],["1490 kr."]],
   [["1.490 kr.5"],["1.490 kr.5"]],
   [["2.990 kr. unexpected trailing text"],["2.990 kr.","unexpected trailing text"]]
  ])expect(saetaPriceLines(input!)).toEqual(expected);
 });
});

describe("Sæta archived seafood soup and following Arctic char price boundary",()=>{
 it("preserves exact amounts and refuses partial numeric fragments",()=>{
  for(const [input,expected] of [
  [
    [
      "captain gummi's seafood soupicelandic blue mussels, scallops, lobster, market fresh fish, lobster oil. served with freshly baked bread.4.490 kr.",
      "lighly cured arctic charflatbread flatkaka with cream cheese, dill and lemon oil4.490 kr."
    ],
    [
      "captain gummi's seafood soupicelandic blue mussels, scallops, lobster, market fresh fish, lobster oil. served with freshly baked bread. 4.490 kr.",
      "lighly cured arctic charflatbread flatkaka with cream cheese, dill and lemon oil4.490 kr."
    ]
  ],
  [
    [
      "captain gummi's seafood soupicelandic blue mussels, scallops, lobster, market fresh fish, lobster oil. served with freshly baked bread.4.490 kr.lighly cured arctic charflatbread flatkaka with cream cheese, dill and lemon oil4.490 kr."
    ],
    [
      "captain gummi's seafood soupicelandic blue mussels, scallops, lobster, market fresh fish, lobster oil. served with freshly baked bread. 4.490 kr.",
      "lighly cured arctic charflatbread flatkaka with cream cheese, dill and lemon oil4.490 kr."
    ]
  ],
  [
    [
      "bread.14.490 kr."
    ],
    [
      "bread. 14.490 kr."
    ]
  ],
  [
    [
      "bread 14.49 kr."
    ],
    [
      "bread 14.49 kr."
    ]
  ],
  [
    [
      "bread 14.490.4900 kr."
    ],
    [
      "bread 14.490.4900 kr."
    ]
  ],
  [
    [
      "bread.4.490 kr.5"
    ],
    [
      "bread.4.490 kr.5"
    ]
  ]
])expect(saetaPriceLines(input!)).toEqual(expected);
 });
});
