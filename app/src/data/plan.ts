import type { WeekPlan } from "@/types/plan";

export const WEEKS_DATA: WeekPlan[] = [
  {
    week: "W1", date: "5.14-5.20", stage: 1,
    days: [
      { math: ["SVD分解原理与计算：矩阵奇异值分解的几何意义", "读《Matrix Computations》第1章实用部分"], challenge: ["挑战1概念了解：多视角一致性问题定义", "为什么不同视角几何纹理会不一致"], graphics: ["MVP变换深度：Model/View/Projection矩阵推导", "齐次坐标的作用"], physics: ["PBD引言：为什么需要基于位置的动力学", "与力-based方法的区别"], ml: ["PyTorch Autograd图：计算图构建原理", "前向传播与反向传播关系"] },
      { math: ["QR分解：Householder反射与Givens旋转原理", "矩阵条件数概念与计算"], challenge: ["现有方法概览：MVS传统方法 vs 神经渲染方法的区别"], graphics: ["齐次裁剪：视锥体裁剪算法", "NDC空间与屏幕空间转换"], physics: ["约束投影原理：距离约束的投影公式推导", "迭代求解器基本概念"], ml: ["内存布局：张量内存排布（contiguous vs non-contiguous）", "stride概念"] },
      { math: ["特征值扰动理论：特征值稳定性分析", "正定矩阵判定条件"], challenge: ["核心难点梳理：复杂遮挡场景、精细结构场景的一致性问题分类"], graphics: ["透视校正插值：透视除法后的属性插值", "为什么需要透视校正"], physics: ["Müller et al. 2007精读：PBD原始论文核心算法流程", "伪代码理解"], ml: ["CUDA编程模型：kernel/grid/block/thread层次结构", "线程索引计算"] },
      { math: ["正定矩阵应用：协方差矩阵正定性在3DGS中的意义", "Cholesky分解概念"], challenge: ["概念总结：多视角一致性的评价指标（PSNR/SSIM跨视角）"], graphics: ["Early-Z技术：深度预测试原理", "Hi-Z与层次Z缓冲"], physics: ["2D布料PBD：搭建简单2D布料模拟环境", "距离约束+弯曲约束实现"], ml: ["自定义CUDA算子：PyTorch C++扩展写法", "ATen库基础"] },
      { math: ["本周数学复习：整理SVD/QR/特征值/正定矩阵笔记", "手推关键公式"], challenge: ["本周挑战复习：整理挑战1概念笔记", "画思维导图"], graphics: ["本周图形学复习：手推透视投影矩阵", "整理光栅化管线流程图"], physics: ["PBD实践：手写2D布料PBD模拟", "调参观察效果"], ml: ["CUDA实践：写简单CUDA矩阵乘法kernel"] },
      { math: ["数学练习：用Python实现SVD和QR分解，与numpy结果对比验证"], challenge: ["延伸阅读：了解NeRF多视角渲染的基本原理（不读论文）"], graphics: ["实践：用Python/numpy实现MVP变换和透视投影"], physics: ["PBD调试：解决约束求解不收敛问题", "理解迭代次数与刚度关系"], ml: ["性能对比：CUDA vs CPU矩阵乘法速度对比", "分析加速比"] },
      { math: ["周日复盘：整理数学笔记", "确定下周学习目标"], challenge: ["周日复盘：整理挑战1调研笔记"], graphics: ["周日复盘：整理图形学笔记"], physics: ["周日复盘：整理PBD学习笔记", "录模拟效果"], ml: ["周日复盘：整理PyTorch/CUDA笔记", "确认环境配置无误"] }
    ]
  },
  {
    week: "W2", date: "5.21-5.27", stage: 1,
    days: [
      { math: ["SO(3)流形结构：旋转矩阵群的概念", "SO(3)为什么是个流形"], challenge: ["挑战2概念了解：NeRF原理一句话总结", "体渲染核心思想"], graphics: ["Cook-Torrance BRDF：微表面模型原理", "D项（NDF）几何意义"], physics: ["碰撞检测概述：Broad phase vs Narrow phase管线架构"], ml: ["Open3D安装与环境配置", "点云读写（read_point_cloud/write_point_cloud）"] },
      { math: ["so(3)李代数：反对称矩阵表示", "李括号运算"], challenge: ["3DGS原理一句话总结：高斯点云+可微光栅化", "为什么比NeRF快"], graphics: ["F项（Fresnel）：菲涅尔反射", "Schlick近似公式"], physics: ["SAT原理：Separating Axis Theorem证明思路", "2D凸多边形SAT流程"], ml: ["点云可视化：draw_geometries交互式可视化", "颜色与法线设置"] },
      { math: ["指数映射：so(3)到SO(3)的指数映射（Rodrigues公式推导）"], challenge: ["Mesh表征优劣：传统三角网格的可编辑性优势", "为什么游戏引擎用Mesh"], graphics: ["G项（Geometry Function）：shadowing-masking", "Smith模型"], physics: ["SAT实现：手写2D凸多边形SAT碰撞检测算法"], ml: ["点云基本处理：体素下采样、法线估计、DBSCAN聚类"] },
      { math: ["对数映射：SO(3)到so(3)的对数映射", "旋转角度与轴提取"], challenge: ["三者对比表：NeRF/3DGS/Mesh在生成质量/效率/可编辑性上的对比"], graphics: ["IBL光照：diffuse环境光球谐编码", "specular环境光预积分"], physics: ["GJK算法概念：Minkowski和/support函数/单纯形迭代"], ml: ["Blender Python API：bpy模块导入", "场景基本操作"] },
      { math: ["BCH近似：Baker-Campbell-Hausdorff公式概念", "一阶近似应用"], challenge: ["本周复习：整理三者对比表格（1页纸）"], graphics: ["Metallic-Roughness工作流：参数化PBR材质原理"], physics: ["MPR算法概念：与GJK的关系", "适用场景对比"], ml: ["Blender脚本：程序化导入mesh、基本变换（平移/旋转/缩放）"] },
      { math: ["本周复习：手推SO(3)指数映射/对数映射", "整理李群笔记"], challenge: ["延伸阅读：了解SuGaR/NeuS的Mesh提取概念"], graphics: ["实践：在Blender中配置简单PBR材质", "观察各参数效果"], physics: ["接触流形：碰撞法线与穿透深度计算", "接触点生成"], ml: ["Open3D+Blender联动：Open3D处理→Blender可视化流程"] },
      { math: ["周日复盘：整理旋转表示知识体系"], challenge: ["周日复盘：整理挑战2调研笔记"], graphics: ["周日复盘：整理PBR理论与实践笔记"], physics: ["周日复盘：整理碰撞检测笔记", "SAT代码整理"], ml: ["周日复盘：整理工具链使用笔记"] }
    ]
  },
  {
    week: "W3", date: "5.28-6.3", stage: 1,
    days: [
      { math: ["Frenet标架：曲线参数化", "切向量/法向量/副法向量定义"], challenge: ["挑战3概念了解：什么是空间推理", "Scene Graph定义与结构"], graphics: ["UV空间：纹理坐标参数化", "Seamless UV的概念"], physics: ["牛顿-欧拉方程：刚体平动+转动方程", "质量矩阵与惯性张量"], ml: ["反向传播深入：计算图自动微分原理", "链式法则在复杂网络中的应用"] },
      { math: ["曲率：曲率计算公式", "曲率的几何意义（密切圆半径倒数）"], challenge: ["Scene Graph节点类型：物体/房间/区域等层级节点", "属性编码"], graphics: ["双线性过滤：纹理采样插值原理", "双线性 vs 最近邻"], physics: ["冲量法碰撞响应：碰撞冲量计算", "恢复系数与摩擦系数"], ml: ["优化器SGD：带动量SGD", "Nesterov加速梯度"] },
      { math: ["挠率概念：挠率定义", "曲线扭转程度的度量"], challenge: ["Scene Graph边关系：包含关系/相邻关系/支持关系等语义边"], graphics: ["Mipmap链：多级纹理预计算", "三线性过滤", "各向异性过滤原理"], physics: ["Coulomb摩擦模型：静摩擦与动摩擦", "摩擦锥概念"], ml: ["Adam/AdamW：自适应学习率原理", "AdamW的权重解耦"] },
      { math: ["曲线论基本定理：给定曲率和挠率唯一确定曲线（存在唯一性）"], challenge: ["布局生成概念：给定Scene Graph生成合理室内布局的基本思路"], graphics: ["纹理接缝处理：UV拆分策略", "Atlas打包概念"], physics: ["《Game Physics》第5章精读：刚体碰撞响应算法细节"], ml: ["损失函数设计：L1/L2/感知损失/对抗损失的适用场景"] },
      { math: ["Do Carmo第1章复习：整理曲线论核心公式"], challenge: ["本周复习：整理Scene Graph概念笔记", "画示例图"], graphics: ["实践：Blender自动UV展开", "手动调整UV减少畸变"], physics: ["《Game Physics》第6章精读：摩擦处理与堆叠稳定性"], ml: ["训练trick：EMA（指数移动平均）原理与实现"] },
      { math: ["Do Carmo第2章开始：曲面参数化", "切平面概念"], challenge: ["延伸阅读：了解ATISS类别-conditioned布局生成"], graphics: ["烘焙AO贴图：Ambient Occlusion烘焙流程", "贴图导出"], physics: ["2D刚体碰撞实现：搭建测试场景", "调参观察效果"], ml: ["训练稳定性：gradient clipping", "learning rate warmup"] },
      { math: ["周日复盘：整理曲线论笔记", "手推Frenet公式"], challenge: ["周日复盘：整理挑战3调研笔记"], graphics: ["周日复盘：整理纹理映射笔记"], physics: ["周日复盘：整理刚体动力学笔记"], ml: ["周日复盘：整理深度学习基础概念笔记"] }
    ]
  },
  {
    week: "W4", date: "6.4-6.10", stage: 1,
    days: [
      { math: ["第一基本形式：曲面度量", "E/F/G系数计算", "弧长与面积计算"], challenge: ["挑战4概念了解：写实风格特征", "高分辨率纹理/复杂光照/物理正确材质"], graphics: ["G-Buffer结构：Deferred Shading的G-Buffer layout设计"], physics: ["PBD深入：多种约束类型（距离/弯曲/碰撞）统一框架"], ml: ["CNN架构：卷积层/池化层/全连接层", "感受野计算"] },
      { math: ["第二基本形式：曲面形状度量", "L/M/N系数", "法曲率"], challenge: ["卡通风格特征：NPR渲染", "Flat shading", "轮廓线", "色块化"], graphics: ["Deferred Shading管线：G-Buffer生成→光照计算→合成"], physics: ["迭代求解器工程实践：迭代次数与约束满足度的关系（直观理解，非严格收敛证明）"], ml: ["ResNet设计：残差连接解决梯度消失", "瓶颈结构Bottleneck"] },
      { math: ["高斯曲率：K=(LN-M²)/(EG-F²)", "内在几何量", "Theorema Egregium概念"], challenge: ["低多边形风格：有意简化的几何", "Flat shading", "复古美学"], graphics: ["SSAO原理：屏幕空间环境光遮蔽", "采样策略与模糊"], physics: ["3D布料PBD实现：顶点-约束数据结构", "碰撞体（球体/平面）处理"], ml: ["Transformer架构：Self-Attention机制", "Q/K/V计算流程"] },
      { math: ["平均曲率：H=(EN+GL-2FM)/2(EG-F²)", "极小曲面概念"], challenge: ["PBR材质分类：不同风格下的Metallic/Roughness参数范围"], graphics: ["HDR/Tone Mapping：高动态范围渲染", "Reinhard/ACES tone mapping"], physics: ["PBD参数调优：迭代次数与视觉效果的关系", "阻尼参数的影响"], ml: ["位置编码：绝对位置编码 vs 相对位置编码", "RoPE概念"] },
      { math: ["Weingarten映射：形状算子", "与高斯曲率/平均曲率的关系"], challenge: ["本周复习：整理三种风格对比表格", "找游戏截图分析"], graphics: ["实践：用pyrender实现延迟渲染管线前半段（G-Buffer生成）"], physics: ["PBD vs 隐式欧拉：约束投影与力-based方法的等价性分析"], ml: ["FFN前馈网络：Transformer中的全连接层", "GELU激活函数"] },
      { math: ["可展曲面判定：高斯曲率为零的曲面", "圆柱/圆锥/切线developable"], challenge: ["延伸阅读：了解风格迁移在3D中的应用概念"], graphics: ["Forward vs Deferred对比：适用场景", "带宽与计算权衡"], physics: ["本周复习：整理PBD深入笔记", "录3D布料效果"], ml: ["架构对比：CNN vs Transformer在不同任务上的优劣"] },
      { math: ["周日复盘：整理曲面论核心公式", "手推高斯/平均曲率"], challenge: ["周日复盘：整理挑战4调研笔记"], graphics: ["周日复盘：整理延迟渲染笔记"], physics: ["周日复盘：整理PBD深入笔记"], ml: ["周日复盘：整理神经网络架构笔记"] }
    ]
  },
  {
    week: "W5", date: "6.11-6.17", stage: 1,
    days: [
      { math: ["齐次坐标：SE(3)矩阵表示", "4x4变换矩阵结构"], challenge: ["挑战5概念了解：模型压缩动机", "游戏场景的推理效率需求"], graphics: ["Shadow Mapping原理：深度图生成", "阴影测试"], physics: ["SPH概述：Smoothed Particle Hydrodynamics基本思想"], ml: ["Open3D+Blender联动流程：mesh处理→法线计算→凸包提取"] },
      { math: ["伴随表示：Ad_T映射", "twists的坐标变换"], challenge: ["剪枝概念：结构化剪枝 vs 非结构化剪枝", "幅度剪枝"], graphics: ["PCF：Percentage-Closer Filtering", "软阴影效果"], physics: ["核函数：poly6/spiky/viscosity kernel的数学形式与用途"], ml: ["UV展开→PBR导出：从mesh到glb格式的完整管线"] },
      { math: ["Twists与Wrenches：速度螺旋与力螺旋", "功率计算"], challenge: ["量化概念：PTQ（训练后量化）vs QAT（量化感知训练）"], graphics: ["PCSS：Percentage-Closer Soft Shadows", "可变半影"], physics: ["压力计算：状态方程（EOS）方法", "Tait方程"], ml: ["3D数据处理实践：用Open3D处理一个复杂模型"] },
      { math: ["SE(3)上的优化：流形上的梯度下降", "指数坐标参数化"], challenge: ["知识蒸馏概念：教师-学生模型", "软标签", "特征蒸馏"], graphics: ["Cascade Shadow Maps：分割视锥体", "级联选择", "过渡处理"], physics: ["不可压缩约束：IISPH/DFSPH概念", "预测-校正方法"], ml: ["Blender自动化：Python脚本批量处理3D模型"] },
      { math: ["指数坐标：旋转部分的so(3)+平移部分的R³参数化"], challenge: ["LoRA概念：低秩适配", "在扩散模型中的应用思路"], graphics: ["阴影粉刺与Peter-Panning：bias调整", "背面渲染解决"], physics: ["《Fluid Simulation》第1章：流体模拟概述与数学基础"], ml: ["工具链整合测试：从原始mesh到游戏可用glb的完整流程"] },
      { math: ["实践：用Python实现SE(3)的指数映射/对数映射"], challenge: ["三大范式对比：剪枝/量化/蒸馏的适用场景与组合策略"], graphics: ["实践：实现CSM（Cascade Shadow Maps）", "调参观察"], physics: ["《Fluid Simulation》第2-3章：SPH方法详细推导"], ml: ["问题排查：常见格式转换问题与解决方案"] },
      { math: ["周日复盘：整理SE(3)知识体系"], challenge: ["周日复盘：整理模型压缩概念笔记"], graphics: ["周日复盘：整理阴影技术笔记"], physics: ["周日复盘：整理SPH基础笔记"], ml: ["周日复盘：整理工具链使用心得"] }
    ]
  },
  {
    week: "W6", date: "6.18-6.24", stage: 1,
    days: [
      { math: ["凸集定义：凸集/凸锥/凸包的定义与判定"], challenge: ["五挑战总复习（1）：回顾挑战1多视角一致性", "核心问题与方法"], graphics: ["抗锯齿概述：锯齿成因", "采样理论（Nyquist定理）"], physics: ["FEM基础：有限元方法概述", "从弱形式到离散化"], ml: ["重参数化技巧：VAE的采样过程", "从标准高斯到潜在变量"] },
      { math: ["凸函数定义：一阶/二阶判定条件", "Jensen不等式"], challenge: ["五挑战总复习（2）：回顾挑战2 3D表征选择", "NeRF/GS/Mesh对比"], graphics: ["MSAA：多重采样抗锯齿", "Coverage/Color采样分离"], physics: ["弹性体模拟：线弹性本构关系", "stiffness matrix组装"], ml: ["ELBO直观理解：重构项+KL散度项的含义（不严格推导，建立直觉）"] },
      { math: ["KKT条件：等式约束/不等式约束的拉格朗日函数", "互补松弛条件"], challenge: ["五挑战总复习（3）：回顾挑战3空间推理", "Scene Graph概念"], graphics: ["TAA：时域抗锯齿", "运动向量", "历史帧混合", "鬼影处理"], physics: ["共旋公式（Corotational FEM）：处理大旋转", "Cauchy应变改进"], ml: ["VAE训练目标：最大化ELBO的直觉", "重参数化梯度估计"] },
      { math: ["拉格朗日对偶：原问题与对偶问题", "强对偶条件（Slater条件）"], challenge: ["五挑战总复习（4）：回顾挑战4风格适配", "写实/卡通/低多边形"], graphics: ["FXAA：快速近似抗锯齿", "边缘检测+混合", "后处理实现"], physics: ["Sifakis课程讲义精读：FEM在图形学中的应用"], ml: ["VAE与自编码器对比：潜在空间的正则化", "生成能力的来源"] },
      { math: ["梯度下降收敛性：Lipschitz连续条件下的收敛率分析"], challenge: ["五挑战总复习（5）：回顾挑战5生成效率", "压缩/加速/蒸馏"], graphics: ["Bloom效果：高亮提取", "高斯模糊", "叠加合成"], physics: ["2D弹性体FEM实现：三角形单元", "stiffness matrix计算"], ml: ["读Kingma VAE论文：重点关注Method和Appendix推导"] },
      { math: ["Boyd选段复习：整理凸优化核心结论（不求严格证明）"], challenge: ["知识库框架设计：《3D生成 for Games》知识库目录结构"], graphics: ["后处理管线：SSAO→Bloom→Tone Mapping→抗锯齿的顺序"], physics: ["FEM vs PBD对比：精度/稳定性/计算效率", "适用场景差异"], ml: ["VAE局限性：后验坍缩", "与GAN/Flow-based的对比"] },
      { math: ["周日复盘：整理凸优化笔记", "手推KKT条件"], challenge: ["周日复盘：完成五挑战总览表（1页纸精华版）"], graphics: ["周日复盘：整理抗锯齿与后处理笔记"], physics: ["周日复盘：整理FEM基础笔记"], ml: ["周日复盘：整理VAE学习笔记"] }
    ]
  },
  {
    week: "W7", date: "6.25-7.1", stage: 2,
    days: [
      { math: ["高斯分布：多元高斯", "条件高斯分布", "边缘化"], challenge: ["NeRF论文导读：Mildenhall et al. 2020的问题设定与创新点"], graphics: ["3DGS核心概念：各向异性高斯表示", "为什么用高斯不用其他基函数"], physics: ["可微分物理概念：为什么需要可微分模拟", "梯度反向传播需求"], ml: ["GAN引言：生成对抗训练思想", "判别器与生成器的博弈"] },
      { math: ["贝叶斯推断：先验/似然/后验", "共轭先验概念"], challenge: ["NeRF核心（1）：MLP网络结构", "位置编码的设计motivation"], graphics: ["Tile-based Rasterizer：与NeRF的ray-marching对比", "为什么更快"], physics: ["DiffTaichi原理：Taichi语言的自动微分", "spatially sparse computation"], ml: ["GAN目标函数：minimax博弈", "JS散度最小化视角"] },
      { math: ["最大似然估计：MLE推导", "与KL散度最小化的关系"], challenge: ["NeRF核心（2）：体渲染方程", "从连续积分到离散采样"], graphics: ["Alpha Blending：混合排序", "深度排序策略"], physics: ["Brax简介：JAX-based可微分物理引擎", "与DiffTaichi的对比"], ml: ["GAN训练问题：模式坍塌", "梯度消失", "训练不稳定性"] },
      { math: ["最大后验估计：MAP与正则化的等价性"], challenge: ["NeRF核心（3）：分层采样（coarse + fine）", "重要性采样策略"], graphics: ["Jacobian of Projection：高斯投影到图像平面的数学"], physics: ["物理损失在生成模型中的作用：物理先验如何约束生成结果"], ml: ["Flow-based模型：可逆变换", "Change of Variables公式"] },
      { math: ["信息论基础：熵/交叉熵/KL散度的定义与性质", "ELBO严格推导"], challenge: ["NeRF训练细节：损失函数设计", "PSNR指标计算"], graphics: ["读3DGS补充材料：tile-based sorting细节", "数值稳定性"], physics: ["读DiffTaichi论文：重点关注可微分模拟的设计"], ml: ["Flow-based训练：对数似然最大化", "NICE/RealNVP/Glow演进"] },
      { math: ["JS散度与互信息：f-散度族", "互信息的对称性"], challenge: ["NeRF局限性与改进方向：训练慢/渲染慢/需要大量视角"], graphics: ["实践：手写简化2D Gaussian Splatting渲染器"], physics: ["跑通DiffTaichi官方示例：弹簧质点/弹性体/流体"], ml: ["读Goodfellow GAN论文 + Kingma Flow论文对比"] },
      { math: ["周日复盘：整理概率论+VAE ELBO推导笔记"], challenge: ["周日复盘：整理NeRF阅读笔记", "手推体渲染方程"], graphics: ["周日复盘：整理3DGS渲染管线笔记"], physics: ["周日复盘：整理可微分物理笔记"], ml: ["周日复盘：整理GAN与Flow笔记"] }
    ]
  },
  {
    week: "W8", date: "7.2-7.8", stage: 2,
    days: [
      { math: ["ELBO深入推导：VAE目标函数的完整推导过程"], challenge: ["3DGS原始论文导读：Kerbl et al. 2023的创新点与核心贡献"], graphics: ["BVH加速结构：Axis-Aligned Bounding Box层次结构", "SAH建树"], physics: ["物理驱动动画概念：动画与物理的融合方式"], ml: ["DDPM前向过程：T步加噪", "q(x_t|x_{t-1})的高斯形式"] },
      { math: ["KL散度变分形式：D_KL(q||p)的期望对数比值形式"], challenge: ["3DGS vs NeRF详细对比：渲染速度/质量/内存占用/训练时间"], graphics: ["Whitted-style Ray Tracing：光线与球体/平面求交"], physics: ["DiffCloth/DiffPB：可微分布料/刚体模拟", "梯度优化动画"], ml: ["DDPM反向过程：去噪分布p(x_{t-1}|x_t)的参数化"] },
      { math: ["重参数化技巧严格推导：为什么梯度可以穿过采样过程"], challenge: ["SuGaR概念：从3DGS提取Mesh的方法", "Signed Distance Field"], graphics: ["阴影光线/反射光线/折射光线：Whitted模型的光线分类"], physics: ["角色行为系统中的物理约束：平衡/碰撞/关节限制"], ml: ["训练目标推导：简化损失函数的等价性证明"] },
      { math: ["前向SDE：扩散过程建模为随机微分方程", "加噪过程"], challenge: ["NeuS概念：基于SDF的神经表面重建", "与NeRF的关系"], graphics: ["读《Ray Tracing in One Weekend》第1-4章"], physics: ["读相关论文：物理先验如何融入角色动画系统"], ml: ["DDIM加速采样：非马尔可夫采样过程", "跳跃步长"] },
      { math: ["反向SDE：去噪生成过程", "Score Function的作用"], challenge: ["Mesh提取流程：从隐式/高斯表示到显式Mesh的转换方法"], graphics: ["手写极简CPU RT渲染器：支持sphere+plane+阴影"], physics: ["物理动画 vs 关键帧动画：互补关系", "混合使用场景"], ml: ["Score Matching：Score Function定义", "denoising score matching"] },
      { math: ["读Song Yang Score-Based综述：SDE/ODE视角的扩散模型"], challenge: ["可编辑性分析：为什么Mesh在游戏引擎中仍是主流"], graphics: ["RT扩展：增加反射材质（mirror）支持"], physics: ["Inertial Pose Matching：惯性数据驱动的姿势匹配"], ml: ["读Ho et al. DDPM + Song et al. Score-Based论文"] },
      { math: ["周日复盘：手推ELBO+重参数化", "整理SDE概念笔记"], challenge: ["周日复盘：整理3D表征对比表格"], graphics: ["周日复盘：整理光线追踪笔记", "展示渲染结果"], physics: ["周日复盘：整理物理驱动动画笔记"], ml: ["周日复盘：手推DDPM训练目标", "整理扩散模型笔记"] }
    ]
  },
  {
    week: "W9", date: "7.9-7.15", stage: 2,
    days: [
      { math: ["图拉普拉斯：邻接矩阵/度矩阵/归一化拉普拉斯矩阵"], challenge: ["Zero-1-to-3论文导读：单图到多视角生成的motivation"], graphics: ["CSG概念：Constructive Solid Geometry", "布尔运算（并/交/差）"], physics: ["布料模拟深入：弯曲约束的数学形式", "各向异性刚度"], ml: ["CLIP原理：对比学习框架", "图像-文本联合embedding"] },
      { math: ["谱聚类：基于特征向量的图分割", "与k-means的关系"], challenge: ["视角条件注入：polar angle/azimuth angle的embedding方式"], graphics: ["隐式曲面SDF：Signed Distance Function定义", "零等值面提取"], physics: ["自碰撞处理全局方法：空间哈希", "全局碰撞检测管线"], ml: ["InfoNCE loss：对比损失函数", "温度参数的作用"] },
      { math: ["随机游走：PageRank的数学基础", "在图分析中的应用"], challenge: ["多视角扩散生成：从单视角图像生成一致的新视角"], graphics: ["参数化曲面NURBS：非均匀有理B样条", "控制点/节点向量"], physics: ["IMPACT区方法：碰撞影响区域", "局部碰撞响应策略"], ml: ["视觉-语言对齐：image encoder + text encoder的联合训练"] },
      { math: ["图上信号处理：图拉普拉斯特征向量分解", "图信号在特征基上的投影"], challenge: ["视图条件编码：视角参数如何注入扩散模型的conditioning"], graphics: ["读《Polygon Mesh Processing》第3章"], physics: ["各向异性材料模型：布料不同方向的不同弯曲刚度"], ml: ["ViT架构：图像分patch", "patch embedding", "Transformer编码"] },
      { math: ["Chung选段精读：整理谱图理论核心结论"], challenge: ["训练数据构建：多视角渲染数据对的构建方式"], graphics: ["trimesh CSG实验：布尔运算实践"], physics: ["读布料模拟综述：PBD vs FEM在布料上的全面对比"], ml: ["CLIP在3D生成中的应用：文本条件如何引导3D生成"] },
      { math: ["谱图理论与3D生成的联系：点云/网格上的谱分析"], challenge: ["Zero-1-to-3的局限性：视角范围限制/质量不稳定"], graphics: ["SDF可视化：marching cubes算法概念"], physics: ["布料参数调优：刚度/阻尼/摩擦对效果的影响"], ml: ["读CLIP论文 + ViT论文"] },
      { math: ["周日复盘：整理谱图理论笔记"], challenge: ["周日复盘：整理Zero-1-to-3阅读笔记"], graphics: ["周日复盘：整理几何建模笔记"], physics: ["周日复盘：整理布料模拟深入笔记"], ml: ["周日复盘：整理多模态基础笔记"] }
    ]
  },
  {
    week: "W10", date: "7.16-7.22", stage: 2,
    days: [
      { math: ["GCN：图卷积网络", "谱域GCN公式推导"], challenge: ["PBR材质贴图深入：albedo/metallic/roughness/normal各表示什么"], graphics: ["LOD概念：Discrete LOD（预计算多级模型）"], physics: ["脆性断裂：基于应力张量的断裂准则", "主应力分析"], ml: ["World Models概念：Ha & Schmidhuber的预测环境模型"] },
      { math: ["消息传递机制：aggregate/combine/update范式"], challenge: ["写实材质：高分辨率纹理", "PBR参数的实际物理意义"], graphics: ["Continuous LOD：动态简化", "view-dependent refinement"], physics: ["有限元切割：Virtual Node Algorithm原理"], ml: ["JEPA（Yann LeCun）：联合嵌入预测架构", "自监督学习"] },
      { math: ["GAT：图注意力网络", "self-attention on graphs"], challenge: ["卡通材质：Flat shading", "色块化", "有意简化的光照"], graphics: ["遮挡剔除HZB：Hierarchical Z-Buffer", "粗略到精细的遮挡测试"], physics: ["实时破坏效果：游戏中的预破碎 vs 实时切割"], ml: ["VLA模型：RT-2/RT-X", "视觉-语言-动作模型"] },
      { math: ["E(n)-等变网络：对欧几里得变换等价的网络设计"], challenge: ["低多边形材质：几何简化配合特定着色风格"], graphics: ["Occlusion Query：GPU硬件遮挡查询", "查询延迟处理"], physics: ["读断裂模拟综述：不同方法的精度与效率权衡"], ml: ["世界模型与3D生成：生成模型作为环境模拟器"] },
      { math: ["读GAT论文 + E-GNN论文"], challenge: ["AdaIN风格迁移：Adaptive Instance Normalization原理"], graphics: ["GPU Driven Rendering Pipeline：命令生成从CPU移到GPU"], physics: ["断裂与游戏引擎：破坏效果的管线集成"], ml: ["读LeCun JEPA论文 + RT-2论文"] },
      { math: ["几何深度学习在3D中的应用：点云/分子/场景图"], challenge: ["3D风格化概念：不同游戏风格（写实/卡通/低多边形）的技术实现思路"], graphics: ["读《Real-Time Rendering》第4章"], physics: ["破坏模拟的物理正确性 vs 视觉效果的平衡"], ml: ["前沿思考：世界模型如何辅助3D场景编辑"] },
      { math: ["周日复盘：整理几何深度学习笔记"], challenge: ["周日复盘：整理风格控制笔记"], graphics: ["周日复盘：整理渲染优化技术笔记"], physics: ["周日复盘：整理断裂模拟笔记"], ml: ["周日复盘：整理世界模型与VLA笔记"] }
    ]
  },
  {
    week: "W11", date: "7.23-7.29", stage: 2,
    days: [
      { math: ["整数规划：IP formulation", "与组合优化的关系"], challenge: ["MobileSAM论文：轻量化的Segment Anything模型"], graphics: ["CUDA内存层次：global/shared/constant memory特性"], physics: ["Boids算法：分离/对齐/聚合三个基本规则"], ml: ["Scene Graph生成：从图像/3D场景自动生成结构化描述"] },
      { math: ["图匹配：二分图匹配", "最大权匹配问题"], challenge: ["EdgeSAM论文：边缘设备部署的SAM变体"], graphics: ["Warp Divergence：同一warp内分支对性能的影响"], physics: ["Reynolds 1987原始论文：群体行为的分布式行为模型"], ml: ["Layout Diffusion：用扩散模型生成室内布局"] },
      { math: ["匈牙利算法：O(n³)的精确求解", "交替树概念"], challenge: ["剪枝深入：结构化剪枝对3D模型的影响"], graphics: ["Occupancy：SM占用率", "影响隐藏延迟能力"], physics: ["社会力模型：Helbing的人群动力学", "力-based交互"], ml: ["LEGO部件组合：可组合3D部件生成"] },
      { math: ["场景图生成的组合复杂性：节点/边选择的NP-hard性质"], challenge: ["量化深入：INT8量化对3DGS的效果影响分析"], graphics: ["Compute Shader编程模型：与CUDA的异同"], physics: ["Continuum Crowds：密度场方法", "快速宏观模拟"], ml: ["Comp3D：部件级3D形状理解与生成的组合方法"] },
      { math: ["近似算法：贪心/松弛/启发式求解思路"], challenge: ["蒸馏深入：Response-based vs Feature-based vs Online distillation"], graphics: ["实践：写简单CUDA程序做并行矩阵乘法"], physics: ["读《Crowd Simulation》综述：不同方法的适用场景"], ml: ["读SG2IM + LEGO + Comp3D论文"] },
      { math: ["组合优化在3D生成中的应用：布局/配对的优化建模"], challenge: ["整理模型压缩三大范式笔记：剪枝/量化/蒸馏的对比表"], graphics: ["性能分析：Nsight Compute基础使用", "瓶颈定位"], physics: ["实现2D Boids：可视化群体行为效果"], ml: ["组合生成在3D场景编辑中的应用：部件替换/重组"] },
      { math: ["周日复盘：整理组合优化笔记"], challenge: ["周日复盘：完成模型压缩知识库"], graphics: ["周日复盘：整理GPU架构笔记"], physics: ["周日复盘：整理群体模拟笔记"], ml: ["周日复盘：整理组合生成笔记"] }
    ]
  },
  {
    week: "W12", date: "7.30-8.5", stage: 2,
    days: [
      { math: ["统计流形：参数化概率分布构成的流形"], challenge: ["MobileNeRF论文：实时NeRF渲染的混合表征方法"], graphics: ["光子映射：Photon Mapping原理", "光子发射与收集"], physics: ["Broad Phase算法：Sweep and Prune", "空间哈希", "BVH"], ml: ["ControlNet条件注入：空间条件（canny/depth/pose）注入机制"] },
      { math: ["Fisher信息度量：Fisher Information Matrix", "自然梯度方向"], challenge: ["NeRF+Mesh混合表征：隐式+显式的结合方式"], graphics: ["Voxel Cone Tracing：体素化场景", "锥形追踪近似GI"], physics: ["Narrow Phase算法：SAT/GJK/MPR的详细流程对比"], ml: ["LoRA低秩适配：低秩分解原理", "在扩散模型中的训练流程"] },
      { math: ["自然梯度：Amari的自然梯度下降", "与标准梯度的关系"], challenge: ["可编辑性分析：为什么Mesh在游戏管线中优于GS/NeRF"], graphics: ["RTRT实时光追：硬件光追（DXR/Vulkan RT）", "混合渲染管线"], physics: ["约束求解器：Jacobi/Gauss-Seidel/SOR迭代方法"], ml: ["StyleGAN风格混合：style mixing", "不同层控制不同属性"] },
      { math: ["α-联络（概念了解）：信息几何中的一族联络"], challenge: ["FBX格式规范：Autodesk FBX的文件结构", "常用数据类型"], graphics: ["Baked GI vs Dynamic GI：预计算光照贴图 vs 实时全局光照"], physics: ["固定时间步长：为什么物理需要固定dt", "子步处理"], ml: ["读ControlNet + LoRA + StyleGAN论文"] },
      { math: ["读Amari《Information Geometry》选段（概念级）"], challenge: ["GLTF格式规范：Khronos标准", "JSON+binary结构"], graphics: ["游戏引擎GI技术路线演进：Lightmap→LPV→VXGI→RTX"], physics: ["读《Game Physics Engine Development》全书框架"], ml: ["diffusers库LoRA微调实践（概念流程理解）"] },
      { math: ["信息几何与机器学习的关系：TRPO中的自然梯度"], challenge: ["USD格式规范：Pixar标准", "组合式场景描述"], graphics: ["Lumen全局光照原理：UE5的动态GI方案"], physics: ["物理引擎架构设计：模块划分与数据流"], ml: ["风格控制在3D生成中的应用思路：3D风格化Gaussian"] },
      { math: ["周日复盘：整理信息几何概念笔记"], challenge: ["周日复盘：整理混合表征与格式规范笔记"], graphics: ["周日复盘：整理全局光照笔记"], physics: ["周日复盘：整理物理引擎架构笔记"], ml: ["周日复盘：整理风格控制笔记"] }
    ]
  },
  {
    week: "W13", date: "8.6-8.12", stage: 2,
    days: [
      { math: ["二阶方法在流形上：Riemannian梯度下降概念"], challenge: ["Holodeck论文导读：LLM驱动的3D场景生成（CVPR 2024）"], graphics: ["Toon Shading卡通渲染：Ramp shading", "色阶离散化"], physics: ["Ragdoll被动物理：关节约束", "死寂物理效果"], ml: ["TensorRT图优化：层融合", "精度校准", "序列化"] },
      { math: ["PL条件（Polyak-Lojasiewicz）：非凸优化中的收敛保证"], challenge: ["LLM作为场景规划器：自然语言→结构化场景描述"], graphics: ["轮廓线提取：Sobel/Edge Detection几何法 vs 图像后处理法"], physics: ["Animation-driven Physics：动画与物理的混合驱动"], ml: ["ONNX转换：PyTorch→ONNX流程", "op支持检查"] },
      { math: ["扩散模型训练的隐式正则化：为什么扩散模型训练稳定"], challenge: ["PhyScene论文：物理感知的场景生成", "碰撞损失设计"], graphics: ["多边形头发：Kajiya-Kay模型", "各向异性高光"], physics: ["惯性姿势匹配：动捕数据与物理模拟的结合"], ml: ["vLLM PagedAttention：KV cache管理", "内存碎片减少"] },
      { math: ["收敛性分析回顾：梯度下降的各种收敛条件总结"], challenge: ["物理约束融入扩散模型：物理损失函数的加入方式"], graphics: ["NPR技术栈总结：卡通/水彩/像素风格的技术实现"], physics: ["动态平衡：SIMBICON类方法", "角色站立/行走的物理控制"], ml: ["量化方法：GPTQ/AWQ原理", "4bit/8bit推理"] },
      { math: ["非凸优化的实用策略：随机初始化/学习率调度/早停"], challenge: ["场景生成的物理合理性：物体支持关系/稳定性/碰撞避免"], graphics: ["游戏引擎中的NPR管线：材质切换/后处理链配置"], physics: ["读角色动画物理相关论文"], ml: ["实操：扩散模型转ONNX再转TensorRT（记录加速比）"] },
      { math: ["非凸优化在深度学习中的角色：为什么深度学习能work"], challenge: ["你的论文 vs Holodeck/PhyScene的对比分析"], graphics: ["为你的3D场景编辑准备风格适配方案"], physics: ["游戏中角色物理方案总结：不同精度方案的选择"], ml: ["推理优化在3D生成中的意义：实时交互需求"] },
      { math: ["周日复盘：整理非凸优化笔记"], challenge: ["周日复盘：整理LLM+物理场景生成笔记"], graphics: ["周日复盘：整理NPR笔记"], physics: ["周日复盘：整理角色动画物理笔记"], ml: ["周日复盘：整理推理优化笔记"] }
    ]
  },
  {
    week: "W14", date: "8.13-8.19", stage: 2,
    days: [
      { math: ["SDE视角深入：前向FP方程", "反向SDE的Score Function驱动"], challenge: ["MVDream论文导读：多视角扩散一致性提升方法"], graphics: ["UE材质编辑器：Metallic/Roughness/Normal贴图节点配置"], physics: ["可微分物理与渲染结合（概念级）：DiffTaichi流体+烟雾示例分析"], ml: ["Transformer面试八股（1）：MQA/GQA的区别", "内存-速度权衡"] },
      { math: ["ODE视角：Probability Flow ODE", "确定性采样"], challenge: ["One-2-3-45论文：从单图到一致多视角到3D重建"], graphics: ["Lumen全局光照：软件光线追踪+硬件加速", "全局光照反射"], physics: ["物理约束的梯度反向传播：从物理参数到渲染结果的Jacobian链（概念级，不深入可微分渲染本身）"], ml: ["Transformer面试八股（2）：RoPE旋转位置编码", "相对位置编码"] },
      { math: ["Fokker-Planck方程：概率密度演化的偏微分方程（概念了解）"], challenge: ["多视角一致性损失：pixel-level L2 + perceptual loss设计"], graphics: ["Nanite虚拟几何：虚拟化微多边形", "自动LOD", "流送系统"], physics: ["读《Differentiable Visual Computing》综述物理章节"], ml: ["Transformer面试八股（3）：RMSNorm vs LayerNorm", "稳定训练"] },
      { math: ["Doob h-transform：条件扩散过程", "桥过程"], challenge: ["3D重建视角一致性度量：PSNR/SSIM/LPIPS跨视角计算"], graphics: ["Chaos物理引擎：刚体动力学", "破坏系统", "布料/流体集成"], physics: ["物理-informed生成模型：物理先验作为正则化项", "与可微分渲染的关系（概述）"], ml: ["训练稳定性：loss spike原因分析", "gradient norm监控"] },
      { math: ["读Song Yang Score-Based综述（剩余章节）"], challenge: ["一致性损失在训练中的作用：消融实验设计思路"], graphics: ["UE vs Unity渲染架构对比：Deferred/Forward/SRP差异"], physics: ["你的3D场景编辑中的物理约束：如何融入"], ml: ["评估指标：FID（Fréchet Inception Distance）原理与计算"] },
      { math: ["Song Yang三篇核心论文的关系梳理：SDE/ODE/Score-based统一"], challenge: ["多视角一致性在你的3D场景编辑中的关联"], graphics: ["了解工业界标准：为什么游戏公司选择特定引擎"], physics: ["本周复习：整理可微分物理与渲染结合笔记"], ml: ["评估指标：IS（Inception Score）/ CLIP Score / PSNR / SSIM"] },
      { math: ["周日复盘：手推Score Matching训练目标", "整理扩散模型数学体系"], challenge: ["周日复盘：整理多视角一致性笔记"], graphics: ["周日复盘：整理UE基础笔记"], physics: ["周日复盘：整理可微分物理+渲染笔记"], ml: ["周日复盘：整理生成模型面试八股"] }
    ]
  },
  {
    week: "W15", date: "8.20-8.26", stage: 3,
    days: [
      { math: ["蒙特卡洛方法：概率积分", "期望估计"], challenge: ["Text2Room论文：文本到室内场景的生成方法"], graphics: ["UE渲染线程（RenderThread）：与游戏线程的分离", "同步机制"], physics: ["碰撞检测面试八股：SAT/GJK/MPR算法流程与复杂度对比"], ml: ["ML系统设计框架：需求分析→数据流→模型选择→服务架构"] },
      { math: ["重要性采样：最优采样分布", "在渲染中的应用"], challenge: ["DreamFusion风格控制：Score Jacobian Chaining中的风格引导"], graphics: ["游戏线程（GameThread）：Tick循环", "Actor更新顺序"], physics: ["PBD面试八股：约束求解收敛条件", "迭代次数选择"], ml: ["「文本到3D资产」系统架构设计：端到端数据流"] },
      { math: ["方差缩减：控制变量/对偶变量/分层采样/Russian roulette"], challenge: ["游戏资产分类深入：写实/卡通/低多边形的PBR参数范围"], graphics: ["RHI架构：Rendering Hardware Interface", "跨平台抽象"], physics: ["SPH面试八股：核函数选择（poly6/spiky/viscosity）", "邻居搜索"], ml: ["模型服务：批处理 vs 在线推理", "负载均衡"] },
      { math: ["MC在渲染中的应用：路径追踪中的直接光照采样"], challenge: ["LoRA在3D风格化中的应用调研：风格化Gaussian splatting"], graphics: ["UObject系统：垃圾回收", "反射系统", "序列化"], physics: ["FEM面试八股：stiffness matrix组装流程", "线弹性假设"], ml: ["缓存策略：模型权重缓存", "中间结果复用"] },
      { math: ["MC在扩散采样中的应用：DDPM中的去噪采样方差分析"], challenge: ["风格控制在你的3D场景编辑中的实现思路"], graphics: ["GameFramework：GameMode/GameState/PlayerController/Pawn"], physics: ["物理引擎架构面试：Broad/Narrow phase管线", "约束求解器"], ml: ["参考Google/ByteDance ML System Design博客"] },
      { math: ["采样理论总结：Nyquist定理与抗锯齿的关系回顾"], challenge: ["整理风格控制技术栈：AdaIN/ControlNet/LoRA/DreamBooth对比"], graphics: ["UE Component系统：Actor-Component模式", "SceneComponent层次"], physics: ["刚体动力学面试：牛顿-欧拉方程", "碰撞响应策略"], ml: ["3D生成的特殊需求：GPU资源调度", "大模型内存管理"] },
      { math: ["周日复盘：整理蒙特卡洛方法笔记"], challenge: ["周日复盘：整理挑战4深化笔记"], graphics: ["周日复盘：整理UE架构深入笔记"], physics: ["周日复盘：完成物理仿真面试八股文档（初稿）"], ml: ["周日复盘：整理ML系统设计笔记"] }
    ]
  },
  {
    week: "W16", date: "8.27-9.2", stage: 3,
    days: [
      { math: ["拉格朗日力学：广义坐标", "拉格朗日量L=T-V"], challenge: ["GaussianShader论文：实时着色优化方法"], graphics: ["PCG程序化生成：Houdini Engine与UE的集成"], physics: ["神经物理概念：Neural Surrogate Model替代传统物理模拟"], ml: ["Diffusion Policy论文：扩散模型用于机器人动作生成"] },
      { math: ["欧拉-拉格朗日方程：从变分原理推导运动方程"], challenge: ["Mip-Splatting论文：3DGS抗锯齿改进"], graphics: ["PCG在UE中的实现：PCG Graph", "采样/散布/变换节点"], physics: ["AI-driven Physics Surrogate：数据驱动物理近似"], ml: ["Diffusion Planner：扩散模型用于路径/任务规划"] },
      { math: ["LCP互补问题：Linear Complementarity Problem定义"], challenge: ["游戏管线LOD需求：不同距离的细节级别切换"], graphics: ["Deferred/Forward渲染切换：UE中的混合管线策略"], physics: ["Physics-informed Neural Networks（PINNs）：物理方程作为损失"], ml: ["生成模型作为世界模型：Sora的技术分析报告"] },
      { math: ["接触力学：Signorini条件", "非穿透约束的数学形式"], challenge: ["模型量化对3DGS的影响：精度损失分析", "量化感知训练"], graphics: ["动态分辨率：根据GPU负载自适应调整渲染分辨率"], physics: ["读最新顶会论文（CVPR 2024物理仿真相关）"], ml: ["Diffusion Policy vs Behavior Cloning vs RL对比"] },
      { math: ["可微分物理的数学基础：自动微分穿过物理模拟"], challenge: ["挑战5+2综合：实时混合表征的技术方案对比"], graphics: ["TAA在UE中的实现：时序抗锯齿的引擎集成"], physics: ["物理-informed生成模型：物理先验约束3D生成"], ml: ["扩散模型在游戏AI中的潜在应用：NPC行为/关卡生成"] },
      { math: ["物理约束优化：物理损失函数的设计与分析"], challenge: ["效率优化在你的3D场景编辑中的应用思路"], graphics: ["渲染管线性能分析：Profiler使用", "瓶颈定位方法"], physics: ["可微分物理的最新进展（2024）：效率与精度的平衡"], ml: ["本周复习：整理Diffusion + RL/Planning笔记"] },
      { math: ["周日复盘：手推欧拉-拉格朗日方程", "整理物理约束数学笔记"], challenge: ["周日复盘：整理挑战5+2综合笔记"], graphics: ["周日复盘：整理UE PCG与渲染管线笔记"], physics: ["周日复盘：整理神经物理前沿笔记"], ml: ["周日复盘：整理Diffusion + RL/Planning笔记"] }
    ]
  },
  {
    week: "W17", date: "9.3-9.9", stage: 3,
    days: [
      { math: ["球谐函数基础：Legendre多项式", "球面上的正交基"], challenge: ["DiffTaichi刚体动力学：可微分刚体模拟场景"], graphics: ["Vulkan基础：命令缓冲区（Command Buffer）录制与提交"], physics: ["面试物理八股（2）：SAT算法流程伪代码", "复杂度O(n)分析"], ml: ["Flamingo架构：少量示例的视觉-语言学习"] },
      { math: ["3DGS球谐系数前3阶：RGB颜色随方向变化的具体含义"], challenge: ["Brax中的物理场景：JAX生态的可微分物理"], graphics: ["Pipeline State Object（PSO）：图形管线状态管理"], physics: ["面试物理八股（2续）：GJK算法迭代流程", "support函数"], ml: ["BLIP-2：Q-Former连接器", "冻结视觉/语言编码器"] },
      { math: ["球谐系数的物理意义：环境光照/各向异性反射的编码"], challenge: ["刚体动力学在场景摆放中的应用：物理合理性约束"], graphics: ["同步机制：Fence/Semaphore", "GPU-CPU同步策略"], physics: ["面试物理八股（2续）：MPR与GJK的适用场景对比"], ml: ["LLaVA-1.5：MLP投影层", "视觉指令微调"] },
      { math: ["傅里叶分析回顾：信号频域分析", "频谱与滤波", "与W9图信号处理（图拉普拉斯特征分解）的联系"], challenge: ["Unity Physics插件接口：PhysX集成", "组件化设计"], graphics: ["多线程命令提交：渲染管线在GPU上的并行执行"], physics: ["面试物理八股（2续）：PBD约束求解伪代码", "收敛条件"], ml: ["Connector设计对比：Q-Former vs Perceiver Resampler vs MLP"] },
      { math: ["傅里叶分析在纹理理解中的应用：频域纹理特征"], challenge: ["Unreal Chaos物理插件：刚体/约束/碰撞设置"], graphics: ["DX12与Vulkan对比：API设计哲学差异"], physics: ["面试物理八股（2续）：SPH核函数选择策略"], ml: ["VLM如何把视觉信息注入LLM：token序列化策略"] },
      { math: ["砍掉表示论：只保留实用的球谐+傅里叶内容"], challenge: ["挑战3+4综合：物理+风格在场景编辑中的联合考虑"], graphics: ["底层API对引擎设计的意义：为什么UE要抽象RHI"], physics: ["面试物理八股（2续）：FEM stiffness matrix组装流程"], ml: ["多模态大模型在3D场景理解中的应用潜力"] },
      { math: ["周日复盘：整理球谐函数笔记", "手推前3阶SH"], challenge: ["周日复盘：整理挑战3+4综合笔记"], graphics: ["周日复盘：整理现代图形API概念笔记"], physics: ["周日复盘：熟背物理八股（2）"], ml: ["周日复盘：整理多模态大模型架构笔记"] }
    ]
  },
  {
    week: "W18", date: "9.10-9.16", stage: 3,
    days: [
      { math: ["面试数学总复习（1）：SVD/特征值/正定性、曲率/测地线/法向量、李群指数映射"], challenge: ["五挑战综合复习（1）：挑战1+2的核心问题与最新方法"], graphics: ["可微分渲染概述：为什么传统光栅化不可微"], physics: ["面试物理八股（3）：软体模拟对比（PBD vs FEM vs 质量-弹簧）"], ml: ["Diffusion模型总览：SD/SDXL/Flux各版本演进与差异"] },
      { math: ["面试数学总复习（2）：KKT/对偶、凸优化结论、概率统计"], challenge: ["五挑战综合复习（2）：挑战3的空间推理技术路线"], graphics: ["Dr.T/redner原理：自动微分穿过光栅化"], physics: ["面试物理八股（3续）：流体模拟对比（SPH vs FLIP vs PIC）"], ml: ["DiT（Diffusion Transformer）：Transformer替换U-Net"] },
      { math: ["公式手推周（1）：SO(3)指数映射、SAT碰撞检测、3DGS投影Jacobian"], challenge: ["五挑战综合复习（3）：挑战4的风格适配技术栈"], graphics: ["nvdiffrast原理：PyTorch的自定义CUDA光栅化"], physics: ["面试物理八股（3续）：断裂模拟（基于应力 vs 基于能量）"], ml: ["Flow Matching：Stable Diffusion 3的核心技术", "Rectified Flow"] },
      { math: ["公式手推周（2）：扩散损失、ELBO、渲染方程"], challenge: ["五挑战综合复习（4）：挑战5的效率优化方法"], graphics: ["3DGS differentiable rasterization：反向传播梯度流程"], physics: ["面试物理八股（3续）：群体模拟（boids vs 社会力 vs 密度场）"], ml: ["视频生成：Sora/Wan/CogVideo的技术路线对比"] },
      { math: ["公式手推周（3）：刚体动力学、欧拉-拉格朗日方程"], challenge: ["五挑战综合复习（5）：五者之间的关联与交叉"], graphics: ["可微分渲染的应用：3D重建/生成/编辑中的梯度优化"], physics: ["面试物理八股（3续）：布料自碰撞处理策略"], ml: ["各范式优劣对比表：扩散模型家族的分类与选择策略"] },
      { math: ["数学错题回顾：标记不熟练的公式专项练习"], challenge: ["形成《3D生成 for Games》知识库终稿"], graphics: ["读《Differentiable Visual Computing》综述"], physics: ["面试物理八股（3续）：物理引擎中的浮点精度问题"], ml: ["AIGC前沿趋势：从2D到3D到视频的生成技术演进"] },
      { math: ["周日复盘：手推所有核心数学公式（第一轮）"], challenge: ["周日复盘：完成五挑战面试Q&A文档（终稿）"], graphics: ["周日复盘：整理可微分渲染笔记"], physics: ["周日复盘：熟背物理八股（3）"], ml: ["周日复盘：整理AIGC前沿总览笔记"] }
    ]
  },
  {
    week: "W19", date: "9.17-9.23", stage: 3,
    days: [
      { math: ["高斯过程：GP回归", "核函数", "与神经网络的联系"], challenge: ["面试话术准备：挑战1（3分钟版本）：问题→方法→见解"], graphics: ["渲染管线面试八股：Forward vs Deferred详细对比"], physics: ["面试物理八股（4）：刚体动力学方程对比（牛顿-欧拉 vs 拉格朗日）"], ml: ["Transformer面试八股复习：MQA/GQA/RoPE/RMSNorm详细解释"] },
      { math: ["贝叶斯推断复习：MLE/MAP/全贝叶斯的关系"], challenge: ["面试话术准备：挑战2（3分钟版本）：表征选择→权衡→趋势"], graphics: ["BRDF性质面试八股：能量守恒/互易性/Helmholtz互易"], physics: ["面试物理八股（4续）：碰撞响应策略（冲量法 vs 约束法）"], ml: ["训练稳定性八股：loss spike处理", "gradient norm监控", "clip策略"] },
      { math: ["信息论复习：KL/JS/互信息的定义、性质、应用场景"], challenge: ["面试话术准备：挑战3（3分钟版本）：空间推理→Scene Graph→LLM"], graphics: ["阴影映射面试八股：PCF/PCSS/Cascade对比", "常见问题"], physics: ["面试物理八股（4续）：摩擦处理（Coulomb锥与近似方法）"], ml: ["评估指标八股：FID/IS/CLIP Score/PSNR/SSIM/LPIPS的计算与含义"] },
      { math: ["概率图模型：有向图/无向图", "因子分解"], challenge: ["面试话术准备：挑战4（3分钟版本）：风格适配→控制方法"], graphics: ["抗锯齿面试八股：MSAA/TAA/FXAA对比", "适用场景"], physics: ["面试物理八股（4续）：物理引擎时间步长选择与稳定性"], ml: ["扩散模型面试八股：DDPM vs DDIM vs Score-based vs Flow Matching"] },
      { math: ["概率分布在3D生成中的应用：高斯混合/ von Mises-Fisher"], challenge: ["面试话术准备：挑战5（3分钟版本）：效率→压缩→部署"], graphics: ["延迟渲染优缺点：内存带宽 vs 计算复杂度", "光源数量影响"], physics: ["面试物理八股（4续）：堆叠物体稳定性的处理策略"], ml: ["生成模型训练八股：采样器选择", "CFG调度", "负样本策略"] },
      { math: ["概率统计与深度学习的不确定性建模"], challenge: ["五挑战话术串联：如何从一个挑战自然过渡到另一个"], graphics: ["整理图形学面试Q&A文档（完整版）"], physics: ["面试物理八股（4续）：关节约束（hinge/ball-and-socket）"], ml: ["3D生成面试专项：NeRF vs 3DGS的深入对比", "多视角一致性"] },
      { math: ["周日复盘：整理概率统计复习笔记"], challenge: ["周日复盘：模拟练习五挑战话术"], graphics: ["周日复盘：熟背图形学八股"], physics: ["周日复盘：熟背物理八股（4）"], ml: ["周日复盘：完成ML面试八股文档（终稿）"] }
    ]
  },
  {
    week: "W20", date: "9.24-9.30", stage: 3,
    days: [
      { math: ["核心公式手推（1）：SO(3)指数映射（Rodrigues公式）"], challenge: ["短板补强（1）：3DGS球谐函数的深入理解与应用"], graphics: ["引擎岗专项：UE UObject/GC机制深入"], physics: ["物理仿真前沿复习：Neural Physics最新进展"], ml: ["针对性补强：根据模拟面试反馈补ML短板"] },
      { math: ["核心公式手推（2）：SAT碰撞检测的投影测试"], challenge: ["短板补强（2）：体渲染方程的数值积分方法"], graphics: ["引擎岗专项：渲染线程架构", "RHI抽象层设计"], physics: ["物理-informed生成的最新方法（2024顶会）"], ml: ["论文复习：重读AAAI论文Method部分", "准备defense"] },
      { math: ["核心公式手推（3）：3DGS投影Jacobian矩阵"], challenge: ["短板补强（3）：NeRF的hierarchical sampling细节"], graphics: ["引擎岗专项：材质系统底层", "Shader编译管线"], physics: ["可微分物理的最新进展：效率与精度的平衡"], ml: ["前沿跟进：读本周arXiv 3D生成/物理仿真相关论文"] },
      { math: ["核心公式手推（4）：DDPM训练目标（简化损失）"], challenge: ["腾讯IEG业务调研：《王者荣耀》地图生成的技术需求"], graphics: ["引擎岗专项：蓝图 vs C++性能对比", "选择策略"], physics: ["物理引擎对比：PhysX/Havok/Chaos/Bullet架构差异"], ml: ["项目关联：你的AAAI论文与五挑战的对应关系梳理"] },
      { math: ["核心公式手推（5）：ELBO变分下界分解"], challenge: ["腾讯IEG业务调研：NPC建模与场景编辑的业务痛点"], graphics: ["引擎岗专项：资源异步加载", "内存池管理", "对象池"], physics: ["物理引擎性能对比：不同引擎的适用场景"], ml: ["面试故事线：如何用论文故事回应各种面试问题"] },
      { math: ["核心公式手推（6）：渲染方程积分形式"], challenge: ["腾讯IEG业务调研：元梦之星UGC内容生成的技术方案"], graphics: ["整理引擎面试Q&A文档（完整版）"], physics: ["物理仿真与游戏引擎的集成方案总结"], ml: ["状态调整：作息规律", "保持学习节奏"] },
      { math: ["周日复盘：手推所有核心公式（第二轮）"], challenge: ["周日复盘：整理业务调研笔记", "准备技术方案讨论"], graphics: ["周日复盘：熟背引擎八股"], physics: ["周日复盘：整理物理仿真前沿复习笔记"], ml: ["周日复盘：最终调整", "准备进入冲刺期"] }
    ]
  },
  {
    week: "W21", date: "10.1-10.7", stage: 4,
    days: [
      { math: ["手推公式：SVD分解3DGS协方差矩阵（完整过程）"], challenge: ["Mock Interview（1）：挑战1多视角一致性—限时3分钟"], graphics: ["Mock Interview（1）：渲染管线Forward vs Deferred"], physics: ["Mock Interview（1）：碰撞检测SAT/GJK/MPR对比"], ml: ["Mock Interview（1）：扩散模型原理（DDPM/DDIM/Score-based）"] },
      { math: ["手推公式：SO(3)指数映射（Rodrigues公式展开）"], challenge: ["Mock Interview（2）：挑战2 3D表征选择—限时3分钟"], graphics: ["Mock Interview（2）：BRDF性质与应用"], physics: ["Mock Interview（2）：刚体动力学方程与应用"], ml: ["Mock Interview（2）：Transformer架构细节"] },
      { math: ["手推公式：曲率计算公式（第一/第二基本形式）"], challenge: ["Mock Interview（3）：挑战3空间推理—限时3分钟"], graphics: ["Mock Interview（3）：阴影技术对比"], physics: ["Mock Interview（3）：PBD约束求解与收敛性"], ml: ["Mock Interview（3）：训练稳定性与调参策略"] },
      { math: ["手推公式：KKT条件在约束优化中的应用"], challenge: ["Mock Interview（4）：挑战4风格适配—限时3分钟"], graphics: ["Mock Interview（4）：抗锯齿技术对比"], physics: ["Mock Interview（4）：SPH流体模拟原理"], ml: ["Mock Interview（4）：评估指标与设计选择"] },
      { math: ["Mock Interview数学：同学互相抽查公式推导"], challenge: ["Mock Interview（5）：挑战5生成效率—限时3分钟"], graphics: ["Mock Interview（5）：LOD与遮挡剔除"], physics: ["Mock Interview（5）：FEM弹性体模拟"], ml: ["Mock Interview（5）：ControlNet/LoRA风格控制"] },
      { math: ["Mock Interview数学：限时手推+口头解释"], challenge: ["Mock Interview综合：五挑战随机抽题连答"], graphics: ["图形学随机抽题：限时口头回答"], physics: ["物理仿真随机抽题：限时口头回答"], ml: ["ML随机抽题：限时口头回答"] },
      { math: ["周日复盘：标记不熟练的公式"], challenge: ["周日复盘：整理Mock反馈", "标记薄弱点"], graphics: ["周日复盘：整理图形学Mock反馈"], physics: ["周日复盘：整理物理Mock反馈"], ml: ["周日复盘：整理ML Mock反馈"] }
    ]
  },
  {
    week: "W22", date: "10.8-10.14", stage: 4,
    days: [
      { math: ["手推公式：DDPM训练目标（从ELBO到简化损失）"], challenge: ["前沿论文（1）：3D生成本周最新arXiv论文阅读"], graphics: ["引擎架构深入：跨平台渲染抽象层设计思路"], physics: ["可微分物理公式推导：DiffTaichi自动微分链"], ml: ["前沿论文（1）：多模态大模型本周最新进展"] },
      { math: ["手推公式：Score Matching目标函数"], challenge: ["前沿论文（2）：物理仿真本周最新arXiv论文阅读"], graphics: ["引擎架构深入：Shader编译管线与热重载"], physics: ["可微分物理公式推导：物理损失梯度反向传播"], ml: ["前沿论文（2）：3D大模型（TripoSG/Hunyuan3D等）最新版本"] },
      { math: ["手推公式：3DGS投影Jacobian（各向异性高斯→图像平面）"], challenge: ["前沿论文（3）：论文核心方法对比你的AAAI工作"], graphics: ["引擎架构深入：资源异步加载策略设计"], physics: ["可微分物理公式推导：从参数到物理量的Jacobian"], ml: ["前沿论文（3）：视频生成模型技术进展"] },
      { math: ["手推公式：ELBO重参数化形式分解"], challenge: ["Mock Interview：挑战随机抽题+前沿论文讨论"], graphics: ["引擎架构深入：内存池管理与对象池模式"], physics: ["Mock Interview：可微分物理相关深度问题"], ml: ["Mock Interview：前沿技术+经典八股综合问答"] },
      { math: ["Mock Interview数学：抽查上周薄弱公式"], challenge: ["Mock Interview：结合前沿技术回答经典问题"], graphics: ["Mock Interview：引擎架构设计题"], physics: ["前沿跟进：物理仿真本周arXiv最新论文"], ml: ["ML系统设计题：设计一个3D生成推理服务"] },
      { math: ["前沿论文跟进：本周arXiv 3D生成方向最新论文"], challenge: ["学术敏感度训练：快速提取论文核心贡献"], graphics: ["图形学前沿：实时光追最新进展跟进"], physics: ["物理仿真趋势分析：神经物理的产业化前景"], ml: ["状态保持：确保已学知识不遗忘"] },
      { math: ["周日复盘：整理前沿论文笔记"], challenge: ["周日复盘：整理前沿跟进与Mock反馈"], graphics: ["周日复盘：整理引擎架构笔记"], physics: ["周日复盘：整理可微分物理与前沿笔记"], ml: ["周日复盘：整理前沿跟进与Mock反馈"] }
    ]
  },
  {
    week: "W23", date: "10.15-10.21", stage: 4,
    days: [
      { math: ["手推公式：渲染方程积分形式（从点到面）"], challenge: ["项目知识复盘（1）：论文motivation与问题定义"], graphics: ["可微分渲染深入：redner/nvdiffrast/3DGS对比表"], physics: ["物理引擎对比表：PhysX/Havok/Chaos/Bullet"], ml: ["Diffusion+3D综合：DreamFusion完整pipeline梳理"] },
      { math: ["手推公式：Frenet标架微分方程组"], challenge: ["项目知识复盘（2）：论文method与核心创新"], graphics: ["可微分渲染深入：各方案的优缺点与适用场景"], physics: ["物理引擎对比：架构差异/性能/平台支持"], ml: ["Diffusion+3D综合：Score Jacobian Chaining原理"] },
      { math: ["手推公式：凸优化梯度下降收敛率（Lipschitz条件）"], challenge: ["项目知识复盘（3）：论文实验设计与关键结果"], graphics: ["可微分渲染深入：梯度消失/爆炸问题与对策"], physics: ["物理引擎对比：适用场景与选型建议"], ml: ["Diffusion+3D综合：Magic3D两阶段优化策略"] },
      { math: ["Mock Interview数学：薄弱公式随机抽查"], challenge: ["项目知识复盘（4）：论文局限性与未来方向"], graphics: ["Mock Interview：可微分渲染技术选型题"], physics: ["Mock Interview：物理引擎选型设计题"], ml: ["各方案对比表：生成质量/速度/可控性"] },
      { math: ["Mock Interview数学：公式的多种变形应用"], challenge: ["故事线准备：如何用论文回应挑战1/3/4"], graphics: ["图形学前沿：神经渲染最新进展"], physics: ["前沿跟进：物理引擎最新版本特性"], ml: ["Mock Interview：3D生成pipeline设计题"] },
      { math: ["项目知识复盘：论文中使用的数学工具回顾"], challenge: ["Mock Interview：论文presentation模拟"], graphics: ["项目关联：你的论文中的可微分渲染相关技术"], physics: ["项目关联：你的3D场景编辑中的物理方案选择"], ml: ["项目关联：你的AAAI论文与这些方法的对比"] },
      { math: ["周日复盘：整理数学薄弱点"], challenge: ["周日复盘：完善论文面试故事线"], graphics: ["周日复盘：整理可微分渲染与项目关联"], physics: ["周日复盘：整理物理引擎对比笔记"], ml: ["周日复盘：整理Diffusion+3D综合笔记"] }
    ]
  },
  {
    week: "W24", date: "10.22-10.28", stage: 4,
    days: [
      { math: ["错题回顾（1）：第1-8周数学薄弱点重新推导"], challenge: ["错题回顾：五挑战笔记中的模糊点重新精读"], graphics: ["错题回顾：图形学八股中的易混淆点"], physics: ["错题回顾：物理仿真中的易混淆点"], ml: ["错题回顾：ML八股中的易混淆点"] },
      { math: ["错题回顾（2）：第9-16周数学薄弱点重新推导"], challenge: ["错题回顾：挑战相关论文的method细节"], graphics: ["易混淆专项：MSAA/TAA/FXAA对比（应用场景/性能/质量）"], physics: ["易混淆专项：PBD vs FEM vs SPH适用场景"], ml: ["易混淆专项：DDPM vs DDIM vs Score-based vs Flow Matching关系"] },
      { math: ["错题回顾（3）：第17-20周数学薄弱点重新推导"], challenge: ["针对性补强：根据Mock反馈补挑战知识短板"], graphics: ["易混淆专项：Forward vs Deferred优劣场景"], physics: ["易混淆专项：各碰撞检测算法复杂度对比"], ml: ["易混淆专项：MQA vs GQA vs MHA内存-速度权衡"] },
      { math: ["重点突破：标记为'不熟练'的公式专项练习"], challenge: ["前沿跟进：确保对最新方法有基本了解"], graphics: ["易混淆专项：BRDF各种模型的区别"], physics: ["易混淆专项：刚体动力学方程对比"], ml: ["易混淆专项：各种评估指标的适用场景"] },
      { math: ["Mock Interview：薄弱公式随机抽查"], challenge: ["Mock Interview：综合问答测试"], graphics: ["针对性补强：根据Mock反馈补图形学短板"], physics: ["针对性补强：根据Mock反馈补物理短板"], ml: ["针对性补强：根据Mock反馈补ML短板"] },
      { math: ["Mock Interview：公式的多种变形应用"], challenge: ["状态保持：每日快速过一遍五挑战要点"], graphics: ["Mock Interview：图形学综合测试"], physics: ["Mock Interview：物理仿真综合测试"], ml: ["Mock Interview：ML综合测试"] },
      { math: ["周日复盘：数学薄弱点清单逐项完成"], challenge: ["周日复盘：挑战知识薄弱点清单"], graphics: ["周日复盘：图形学薄弱点清单"], physics: ["周日复盘：物理仿真薄弱点清单"], ml: ["周日复盘：ML薄弱点清单"] }
    ]
  },
  {
    week: "W25", date: "10.29-11.4", stage: 4,
    days: [
      { math: ["模拟面试数学（1）：全真模拟3D生成岗数学面"], challenge: ["Mock Interview：3D生成岗全真模拟"], graphics: ["系统设计题：设计一个游戏资源加载系统"], physics: ["物理仿真专项模拟：碰撞检测算法手撕代码（GJK/SAT）"], ml: ["ML专项模拟：扩散模型训练pipeline设计"] },
      { math: ["模拟面试数学（2）：全真模拟引擎岗数学面"], challenge: ["Mock Interview：引擎岗全真模拟"], graphics: ["系统设计题：渲染管线架构设计"], physics: ["物理仿真专项模拟：PBD迭代求解器伪代码"], ml: ["ML专项模拟：3D生成系统架构设计"] },
      { math: ["模拟面试数学（3）：交叉岗位数学问题"], challenge: ["Mock Interview：交叉面试（3D岗问引擎/引擎岗问AI）"], graphics: ["系统设计题：跨平台图形抽象层设计"], physics: ["物理仿真专项模拟：刚体动力学方程推导"], ml: ["ML专项模拟：loss调试与训练问题解决"] },
      { math: ["公式保持：每天过一遍核心公式"], challenge: ["Mock Interview：论文presentation 10分钟版本"], graphics: ["Mock Interview：系统设计题限时回答"], physics: ["Mock Interview：物理仿真深度问答"], ml: ["Mock Interview：ML深度问答"] },
      { math: ["Mock Interview：3D生成岗位全真模拟（技术面+论文面+项目面）"], challenge: ["Mock Interview：论文defense（Q&A环节）"], graphics: ["引擎八股最后过一遍：确保基础问题不假思索"], physics: ["物理八股最后过一遍：四大模块全覆盖"], ml: ["ML八股最后过一遍：确保流畅回答"] },
      { math: ["Mock Interview：引擎岗位全真模拟（C++面+图形学面+系统设计面）"], challenge: ["Mock Interview：技术方案讨论（给定场景设计）"], graphics: ["图形学前沿最后跟进：本周重要论文"], physics: ["前沿跟进：物理仿真本周重要进展"], ml: ["前沿跟进：3D大模型/视频生成本周进展"] },
      { math: ["周日复盘：3D生成岗模拟反馈"], challenge: ["周日复盘：引擎岗模拟反馈"], graphics: ["周日复盘：系统设计练习反馈"], physics: ["周日复盘：物理仿真专项反馈"], ml: ["周日复盘：ML专项模拟反馈"] }
    ]
  },
  {
    week: "W26", date: "11.5-11.11", stage: 4,
    days: [
      { math: ["最终调整：根据模拟面试反馈最后补强数学短板"], challenge: ["五挑战话术最后打磨：每个挑战3分钟版本流畅自然"], graphics: ["图形学+引擎八股最后过一遍：确保任何基础问题不假思索"], physics: ["物理仿真八股最后过一遍：碰撞/刚体/布料/流体全覆盖"], ml: ["ML八股最后过一遍+论文最后复习：确保流畅回答"] },
      { math: ["公式保持：每天选2-3个核心公式快速过"], challenge: ["五挑战快速回顾：每天全部过一遍（约30分钟）"], graphics: ["快速回顾：渲染管线/BRDF/阴影/抗锯齿/延迟渲染核心概念"], physics: ["快速回顾：物理引擎架构/约束求解/碰撞检测核心概念"], ml: ["前沿保持：快速浏览3D生成/视频生成本周进展"] },
      { math: ["状态调整：不学习新内容", "巩固已掌握知识"], challenge: ["前沿保持：快速浏览本周arXiv重要论文标题"], graphics: ["前沿保持：快速浏览图形学本周重要进展"], physics: ["前沿保持：快速浏览物理仿真本周重要进展"], ml: ["前沿保持：快速浏览3D大模型/视频生成本周进展"] },
      { math: ["休息与调整：适当放松", "调整面试状态"], challenge: ["状态调整：不学习新内容", "巩固已有知识"], graphics: ["状态调整：不学习新内容", "巩固已有知识"], physics: ["状态调整：不学习新内容", "巩固已有知识"], ml: ["状态调整：不学习新内容", "巩固已有知识"] },
      { math: ["Mock Interview：最后两次全真模拟"], challenge: ["Mock Interview：最后模拟+反馈调整"], graphics: ["Mock Interview：最后模拟+反馈"], physics: ["Mock Interview：最后模拟+反馈"], ml: ["Mock Interview：最后模拟+反馈"] },
      { math: ["Mock Interview：状态调整与信心建立"], challenge: ["面试准备：确认面试时间/地点/形式", "准备材料"], graphics: ["面试准备：整理图形学相关知识卡片"], physics: ["面试准备：整理物理仿真知识卡片"], ml: ["作息调整：保持规律作息", "面试前最佳状态"] },
      { math: ["周日复盘：最终准备完成", "迎接面试"], challenge: ["周日复盘：全部准备就绪"], graphics: ["周日复盘：图形学准备完成"], physics: ["周日复盘：物理仿真准备完成"], ml: ["周日复盘：ML准备完成", "全部就绪"] }
    ]
  },
];

export function getWeekById(weekId: string): WeekPlan | undefined {
  return WEEKS_DATA.find((w) => w.week === weekId);
}

export function getStageForWeek(weekId: string): number {
  const week = getWeekById(weekId);
  return week?.stage ?? 1;
}
