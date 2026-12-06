window.LOWER = [
  {
    "id": "f1-2025-7",
    "floor": 1,
    "year": 2025,
    "page": 3,
    "no": "7",
    "points": 3,
    "topic": "函数极限",
    "stem": "求 x → −∞ 时 eˣ arctan x 的极限。",
    "type": "fill",
    "steps": [
      {
        "label": "极限等于",
        "answer": "0",
        "accept": []
      }
    ],
    "solution": "当 x → −∞，eˣ → 0，arctan x → −π/2。两个有限极限相乘，结果为 0。",
    "pitfall": "先看清趋向是负无穷。",
    "hint": "先判断两个因子各自的极限。",
    "formula": "当 |g(x)| ≤ M 且 f(x) → 0 时，f(x)g(x) → 0。",
    "image": "originals/f1-2025-7.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f1-2022-1",
    "floor": 1,
    "year": 2022,
    "page": 12,
    "no": "1",
    "points": 3,
    "topic": "等价无穷小",
    "stem": "设 f(x) = eˣ − cos x。当 x → 0 时，有（　）。",
    "type": "choice",
    "steps": [
      {
        "label": "选择正确关系",
        "options": [
          "f(x) 与 x 是等价无穷小",
          "f(x) 与 x 是同阶但非等价无穷小",
          "f(x) 是比 x 高阶的无穷小",
          "f(x) 是比 x 低阶的无穷小"
        ],
        "answer": "f(x) 与 x 是等价无穷小"
      }
    ],
    "solution": "将 f(x)/x 写成 (eˣ−1)/x + (1−cos x)/x。前一项趋于 1，后一项趋于 0，所以比值趋于 1。",
    "pitfall": "eˣ 和 cos x 的常数项抵消后，还需比较一次项。",
    "hint": "把减法拆成两个标准极限。",
    "formula": "f ∼ g ⇔ lim f/g = 1。",
    "image": "originals/f1-2022-1.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f1-2024-3",
    "floor": 1,
    "year": 2024,
    "page": 6,
    "no": "3",
    "points": 3,
    "topic": "泰勒展开",
    "stem": "求 x → 0 时 (x − sin x) / [arctan(x²)(eˣ − 1)] 的极限。",
    "type": "choice",
    "steps": [
      {
        "label": "选择极限值",
        "options": [
          "−1/2",
          "−1/3",
          "3",
          "1/6"
        ],
        "answer": "1/6"
      }
    ],
    "solution": "由 sin x = x − x³/6 + O(x⁵)，分子为 x³/6 + O(x⁵)。分母中 arctan(x²) ∼ x²，eˣ − 1 ∼ x，两者乘积与 x³ 等价。相除得 1/6。",
    "pitfall": "在差式中把 sin x 直接换成 x 会丢掉三次项。",
    "hint": "分子的一次项会相消。",
    "formula": "sin x = x − x³/6 + O(x⁵)。",
    "image": "originals/f1-2024-3.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f1-2023-1",
    "floor": 1,
    "year": 2023,
    "page": 9,
    "no": "1",
    "points": 3,
    "topic": "数列敛散性",
    "stem": "设数列 {aₙ}、{bₙ} 对任意正整数 n 满足 aₙ ≤ bₙ ≤ aₙ₊₁，则（　）。",
    "type": "choice",
    "steps": [
      {
        "label": "选择必然成立的结论",
        "options": [
          "两数列均收敛且极限相等",
          "两数列均发散且都趋于 +∞",
          "两数列具有相同的敛散性",
          "两数列具有不同的敛散性"
        ],
        "answer": "两数列具有相同的敛散性"
      }
    ],
    "solution": "aₙ ≤ aₙ₊₁，故 {aₙ} 单调不减。有上界时，{aₙ} 收敛，由夹逼定理 {bₙ} 收敛到同一极限。无上界时 aₙ → +∞，又 bₙ ≥ aₙ，故 bₙ → +∞。",
    "pitfall": "单调数列若没有上界，并不能据此断言收敛。",
    "hint": "按 {aₙ} 是否有上界分类。",
    "formula": "单调有界数列必收敛。",
    "image": "originals/f1-2023-1.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f1-2024-7",
    "floor": 1,
    "year": 2024,
    "page": 6,
    "no": "7",
    "points": 3,
    "topic": "黎曼和",
    "stem": "求 n → ∞ 时，1/(n+1) + 1/(n+2) + ⋯ + 1/(n+n) 的极限。",
    "type": "fill",
    "steps": [
      {
        "label": "极限等于",
        "answer": "ln2",
        "accept": [
          "ln(2)",
          "log(2)"
        ]
      }
    ],
    "solution": "第 k 项写为 (1/n)·1/(1+k/n)。和式是 f(t)=1/(1+t) 在 [0,1] 的右端点黎曼和，极限为 ∫₀¹ dt/(1+t) = ln 2。",
    "pitfall": "取出 1/n 后，分母是 1+k/n。",
    "hint": "把 k/n 看作区间 [0,1] 的等分点。",
    "formula": "若 f 连续，(1/n)Σf(k/n) → ∫₀¹ f(t)dt。",
    "image": "originals/f1-2024-7.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f1-2024-11",
    "floor": 1,
    "year": 2024,
    "page": 7,
    "no": "11",
    "points": 3,
    "topic": "幂指型极限",
    "stem": "求 x → 0 时 (1+3x)^(2/sin x) 的极限。",
    "type": "fill",
    "steps": [
      {
        "label": "极限等于",
        "answer": "e^6",
        "accept": [
          "exp(6)",
          "e⁶",
          "e^(6)"
        ]
      }
    ],
    "solution": "在 0 附近底数为正，取自然对数得到 2 ln(1+3x)/sin x。利用 ln(1+3x) ∼ 3x 和 sin x ∼ x，对数趋于 6，原式趋于 e⁶。",
    "pitfall": "取对数后算出的 6 还要取指数。",
    "hint": "先把幂指数移到对数前。",
    "formula": "aᵇ = exp(b ln a)，其中 a > 0。",
    "image": "originals/f1-2024-11.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f1-2022-11",
    "floor": 1,
    "year": 2022,
    "page": 13,
    "no": "11",
    "points": 6,
    "topic": "根式极限",
    "stem": "求 x → +∞ 时 √(x²+x) − x + (sin x)/x 的极限。",
    "type": "calc",
    "steps": [
      {
        "label": "处理根式差的方法",
        "options": [
          "分子分母同乘共轭式",
          "把根号拆成两项相加",
          "分别代入无穷大"
        ],
        "answer": "分子分母同乘共轭式"
      },
      {
        "label": "写出极限",
        "answer": "1/2",
        "accept": [
          "0.5",
          "½"
        ]
      }
    ],
    "solution": "因为 |sin x/x| ≤ 1/x，最后一项趋于 0。根式差有理化后为 x/[√(x²+x)+x]，再约去 x 得 1/[√(1+1/x)+1] → 1/2。",
    "pitfall": "√(a+b) 通常不等于 √a+√b。",
    "hint": "先分离有界振荡项，再处理两个大量的差。",
    "formula": "(√u−√v)(√u+√v) = u−v。",
    "image": "originals/f1-2022-11.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f1-2023-13",
    "floor": 1,
    "year": 2023,
    "page": 10,
    "no": "13",
    "points": 6,
    "topic": "差式展开",
    "stem": "求 x → 0 时 [ln(1−x)+sin x] / [x(eˣ−1)] 的极限。",
    "type": "calc",
    "steps": [
      {
        "label": "保留到分子的哪一阶即可确定极限？",
        "options": [
          "常数项",
          "一次项",
          "二次项"
        ],
        "answer": "二次项"
      },
      {
        "label": "极限等于",
        "answer": "-1/2",
        "accept": [
          "−1/2",
          "-0.5"
        ]
      }
    ],
    "solution": "ln(1−x) = −x − x²/2 + o(x²)，sin x = x + o(x²)，分子的首项为 −x²/2。分母 x(eˣ−1) ∼ x²，两者相除得到 −1/2。",
    "pitfall": "ln(1−x) 的二次项为负。",
    "hint": "分母的最低阶提示了分子要展开到哪一阶。",
    "formula": "ln(1+u) = u − u²/2 + o(u²)。",
    "image": "originals/f1-2023-13.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f1-2025-15",
    "floor": 1,
    "year": 2025,
    "page": 4,
    "no": "15",
    "points": 8,
    "topic": "变上限积分与极限",
    "stem": "求 x → 0 时 [1 + ∫₀ˣ sin(t²) dt]^(1/x³) 的极限。",
    "type": "calc",
    "steps": [
      {
        "label": "先对原式作什么变换？",
        "options": [
          "直接对幂求导",
          "取自然对数",
          "把积分替换为 sin(x²)"
        ],
        "answer": "取自然对数"
      },
      {
        "label": "对数的极限",
        "answer": "1/3",
        "accept": [
          "⅓"
        ]
      },
      {
        "label": "原式的极限",
        "answer": "e^(1/3)",
        "accept": [
          "exp(1/3)",
          "∛e",
          "e^(⅓)"
        ]
      }
    ],
    "solution": "记 I(x)=∫₀ˣ sin(t²) dt。I(x) → 0，故 ln(1+I(x)) ∼ I(x)。由洛必达法则，lim I(x)/x³ = lim sin(x²)/(3x²) = 1/3，取指数得 e^(1/3)。",
    "pitfall": "sin(t²) 的等价量是 t²；积分之后主项为 x³/3。",
    "hint": "先记积分为 I(x)，分别处理对数和积分。",
    "formula": "若 u → 0，有 ln(1+u) ∼ u。",
    "image": "originals/f1-2025-15.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f1-2020-20",
    "floor": 1,
    "year": 2020,
    "page": 22,
    "no": "20",
    "points": null,
    "topic": "单调有界数列",
    "stem": "设 0 < x₁ < 3，且 xₙ₊₁ = √[xₙ(3−xₙ)]（n = 1,2,…）。求证数列 {xₙ} 收敛，并求其极限。",
    "type": "proof",
    "steps": [
      {
        "label": "从第二项起，可以证明哪个界？",
        "options": [
          "0 < xₙ ≤ 3/2",
          "xₙ ≥ 2",
          "xₙ ≤ 0"
        ],
        "answer": "0 < xₙ ≤ 3/2"
      },
      {
        "label": "在该区间上，下一项与本项的关系是",
        "options": [
          "下一项 ≥ 本项",
          "下一项 < 本项",
          "无法比较"
        ],
        "answer": "下一项 ≥ 本项"
      },
      {
        "label": "最终极限",
        "answer": "3/2",
        "accept": [
          "1.5"
        ]
      }
    ],
    "solution": "由 0 < x₁ < 3，得 0 < x₂ ≤ 3/2，因为 x(3−x) = 9/4−(x−3/2)²。归纳得 n≥2 时 0<xₙ≤3/2。又 xₙ₊₁²−xₙ²=xₙ(3−2xₙ)≥0，尾数列单调有界，故收敛。令极限为 L，有 L²=L(3−L)。因 L≥x₂>0，排除 0，得 L=3/2。",
    "pitfall": "首项可能大于 3/2，单调性从第二项起证明即可。",
    "hint": "先求二次函数 x(3−x) 的最大值。",
    "formula": "单调有界收敛定理；平方根在非负实数上连续。",
    "image": "originals/f1-2020-20.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f2-2025-2",
    "floor": 2,
    "year": 2025,
    "page": 3,
    "no": "2",
    "points": 3,
    "topic": "连续与可导",
    "stem": "当 x ≠ 1 时，f(x) = (x²−1)²/|x−1|；f(1) = 0。则在 x = 1 处，f(x)（　）。",
    "type": "choice",
    "steps": [
      {
        "label": "选择正确的描述",
        "options": [
          "不连续",
          "连续但不可导",
          "可导但导数不连续",
          "可导且导数连续"
        ],
        "answer": "连续但不可导"
      }
    ],
    "solution": "x≠1 时原式化为 |x−1|(x+1)²，故极限为 0，与 f(1) 相等。差商为 [|x−1|/(x−1)](x+1)²，左、右极限为 −4、4，两者不同。",
    "pitfall": "约去绝对值时应区分符号。",
    "hint": "将 x²−1 分解，再比较两个单侧差商。",
    "formula": "f′(a) 存在 ⇔ 左右导数均存在且相等。",
    "image": "originals/f2-2025-2.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f2-2023-3",
    "floor": 2,
    "year": 2023,
    "page": 9,
    "no": "3",
    "points": 3,
    "topic": "跳跃间断点",
    "stem": "函数 f(x) = x ln|x| / |x−1| 的跳跃间断点的个数为（　）。",
    "type": "choice",
    "steps": [
      {
        "label": "选择个数",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "answer": "1"
      }
    ],
    "solution": "定义域排除 0 和 1。在 0 处 x ln|x| → 0，分母趋于 1，所以是可去间断点。在 1 附近 ln x ∼ x−1，左右极限分别为 −1 和 1，故只有 1 个跳跃间断点。",
    "pitfall": "定义域缺失的点未必都是跳跃间断点。",
    "hint": "列出使对数或分母无意义的点。",
    "formula": "跳跃间断点的两个单侧极限均有限且不相等。",
    "image": "originals/f2-2023-3.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f2-2021-4",
    "floor": 2,
    "year": 2021,
    "page": 15,
    "no": "4",
    "points": null,
    "topic": "可去间断点",
    "stem": "设 f(x) ∈ C[−1,1]。则 x = 0 是 g(x) = (∫₀ˣ f(t)dt)/x 的（　）。",
    "type": "choice",
    "steps": [
      {
        "label": "选择间断类型",
        "options": [
          "第一类跳跃间断点",
          "第一类可去间断点",
          "第二类无穷间断点",
          "连续点"
        ],
        "answer": "第一类可去间断点"
      }
    ],
    "solution": "令 F(x)=∫₀ˣ f(t)dt。由连续性，F′(0)=f(0)。原函数 g(x) 在 0 处无定义，而 g(x) 的极限等于 [F(x)−F(0)]/x 的极限，即 f(0)。补充定义 g(0)=f(0) 即可使之连续。",
    "pitfall": "极限存在还需函数值存在并与该极限相等，才能称为连续。",
    "hint": "把分子写成一个原函数的增量。",
    "formula": "当 f 连续时，(∫₀ˣ f(t)dt)′ = f(x)。",
    "image": "originals/f2-2021-4.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f2-2023-5",
    "floor": 2,
    "year": 2023,
    "page": 9,
    "no": "5",
    "points": 3,
    "topic": "连续与局部符号",
    "stem": "已知 f(x) 在 x=0 处连续，且 lim(x→0) f(x)/x²=2。则 f(x) 在 x=0 处（　）。",
    "type": "choice",
    "steps": [
      {
        "label": "选择正确结论",
        "options": [
          "不可导",
          "可导且 f′(0) ≠ 0",
          "取得极大值",
          "取得极小值"
        ],
        "answer": "取得极小值"
      }
    ],
    "solution": "连续性给出 f(0)=0。在充分小的去心邻域，f(x)/x²>0，因此 f(x)>f(0)，原点为严格极小值点。差商 f(x)/x = x·f(x)/x² → 0。",
    "pitfall": "极限 2 描述的是二次项系数，与一阶导数不同。",
    "hint": "把 f(x) 写成 x² 与一个趋于 2 的因子的乘积。",
    "formula": "若商趋于正数，则其在充分小的去心邻域内恒正。",
    "image": "originals/f2-2023-5.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f2-2023-4",
    "floor": 2,
    "year": 2023,
    "page": 9,
    "no": "4",
    "points": 3,
    "topic": "导数定义",
    "stem": "设函数 f(x) 在 x=0 处可导，且 f(0)=0。求 x→0 时 [xf(x)−2f(x²)]/x² 的极限。",
    "type": "choice",
    "steps": [
      {
        "label": "选择极限值",
        "options": [
          "0",
          "f′(0)",
          "−f′(0)",
          "−2f′(0)"
        ],
        "answer": "−f′(0)"
      }
    ],
    "solution": "分式拆成 f(x)/x − 2f(x²)/x²。第一项趋于 f′(0)，第二个商是变量 h=x² 从右侧趋于 0 的差商，同样趋于 f′(0)。结果为 −f′(0)。",
    "pitfall": "f(x²) 表示复合函数，与 [f(x)]² 不同。",
    "hint": "将两个分子项分别除以 x²。",
    "formula": "当 f(0)=0 且可导，lim(h→0) f(h)/h = f′(0)。",
    "image": "originals/f2-2023-4.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f2-2020-1",
    "floor": 2,
    "year": 2020,
    "page": 19,
    "no": "1",
    "points": null,
    "topic": "补定义后的可导性",
    "stem": "设 x≠0 时 f(x)=(eˣ−1)/(2x)，f(0)=1/2。该函数在 x=0 处（　）。",
    "type": "choice",
    "steps": [
      {
        "label": "选择正确结论",
        "options": [
          "连续且取极大值",
          "不可导",
          "可导且导数不为 0",
          "可导且导数为 0"
        ],
        "answer": "可导且导数不为 0"
      }
    ],
    "solution": "由 eˣ=1+x+x²/2+o(x²)，得 f(x)=1/2+x/4+o(x)。故 f 连续，且 [f(x)−1/2]/x → 1/4，从而 f′(0)=1/4。",
    "pitfall": "可导性要用 0 处补充的函数值计算差商。",
    "hint": "把指数函数展开到二阶。",
    "formula": "f(a+h)=f(a)+f′(a)h+o(h)。",
    "image": "originals/f2-2020-1.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f2-2016-4",
    "floor": 2,
    "year": 2016,
    "page": 32,
    "no": "4",
    "points": null,
    "topic": "补值连续",
    "stem": "当 x ≠ 0 时，f(x)=(∫₀ˣ sin(t³)dt)/x³；f(0)=a。若 f 在 0 处连续，求 a。",
    "type": "fill",
    "steps": [
      {
        "label": "a 等于",
        "answer": "0",
        "accept": []
      }
    ],
    "solution": "求 x→0 时该函数的极限。分子和分母都趋于 0，用洛必达法则得 lim sin(x³)/(3x²)。由于 sin(x³) ∼ x³，极限为 0。连续性要求 a=0。",
    "pitfall": "sin(t³) 的积分在 0 附近是四阶小量。",
    "hint": "连续时补上的函数值等于原函数的极限。",
    "formula": "lim(u→0) sin u/u = 1。",
    "image": "originals/f2-2016-4.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f2-2022-15",
    "floor": 2,
    "year": 2022,
    "page": 13,
    "no": "15",
    "points": 7,
    "topic": "分段函数连续",
    "stem": "x > 0 时 f(x) = (sin x / x)^(1/x²)，x ≤ 0 时 f(x)=eᵃ。问 a 取何值时，f 在 x=0 处连续？",
    "type": "calc",
    "steps": [
      {
        "label": "求右侧幂指极限的首选变换",
        "options": [
          "直接将底数代成 1",
          "取自然对数",
          "分子分母同时平方"
        ],
        "answer": "取自然对数"
      },
      {
        "label": "a 等于",
        "answer": "-1/6",
        "accept": [
          "−1/6"
        ]
      }
    ],
    "solution": "在 0 的右侧，sin x / x = 1−x²/6+o(x²)。取对数后除以 x²，极限为 −1/6。于是右极限为 e^(−1/6)，左极限和函数值均为 eᵃ，所以 a=−1/6。",
    "pitfall": "不能直接把 1 的无穷次幂当作 1。",
    "hint": "把连续条件写成右极限等于 eᵃ。",
    "formula": "ln(1+u) ∼ u；sin x = x−x³/6+o(x³)。",
    "image": "originals/f2-2022-15.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f2-2021-12",
    "floor": 2,
    "year": 2021,
    "page": 16,
    "no": "12",
    "points": null,
    "topic": "分段函数可导",
    "stem": "x<0 时 f(x)=sin x+2aeˣ，x≥0 时 f(x)=9arctan x+2b(x−1)³。确定 a,b，使 f 在其定义域上可导。",
    "type": "calc",
    "steps": [
      {
        "label": "在分界点需要同时检查",
        "options": [
          "连续，且两个单侧导数相等",
          "仅检查左导数",
          "仅检查两个极限都存在"
        ],
        "answer": "连续，且两个单侧导数相等"
      },
      {
        "label": "a 等于",
        "answer": "1",
        "accept": []
      },
      {
        "label": "b 等于",
        "answer": "-1",
        "accept": [
          "−1"
        ]
      }
    ],
    "solution": "在各分段内函数均可导。0 处连续要求 2a=−2b。左导数为 1+2a，右导数为 9+6b。联立 1+2a=9+6b 与 a=−b，得 a=1、b=−1。",
    "pitfall": "两侧导函数的极限相等之前，还要验证分段函数在拼接处连续。",
    "hint": "连续条件与导数条件会给出两个独立方程。",
    "formula": "可导必连续。连续拼接后检查左右差商。",
    "image": "originals/f2-2021-12.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f2-2017-2",
    "floor": 2,
    "year": 2017,
    "page": 29,
    "no": "2",
    "points": null,
    "topic": "间断点分类",
    "stem": "设 f(x)=x(x+1)/[|x|(x²−1)]。讨论函数的间断点及其类型。",
    "type": "calc",
    "steps": [
      {
        "label": "x = −1 处",
        "options": [
          "可去间断点",
          "跳跃间断点",
          "无穷间断点"
        ],
        "answer": "可去间断点"
      },
      {
        "label": "x = 0 处",
        "options": [
          "可去间断点",
          "跳跃间断点",
          "无穷间断点"
        ],
        "answer": "跳跃间断点"
      },
      {
        "label": "x = 1 处",
        "options": [
          "可去间断点",
          "跳跃间断点",
          "无穷间断点"
        ],
        "answer": "无穷间断点"
      }
    ],
    "solution": "原式在 −1、0、1 无定义。其余点化为 (x/|x|)/(x−1)。在 −1 附近极限为 1/2，为可去间断点。0 处左右极限为 1 和 −1，为跳跃间断点。1 处左右极限分别为 −∞ 和 +∞，为无穷间断点。",
    "pitfall": "约去 x+1 后，原函数在 −1 仍然无定义。",
    "hint": "先保留原定义域，再化简。",
    "formula": "在 x ≠ 0 时，x/|x| 取决于 x 的符号。",
    "image": "originals/f2-2017-2.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f3-2025-1",
    "floor": 3,
    "year": 2025,
    "page": 3,
    "no": "1",
    "points": 3,
    "topic": "复合函数微分",
    "stem": "设 y=f(t)，t=g(x) 都可微，则 dy 等于（　）。",
    "type": "choice",
    "steps": [
      {
        "label": "选择表达式",
        "options": [
          "f′(g(x)) dx",
          "f(g(x))g′(x) dx",
          "f′(t)g′(x) dt",
          "f′(g(x))g′(x) dx"
        ],
        "answer": "f′(g(x))g′(x) dx"
      }
    ],
    "solution": "从 dy=f′(t)dt 出发，代入 t=g(x) 及 dt=g′(x)dx，得 dy=f′(g(x))g′(x)dx。",
    "pitfall": "已经乘了 g′(x) 后，末尾的微分应为 dx。",
    "hint": "先写关于 t 的微分，再代入 dt。",
    "formula": "链式法则给出 (f∘g)′(x)=f′(g(x))g′(x)。",
    "image": "originals/f3-2025-1.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f3-2022-8",
    "floor": 3,
    "year": 2022,
    "page": 12,
    "no": "8",
    "points": 4,
    "topic": "高阶导数与奇偶性",
    "stem": "若 f(x)=ln(1−x²)，求 f⁽³⁾(0)。",
    "type": "fill",
    "steps": [
      {
        "label": "三阶导数在 0 处的值",
        "answer": "0",
        "accept": []
      }
    ],
    "solution": "f 在 (−1,1) 上光滑且是偶函数，一次求导改变一次奇偶性，因此三阶导函数为奇函数，在原点为 0。也可从 ln(1−x²)=−x²−x⁴/2−⋯ 中读取三次项系数。",
    "pitfall": "三阶导数取决于三次项，与二次项系数无关。",
    "hint": "观察将 x 替换成 −x 后函数是否改变。",
    "formula": "光滑偶函数在原点的奇数阶导数均为 0。",
    "image": "originals/f3-2022-8.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f3-2016-5",
    "floor": 3,
    "year": 2016,
    "page": 32,
    "no": "5",
    "points": null,
    "topic": "原函数与二阶求导",
    "stem": "设 f(x) 的一个原函数是 x ln x，则 f′(x) 等于多少？",
    "type": "fill",
    "steps": [
      {
        "label": "写出 f′(x)",
        "answer": "1/x",
        "accept": [
          "x^(-1)",
          "x^-1"
        ]
      }
    ],
    "solution": "令 F(x)=x ln x（x>0）。由原函数定义，f(x)=F′(x)=ln x+1，再求一次导数，f′(x)=1/x。",
    "pitfall": "原题问的是 f′，从给出的原函数开始应求两次导数。",
    "hint": "先分清 F、f 和 f′。",
    "formula": "若 F′=f，则 f′=F″。",
    "image": "originals/f3-2016-5.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f3-2022-6",
    "floor": 3,
    "year": 2022,
    "page": 12,
    "no": "6",
    "points": 4,
    "topic": "隐函数切线",
    "stem": "曲线 ln(x²+y)=x³y+sin x 在点 (0,1) 处的切线方程为多少？",
    "type": "fill",
    "steps": [
      {
        "label": "切线方程",
        "answer": "y=x+1",
        "accept": [
          "y=1+x",
          "y-1=x",
          "x-y+1=0",
          "x+1-y=0",
          "y-x-1=0"
        ]
      }
    ],
    "solution": "两侧对 x 求导得 (2x+y′)/(x²+y)=3x²y+x³y′+cos x。代入 (0,1) 得 y′=1。切线经过 (0,1)，故 y−1=x。",
    "pitfall": "对 y 求导必须带上 y′。",
    "hint": "先用隐式求导求切线斜率，再用点斜式。",
    "formula": "y−y₀=k(x−x₀)。",
    "image": "originals/f3-2022-6.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f3-2025-9",
    "floor": 3,
    "year": 2025,
    "page": 4,
    "no": "9",
    "points": 3,
    "topic": "隐函数求导",
    "stem": "设 y=y(x) 由方程 x sin y+y eˣ=0 确定，求 y′(x)。",
    "type": "fill",
    "steps": [
      {
        "label": "写出导数表达式",
        "answer": "-(sin(y)+y*e^x)/(x*cos(y)+e^x)",
        "accept": [
          "(-sin(y)-y*e^x)/(x*cos(y)+e^x)",
          "-(siny+ye^x)/(xcosy+e^x)",
          "-(sin(y)+y*exp(x))/(x*cos(y)+exp(x))",
          "-(y*e^x+sin(y))/(e^x+x*cos(y))",
          "-(sin(y)+y*e^x)/(e^x+x*cos(y))"
        ]
      }
    ],
    "solution": "两侧对 x 求导，得到 sin y + x cos y·y′ + eˣ y′ + y eˣ = 0。在 x cos y + eˣ ≠ 0 处，合并含 y′ 的项，得 y′=−(sin y+y eˣ)/(x cos y+eˣ)。",
    "pitfall": "乘积 x sin y 的导数包含两项。",
    "hint": "把含有 y′ 的项全部移到同一侧。",
    "formula": "若 F(x,y)=0 且 Fᵧ≠0，则 y′=−Fₓ/Fᵧ。",
    "image": "originals/f3-2025-9.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f3-2023-8",
    "floor": 3,
    "year": 2023,
    "page": 9,
    "no": "8",
    "points": 3,
    "topic": "参数方程二阶导数",
    "stem": "已知 x=ln t，y=1/(1−t)。求 t=2 时的 d²y/dx²。",
    "type": "fill",
    "steps": [
      {
        "label": "二阶导数",
        "answer": "-6",
        "accept": [
          "−6"
        ]
      }
    ],
    "solution": "由 yₜ′=1/(1−t)²，xₜ′=1/t，得 dy/dx=t/(1−t)²。再对 t 求导得 (1+t)/(1−t)³，然后除以 1/t，得 d²y/dx²=t(1+t)/(1−t)³。代 t=2 得 −6。",
    "pitfall": "第二次对 t 求导后仍需除以 dx/dt。",
    "hint": "对 x 的微分算子可以写成 t·d/dt。",
    "formula": "d²y/dx² = [d(dy/dx)/dt]/(dx/dt)。",
    "image": "originals/f3-2023-8.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f3-2024-5",
    "floor": 3,
    "year": 2024,
    "page": 6,
    "no": "5",
    "points": 3,
    "topic": "二阶导数与展开",
    "stem": "设 f(x) 具有连续的二阶导数，且 lim(x→0) f(x)/(1−cos x)=2。则 f″(0) 等于（　）。",
    "type": "choice",
    "steps": [
      {
        "label": "选择数值",
        "options": [
          "−1/2",
          "−1/3",
          "2",
          "3"
        ],
        "answer": "2"
      }
    ],
    "solution": "由 1−cos x∼x²/2 得 f(x)/x²→1。连续性给出 f(0)=0，一阶差商也趋于 0，即 f′(0)=0。泰勒展开得 f(x)/x²→f″(0)/2，所以 f″(0)=2。",
    "pitfall": "二次项系数须再乘 2! 才是二阶导数。",
    "hint": "先把原极限改写为 f(x)/x² 的极限。",
    "formula": "f(x)=f(0)+f′(0)x+f″(0)x²/2+o(x²)。",
    "image": "originals/f3-2024-5.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f3-2024-14",
    "floor": 3,
    "year": 2024,
    "page": 7,
    "no": "14",
    "points": 8,
    "topic": "隐函数二阶导数",
    "stem": "设 y=y(x) 由方程 y−xeʸ=1 确定，求 d²y/dx² 在 x=0 处的值。",
    "type": "calc",
    "steps": [
      {
        "label": "第一次求导得到",
        "options": [
          "y′=eʸ+x eʸ y′",
          "y′=x eʸ",
          "y′=eʸ+x eʸ"
        ],
        "answer": "y′=eʸ+x eʸ y′"
      },
      {
        "label": "y′(0)",
        "answer": "e",
        "accept": [
          "exp(1)"
        ]
      },
      {
        "label": "y″(0)",
        "answer": "2e^2",
        "accept": [
          "2*e^2",
          "2e²",
          "2*exp(2)"
        ]
      }
    ],
    "solution": "代 x=0 得 y=1。隐式求导得 y′=eʸ+x eʸy′，故 y′(0)=e。再求导得到 y″=2eʸy′+x eʸ[(y′)²+y″]。令 x=0 得 y″(0)=2e²。",
    "pitfall": "若先代 x=0 再求导，会丢失含 x 的项对下一阶导数的贡献。",
    "hint": "第一次求导后，保留原导数关系再求一次导数。",
    "formula": "(eʸ)′=eʸy′。",
    "image": "originals/f3-2024-14.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f3-2022-12",
    "floor": 3,
    "year": 2022,
    "page": 13,
    "no": "12",
    "points": 6,
    "topic": "参数曲线求导",
    "stem": "设 x=t+ln(1+t)，y=t²+2t。求 t=0 时的 dy/dx 和 d²y/dx²。",
    "type": "calc",
    "steps": [
      {
        "label": "求出一阶导数时应取哪一个比值？",
        "options": [
          "(dx/dt)/(dy/dt)",
          "(dy/dt)/(dx/dt)",
          "(d²y/dt²)/(d²x/dt²)"
        ],
        "answer": "(dy/dt)/(dx/dt)"
      },
      {
        "label": "dy/dx 在 t=0 的值",
        "answer": "1",
        "accept": []
      },
      {
        "label": "d²y/dx² 在 t=0 的值",
        "answer": "3/4",
        "accept": [
          "0.75"
        ]
      }
    ],
    "solution": "x′=(t+2)/(t+1)，y′=2(t+1)。所以 dy/dx=2(t+1)²/(t+2)，t=0 时为 1。对 t 求导得 2(t+1)(t+3)/(t+2)²，t=0 时为 3/2。再除以 x′(0)=2，得到 3/4。",
    "pitfall": "若过早令 t=0，一阶导数会被当成常数而无法继续求导。",
    "hint": "保留含 t 的一阶导数表达式。",
    "formula": "d/dx = (1/x′(t)) d/dt。",
    "image": "originals/f3-2022-12.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  },
  {
    "id": "f3-2025-13",
    "floor": 3,
    "year": 2025,
    "page": 4,
    "no": "13",
    "points": 8,
    "topic": "参数曲线的高阶导数",
    "stem": "设参数方程 x=2t−t²，y=3t−t³，求 dy/dx 和 d²y/dx²。",
    "type": "calc",
    "steps": [
      {
        "label": "常规参数求导公式的使用条件",
        "options": [
          "dx/dt ≠ 0",
          "dy/dt ≠ 0",
          "t 必须大于 0"
        ],
        "answer": "dx/dt ≠ 0"
      },
      {
        "label": "dy/dx（t ≠ 1）",
        "answer": "3*(1+t)/2",
        "accept": [
          "3*(t+1)/2",
          "3(t+1)/2",
          "3(1+t)/2",
          "1.5*(t+1)",
          "3/2*(1+t)",
          "(3+3*t)/2"
        ]
      },
      {
        "label": "d²y/dx²（t ≠ 1）",
        "answer": "3/(4*(1-t))",
        "accept": [
          "3/(4(1-t))",
          "3/(4-4*t)",
          "-3/(4*(t-1))"
        ]
      }
    ],
    "solution": "在 t≠1 处，dy/dx=(3−3t²)/(2−2t)=3(1+t)/2。此式对 t 的导数为 3/2，再除以 dx/dt=2(1−t)，得 d²y/dx²=3/[4(1−t)]。",
    "pitfall": "二阶导数不能直接用 y″(t)/x″(t) 计算。",
    "hint": "分别求 x、y 对 t 的一阶导数。",
    "formula": "dy/dx=y′(t)/x′(t)；d²y/dx²=(dy/dx)′ₜ/x′(t)。",
    "image": "originals/f3-2025-13.webp",
    "reviewStatus": "已对照原卷，解析独立推导"
  }
];
