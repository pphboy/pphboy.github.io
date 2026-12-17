# Spec Delta

## MODIFIED Requirements

### Requirement: Interactive task execution simulation
中英文首页看板 SHALL 提供明确标注的本地模拟任务、任务状态、示例角色、单调递增的执行计时与进度、示例验证输出。访客可启动、重置和重复模拟。示例任务使用可选的合并前人工验收策略。模拟 MUST NOT 调用模型、访问项目工作区或实际执行命令。

#### Scenario: Simulate a successful run
- **WHEN** 访客在等待状态点击 Simulate run
- **THEN** 同一示例任务从 Queued 进入 In progress，按顺序呈现工作区准备、实施、示例类型检查、测试和行为验证，再以候选版本 v1 进入 In review
- **AND** 待审核显示示例检查已通过但未合并；停住等待，计时与进度不推进，也不自动进入 Completed
- **AND** 只有访客激活模拟验收通过按钮，才展示模拟 Git 整合与整合后复验，随后进入 Completed、8 / 8；所有日志与完成证据清楚标注为示例或模拟

#### Scenario: Replay and reset
- **WHEN** 模拟正在运行、待审核、模拟合并复验中或已完成时访客点击 Reset；或完成后点击 Run again
- **THEN** 重置恢复等待状态、初始进度、计时与日志；重跑从新一轮状态开始，不残留旧计时器、旧审核状态或重复任务

#### Scenario: Read the four lanes and operate by keyboard
- **WHEN** 访客浏览任一语言首页的模拟看板
- **THEN** 桌面按待开始、进行中、待审核、已完成展示四列；手机保留四个状态标题，只展开有任务的一列
- **AND** 状态不只依赖颜色；模拟运行、验收和重置可用键盘操作，无关键裁切或横向越界
