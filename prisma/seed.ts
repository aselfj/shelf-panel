import { PrismaClient } from '../src/generated/prisma'

const prisma = new PrismaClient()

interface DepartmentData {
  name: string;
  code: string;
  description?: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

interface WorkstationData {
  code: string;
  floor?: string;
  area?: string;
  departmentCode?: string;
}

interface EmployeeData {
  employeeNo: string;
  fullName: string;
  email?: string;
  phone?: string;
  position?: string;
  departmentCode?: string;
  workstationCode?: string;
}

interface ComputerData {
  assetTag: string;
  serialNo?: string;
  manufacturer?: string;
  model?: string;
  hostname?: string;
  osName?: string;
  osVersion?: string;
  cpu?: string;
  ramGB?: number;
  storageGB?: number;
  assigneeEmployeeNo?: string;
  workstationCode?: string;
  departmentCode?: string;
}

interface MonitorData {
  assetTag: string;
  serialNo?: string;
  manufacturer?: string;
  model?: string;
  sizeInch?: number;
  resolution?: string;
  monitorType?: string;
  assigneeEmployeeNo?: string;
  workstationCode?: string;
  departmentCode?: string;
  computerAssetTag?: string;
}

// =================== 基础数据定义 ===================

// 部门数据 - 企业组织架构
const departments: DepartmentData[] = [
  { name: '总经办', code: 'CEO', description: '公司管理层', x: 300, y: 50, width: 150, height: 80 },
  { name: 'Boss办公室', code: 'BOSS', description: 'Boss办公室', x: 480, y: 50, width: 120, height: 80 },
  { name: '人事部', code: 'HR', description: '人力资源管理', x: 100, y: 180, width: 140, height: 80 },
  { name: '财务部', code: 'FIN', description: '财务管理', x: 280, y: 180, width: 120, height: 80 },
  { name: 'IT部', code: 'IT', description: '信息技术', x: 440, y: 180, width: 120, height: 80 },
  { name: '市场部', code: 'MKT', description: '市场营销', x: 60, y: 300, width: 120, height: 80 },
  { name: '市场部-中国组', code: 'MKT_CN', description: '市场部中国组', x: 200, y: 300, width: 140, height: 80 },
  { name: '客服部', code: 'CS', description: '客户服务', x: 360, y: 300, width: 120, height: 80 },
  { name: '采购部', code: 'PCH', description: '采购管理', x: 500, y: 300, width: 120, height: 80 },
  { name: '运维部', code: 'OPS', description: '运维管理', x: 60, y: 420, width: 120, height: 80 },
  { name: '产品部', code: 'PRD', description: '产品管理', x: 200, y: 420, width: 120, height: 80 },
  { name: '设计部', code: 'DES', description: '设计创意', x: 340, y: 420, width: 120, height: 80 },
  { name: '质检部', code: 'QC', description: '质量检测', x: 480, y: 420, width: 120, height: 80 },
  { name: '餐厅', code: 'REST', description: '员工餐厅', x: 60, y: 540, width: 120, height: 80 },
  { name: '仓管部', code: 'WH', description: '仓储管理', x: 200, y: 540, width: 120, height: 80 },
  { name: '物流部', code: 'LOG', description: '物流配送', x: 340, y: 540, width: 120, height: 80 },
  { name: '台账组', code: 'ACC', description: '台账管理', x: 480, y: 540, width: 120, height: 80 }
];

// 工位数据 - 分布在不同楼层
const workstations: WorkstationData[] = [
  // 总经办
  { code: 'CEO-001', floor: '18F', area: 'Executive', departmentCode: 'CEO' },
  { code: 'CEO-002', floor: '18F', area: 'Executive', departmentCode: 'CEO' },
  
  // Boss办公室
  { code: 'BOSS-001', floor: '19F', area: 'Boss', departmentCode: 'BOSS' },
  
  // 人事部
  { code: 'HR-001', floor: '5F', area: 'North', departmentCode: 'HR' },
  { code: 'HR-002', floor: '5F', area: 'North', departmentCode: 'HR' },
  
  // 财务部
  { code: 'FIN-001', floor: '6F', area: 'South', departmentCode: 'FIN' },
  { code: 'FIN-002', floor: '6F', area: 'South', departmentCode: 'FIN' },
  
  // IT部
  { code: 'IT-001', floor: '7F', area: 'Tech', departmentCode: 'IT' },
  { code: 'IT-002', floor: '7F', area: 'Tech', departmentCode: 'IT' },
  { code: 'IT-003', floor: '7F', area: 'Tech', departmentCode: 'IT' },
  { code: 'IT-004', floor: '7F', area: 'Tech', departmentCode: 'IT' },
  { code: 'IT-005', floor: '7F', area: 'Tech', departmentCode: 'IT' },
  
  // 市场部
  { code: 'MKT-001', floor: '3F', area: 'West', departmentCode: 'MKT' },
  { code: 'MKT-002', floor: '3F', area: 'West', departmentCode: 'MKT' },
  { code: 'MKT-003', floor: '3F', area: 'West', departmentCode: 'MKT' },
  { code: 'MKT-004', floor: '3F', area: 'West', departmentCode: 'MKT' },
  { code: 'MKT-005', floor: '3F', area: 'West', departmentCode: 'MKT' },
  
  // 市场部-中国组
  { code: 'MKT_CN-001', floor: '3F', area: 'China', departmentCode: 'MKT_CN' },
  { code: 'MKT_CN-002', floor: '3F', area: 'China', departmentCode: 'MKT_CN' },
  { code: 'MKT_CN-003', floor: '3F', area: 'China', departmentCode: 'MKT_CN' },
  { code: 'MKT_CN-004', floor: '3F', area: 'China', departmentCode: 'MKT_CN' },
  
  // 客服部
  { code: 'CS-001', floor: '2F', area: 'East', departmentCode: 'CS' },
  { code: 'CS-002', floor: '2F', area: 'East', departmentCode: 'CS' },
  { code: 'CS-003', floor: '2F', area: 'East', departmentCode: 'CS' },
  { code: 'CS-004', floor: '2F', area: 'East', departmentCode: 'CS' },
  { code: 'CS-005', floor: '2F', area: 'East', departmentCode: 'CS' },
  { code: 'CS-006', floor: '2F', area: 'East', departmentCode: 'CS' },
  { code: 'CS-007', floor: '2F', area: 'East', departmentCode: 'CS' },
  { code: 'CS-008', floor: '2F', area: 'East', departmentCode: 'CS' },
  
  // 采购部
  { code: 'PCH-001', floor: '4F', area: 'Center', departmentCode: 'PCH' },
  { code: 'PCH-002', floor: '4F', area: 'Center', departmentCode: 'PCH' },
  { code: 'PCH-003', floor: '4F', area: 'Center', departmentCode: 'PCH' },
  { code: 'PCH-004', floor: '4F', area: 'Center', departmentCode: 'PCH' },
  { code: 'PCH-005', floor: '4F', area: 'Center', departmentCode: 'PCH' },
  { code: 'PCH-006', floor: '4F', area: 'Center', departmentCode: 'PCH' },
  { code: 'PCH-007', floor: '4F', area: 'Center', departmentCode: 'PCH' },
  { code: 'PCH-008', floor: '4F', area: 'Center', departmentCode: 'PCH' },
  
  // 餐厅
  { code: 'REST-001', floor: 'B1F', area: 'Restaurant', departmentCode: 'REST' },
  { code: 'REST-002', floor: 'B1F', area: 'Restaurant', departmentCode: 'REST' },
  { code: 'REST-003', floor: 'B1F', area: 'Restaurant', departmentCode: 'REST' },
  
  // 运维部
  { code: 'OPS-001', floor: '8F', area: 'Operations', departmentCode: 'OPS' },
  { code: 'OPS-002', floor: '8F', area: 'Operations', departmentCode: 'OPS' },
  { code: 'OPS-003', floor: '8F', area: 'Operations', departmentCode: 'OPS' },
  { code: 'OPS-004', floor: '8F', area: 'Operations', departmentCode: 'OPS' },
  { code: 'OPS-005', floor: '8F', area: 'Operations', departmentCode: 'OPS' },
  { code: 'OPS-006', floor: '8F', area: 'Operations', departmentCode: 'OPS' },
  { code: 'OPS-007', floor: '8F', area: 'Operations', departmentCode: 'OPS' },
  { code: 'OPS-008', floor: '8F', area: 'Operations', departmentCode: 'OPS' },
  { code: 'OPS-009', floor: '8F', area: 'Operations', departmentCode: 'OPS' },
  
  // 产品部
  { code: 'PRD-001', floor: '9F', area: 'Product', departmentCode: 'PRD' },
  { code: 'PRD-002', floor: '9F', area: 'Product', departmentCode: 'PRD' },
  
  // 设计部
  { code: 'DES-001', floor: '10F', area: 'Creative', departmentCode: 'DES' },
  { code: 'DES-002', floor: '10F', area: 'Creative', departmentCode: 'DES' },
  
  // 质检部
  { code: 'QC-001', floor: '11F', area: 'Quality', departmentCode: 'QC' },
  { code: 'QC-002', floor: '11F', area: 'Quality', departmentCode: 'QC' },
  { code: 'QC-003', floor: '11F', area: 'Quality', departmentCode: 'QC' },
  { code: 'QC-004', floor: '11F', area: 'Quality', departmentCode: 'QC' },
  
  // 仓管部
  { code: 'WH-001', floor: '1F', area: 'Warehouse', departmentCode: 'WH' },
  { code: 'WH-002', floor: '1F', area: 'Warehouse', departmentCode: 'WH' },
  { code: 'WH-003', floor: '1F', area: 'Warehouse', departmentCode: 'WH' },
  
  // 物流部
  { code: 'LOG-001', floor: '1F', area: 'Logistics', departmentCode: 'LOG' },
  { code: 'LOG-002', floor: '1F', area: 'Logistics', departmentCode: 'LOG' },
  { code: 'LOG-003', floor: '1F', area: 'Logistics', departmentCode: 'LOG' },
  
  // 台账组
  { code: 'ACC-001', floor: '12F', area: 'Accounting', departmentCode: 'ACC' },
  { code: 'ACC-002', floor: '12F', area: 'Accounting', departmentCode: 'ACC' }
];

// 员工数据 - 根据用户提供的最新部门人员关系更新
const employees: EmployeeData[] = [
  // 总经办
  { employeeNo: 'E001', fullName: '张玮琳', email: 'zhang.weilin@company.com', phone: '13800001001', position: '总经理', departmentCode: 'CEO', workstationCode: 'CEO-001' },

  // Boss办公室
  { employeeNo: 'E002', fullName: '吕总专用', email: 'boss@company.com', phone: '13800001002', position: 'Boss', departmentCode: 'BOSS', workstationCode: 'BOSS-001' },

  // 人事部
  { employeeNo: 'E101', fullName: '徐颖璐', email: 'xu.yinglu@company.com', phone: '13800001101', position: 'HR专员', departmentCode: 'HR', workstationCode: 'HR-001' },
  { employeeNo: 'E102', fullName: '方英方', email: 'fang.yingfang@company.com', phone: '13800001102', position: 'HR专员', departmentCode: 'HR', workstationCode: 'HR-002' },

  // 客服部
  { employeeNo: 'E201', fullName: '徐慧荟', email: 'xu.huihui@company.com', phone: '13800001201', position: '客服专员', departmentCode: 'CS', workstationCode: 'CS-001' },
  { employeeNo: 'E202', fullName: '徐迎香', email: 'xu.yingxiang@company.com', phone: '13800001202', position: '客服专员', departmentCode: 'CS', workstationCode: 'CS-002' },
  { employeeNo: 'E203', fullName: '黎村', email: 'li.cun@company.com', phone: '13800001203', position: '客服专员', departmentCode: 'CS', workstationCode: 'CS-003' },
  { employeeNo: 'E204', fullName: '尹珍妮', email: 'yin.zhenni@company.com', phone: '13800001204', position: '客服专员', departmentCode: 'CS', workstationCode: 'CS-004' },
  { employeeNo: 'E205', fullName: '客服闲置', email: 'cs.spare@company.com', phone: '13800001205', position: '客服专员', departmentCode: 'CS', workstationCode: 'CS-005' },
  { employeeNo: 'E206', fullName: '高博', email: 'gao.bo@company.com', phone: '13800001206', position: '客服专员', departmentCode: 'CS', workstationCode: 'CS-006' },
  { employeeNo: 'E207', fullName: '黄丽芬', email: 'huang.lifen@company.com', phone: '13800001207', position: '客服专员', departmentCode: 'CS', workstationCode: 'CS-007' },
  { employeeNo: 'E208', fullName: '陈紫恒', email: 'chen.ziheng@company.com', phone: '13800001208', position: '客服专员', departmentCode: 'CS', workstationCode: 'CS-008' },

  // 市场部
  { employeeNo: 'E301', fullName: 'Nikita', email: 'nikita@company.com', phone: '13800001301', position: '市场总监', departmentCode: 'MKT', workstationCode: 'MKT-001' },
  { employeeNo: 'E302', fullName: 'Benjamin', email: 'benjamin@company.com', phone: '13800001302', position: '市场专员', departmentCode: 'MKT', workstationCode: 'MKT-002' },
  { employeeNo: 'E303', fullName: 'Barbara', email: 'barbara@company.com', phone: '13800001303', position: '市场专员', departmentCode: 'MKT', workstationCode: 'MKT-003' },
  { employeeNo: 'E304', fullName: 'Stephanie', email: 'stephanie@company.com', phone: '13800001304', position: '海外市场', departmentCode: 'MKT', workstationCode: 'MKT-004' },
  { employeeNo: 'E305', fullName: 'Maelys', email: 'maelys@company.com', phone: '13800001305', position: '市场专员', departmentCode: 'MKT', workstationCode: 'MKT-005' },

  // IT部
  { employeeNo: 'E401', fullName: '公用', email: 'public@company.com', phone: '13800001401', position: 'IT设备', departmentCode: 'IT', workstationCode: 'IT-001' },
  { employeeNo: 'E402', fullName: '任凯凯', email: 'ren.kaikai@company.com', phone: '13800001402', position: 'IT工程师', departmentCode: 'IT', workstationCode: 'IT-002' },
  { employeeNo: 'E403', fullName: '江旗', email: 'jiang.qi@company.com', phone: '13800001403', position: '系统管理员', departmentCode: 'IT', workstationCode: 'IT-003' },
  { employeeNo: 'E404', fullName: '何俊东', email: 'he.jundong@company.com', phone: '13800001404', position: '网络工程师', departmentCode: 'IT', workstationCode: 'IT-004' },
  { employeeNo: 'E405', fullName: '阮剑锋', email: 'ruan.jianfeng@company.com', phone: '13800001405', position: 'IT工程师', departmentCode: 'IT', workstationCode: 'IT-005' },
  { employeeNo: 'E406', fullName: '王一', email: 'wang.yi@company.com', phone: '13800001406', position: '数据分析师', departmentCode: 'IT' },
  { employeeNo: 'E407', fullName: '闲置', email: 'spare.it@company.com', phone: '13800001407', position: 'IT设备', departmentCode: 'IT' },

  // 采购部
  { employeeNo: 'E501', fullName: '宁露', email: 'ning.lu@company.com', phone: '13800001501', position: '采购专员', departmentCode: 'PCH', workstationCode: 'PCH-001' },
  { employeeNo: 'E502', fullName: '金京', email: 'jin.jing@company.com', phone: '13800001502', position: '采购专员', departmentCode: 'PCH', workstationCode: 'PCH-002' },
  { employeeNo: 'E503', fullName: '刘纯', email: 'liu.chun@company.com', phone: '13800001503', position: '采购专员', departmentCode: 'PCH', workstationCode: 'PCH-003' },
  { employeeNo: 'E504', fullName: '夏治中', email: 'xia.zhizhong@company.com', phone: '13800001504', position: '采购专员', departmentCode: 'PCH', workstationCode: 'PCH-004' },
  { employeeNo: 'E505', fullName: '蒋玉君', email: 'jiang.yujun@company.com', phone: '13800001505', position: '采购专员', departmentCode: 'PCH', workstationCode: 'PCH-005' },
  { employeeNo: 'E506', fullName: '虞爱平', email: 'yu.aiping@company.com', phone: '13800001506', position: '采购专员', departmentCode: 'PCH', workstationCode: 'PCH-006' },
  { employeeNo: 'E507', fullName: '刘珍', email: 'liu.zhen@company.com', phone: '13800001507', position: '采购专员', departmentCode: 'PCH', workstationCode: 'PCH-007' },
  { employeeNo: 'E508', fullName: '刘晓兰', email: 'liu.xiaolan@company.com', phone: '13800001508', position: '采购专员', departmentCode: 'PCH', workstationCode: 'PCH-008' },
  { employeeNo: 'E509', fullName: '标签打印专用', email: 'label.print@company.com', phone: '13800001509', position: '标签打印', departmentCode: 'PCH' },
  { employeeNo: 'E510', fullName: '采购值班用', email: 'purchase.duty@company.com', phone: '13800001510', position: '采购值班', departmentCode: 'PCH' },

  // 餐厅
  { employeeNo: 'E601', fullName: '吕恩泽', email: 'lv.enze@company.com', phone: '13800001601', position: '厨师', departmentCode: 'REST', workstationCode: 'REST-001' },

  // 运维部
  { employeeNo: 'E701', fullName: '刘佳', email: 'liu.jia@company.com', phone: '13800001701', position: '运维工程师', departmentCode: 'OPS', workstationCode: 'OPS-001' },
  { employeeNo: 'E702', fullName: '王冲', email: 'wang.chong@company.com', phone: '13800001702', position: '运维工程师', departmentCode: 'OPS', workstationCode: 'OPS-002' },
  { employeeNo: 'E703', fullName: '柳梦琪', email: 'liu.mengqi@company.com', phone: '13800001703', position: '运维工程师', departmentCode: 'OPS', workstationCode: 'OPS-003' },
  { employeeNo: 'E704', fullName: '王丽', email: 'wang.li@company.com', phone: '13800001704', position: '运维工程师', departmentCode: 'OPS', workstationCode: 'OPS-004' },
  { employeeNo: 'E705', fullName: '彭林', email: 'peng.lin@company.com', phone: '13800001705', position: '运维工程师', departmentCode: 'OPS', workstationCode: 'OPS-005' },
  { employeeNo: 'E706', fullName: '李春霞', email: 'li.chunxia@company.com', phone: '13800001706', position: '运维工程师', departmentCode: 'OPS', workstationCode: 'OPS-006' },
  { employeeNo: 'E707', fullName: '黄春芳', email: 'huang.chunfang@company.com', phone: '13800001707', position: '运维工程师', departmentCode: 'OPS', workstationCode: 'OPS-007' },
  { employeeNo: 'E708', fullName: '张丹', email: 'zhang.dan@company.com', phone: '13800001708', position: '运维工程师', departmentCode: 'OPS', workstationCode: 'OPS-008' },
  { employeeNo: 'E709', fullName: '运维闲置', email: 'ops.spare@company.com', phone: '13800001709', position: '运维工程师', departmentCode: 'OPS', workstationCode: 'OPS-009' },

  // 产品部
  { employeeNo: 'E801', fullName: '周家硕', email: 'zhou.jiashuo@company.com', phone: '13800001801', position: '产品经理', departmentCode: 'PRD', workstationCode: 'PRD-001' },
  { employeeNo: 'E802', fullName: 'COCO', email: 'coco@company.com', phone: '13800001802', position: '产品经理', departmentCode: 'PRD', workstationCode: 'PRD-002' },

  // 设计部
  { employeeNo: 'E901', fullName: '李钊', email: 'li.zhao@company.com', phone: '13800001901', position: '设计师', departmentCode: 'DES', workstationCode: 'DES-001' },
  { employeeNo: 'E902', fullName: '郭瑞', email: 'guo.rui@company.com', phone: '13800001902', position: '设计师', departmentCode: 'DES', workstationCode: 'DES-002' },

  // 市场部-中国组
  { employeeNo: 'E1001', fullName: '市场闲置', email: 'market.spare@company.com', phone: '13800002001', position: '市场专员', departmentCode: 'MKT_CN', workstationCode: 'MKT_CN-001' },
  { employeeNo: 'E1002', fullName: '徐欣胜', email: 'xu.xinsheng@company.com', phone: '13800002002', position: '中国区经理', departmentCode: 'MKT_CN', workstationCode: 'MKT_CN-002' },
  { employeeNo: 'E1003', fullName: '肖翠', email: 'xiao.cui@company.com', phone: '13800002003', position: '市场专员', departmentCode: 'MKT_CN', workstationCode: 'MKT_CN-003' },
  { employeeNo: 'E1004', fullName: '戴传蓉', email: 'dai.chuanrong@company.com', phone: '13800002004', position: '市场专员', departmentCode: 'MKT_CN', workstationCode: 'MKT_CN-004' },

  // 质检部
  { employeeNo: 'E1101', fullName: '姚玉娟', email: 'yao.yujuan@company.com', phone: '13800002101', position: '质检员', departmentCode: 'QC', workstationCode: 'QC-001' },
  { employeeNo: 'E1102', fullName: '张露', email: 'zhang.lu@company.com', phone: '13800002102', position: '质检员', departmentCode: 'QC', workstationCode: 'QC-002' },

  // 财务部
  { employeeNo: 'E1201', fullName: '张春雪', email: 'zhang.chunxue@company.com', phone: '13800002201', position: '财务专员', departmentCode: 'FIN', workstationCode: 'FIN-001' },
  { employeeNo: 'E1202', fullName: '王晨婷', email: 'wang.chenting@company.com', phone: '13800002202', position: '财务专员', departmentCode: 'FIN', workstationCode: 'FIN-002' },
  { employeeNo: 'E1203', fullName: '代佳', email: 'dai.jia@company.com', phone: '13800002203', position: '财务专员', departmentCode: 'FIN' },
  { employeeNo: 'E1204', fullName: '财务闲置', email: 'fin.spare@company.com', phone: '13800002204', position: '财务专员', departmentCode: 'FIN' },
  { employeeNo: 'E1205', fullName: '高琦', email: 'gao.qi@company.com', phone: '13800002205', position: '财务专员', departmentCode: 'FIN' },

  // 仓管部
  { employeeNo: 'E1301', fullName: '监控专用', email: 'monitor@company.com', phone: '13800002301', position: '监控设备', departmentCode: 'WH', workstationCode: 'WH-001' },
  { employeeNo: 'E1302', fullName: '陈继', email: 'chen.ji@company.com', phone: '13800002302', position: '仓管员', departmentCode: 'WH', workstationCode: 'WH-002' },
  { employeeNo: 'E1303', fullName: '龚震', email: 'gong.zhen@company.com', phone: '13800002303', position: '仓管员', departmentCode: 'WH', workstationCode: 'WH-003' },
  { employeeNo: 'E1304', fullName: '杨善良', email: 'yang.shanliang@company.com', phone: '13800002304', position: '仓管员', departmentCode: 'WH' },
  { employeeNo: 'E1305', fullName: '毕康', email: 'bi.kang@company.com', phone: '13800002305', position: '仓管员', departmentCode: 'WH' },
  { employeeNo: 'E1306', fullName: '果蔬专用', email: 'fruit.veg@company.com', phone: '13800002306', position: '果蔬仓管', departmentCode: 'WH' },
  { employeeNo: 'E1307', fullName: '常温专用', email: 'normal.temp@company.com', phone: '13800002307', position: '常温仓管', departmentCode: 'WH' },

  // 物流部
  { employeeNo: 'E1401', fullName: '物流公用', email: 'logistics.public@company.com', phone: '13800002401', position: '物流设备', departmentCode: 'LOG', workstationCode: 'LOG-001' },
  { employeeNo: 'E1402', fullName: '周国李', email: 'zhou.guoli@company.com', phone: '13800002402', position: '物流专员', departmentCode: 'LOG', workstationCode: 'LOG-002' },
  { employeeNo: 'E1403', fullName: '吴三双', email: 'wu.sanshuang@company.com', phone: '13800002403', position: '物流专员', departmentCode: 'LOG', workstationCode: 'LOG-003' },

  // 台账组
  { employeeNo: 'E1501', fullName: '马飞辉', email: 'ma.feihui@company.com', phone: '13800002501', position: '台账专员', departmentCode: 'ACC', workstationCode: 'ACC-001' }
];

// 计算机设备数据 - 基于用户提供的最新资产数据更新
const computers: ComputerData[] = [
  // 人事部设备
  { assetTag: 'YP-PC-20231031', serialNo: 'SN231031', manufacturer: 'Dell', model: 'Desktop', hostname: 'HR-001-PC', cpu: 'Intel i5-10400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E101', workstationCode: 'HR-001', departmentCode: 'HR' },
  { assetTag: 'YP-PC-20231064', serialNo: 'SN231064', manufacturer: 'HP', model: 'All-in-One', hostname: 'HR-001-AIO', cpu: 'Intel i5-10400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E101', workstationCode: 'HR-001', departmentCode: 'HR' },
  { assetTag: 'YP-LP-2023021', serialNo: 'SN232021', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'HR-002-LP', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E102', workstationCode: 'HR-002', departmentCode: 'HR' },
  
  // 客服部设备
  { assetTag: 'YP-PC-20231004', serialNo: 'SN231004', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'CS-001-PC', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E201', workstationCode: 'CS-001', departmentCode: 'CS' },
  { assetTag: 'YP-PC-20231008', serialNo: 'SN231008', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'CS-002-PC', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E202', workstationCode: 'CS-002', departmentCode: 'CS' },
  { assetTag: 'YP-PC-20231011', serialNo: 'SN231011', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'CS-003-PC', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E203', workstationCode: 'CS-003', departmentCode: 'CS' },
  { assetTag: 'YP-LP-20232017', serialNo: 'SN232017', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'CS-004-LP', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E204', workstationCode: 'CS-004', departmentCode: 'CS' },
  { assetTag: 'YP-PC-20231005', serialNo: 'SN231005', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'CS-005-PC', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E205', workstationCode: 'CS-005', departmentCode: 'CS' },
  { assetTag: 'YP-PC-20231009', serialNo: 'SN231009', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'CS-006-PC', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E206', workstationCode: 'CS-006', departmentCode: 'CS' },
  { assetTag: 'YP-PC-20231003', serialNo: 'SN231003', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'CS-007-PC', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E207', workstationCode: 'CS-007', departmentCode: 'CS' },
  { assetTag: 'YP-PC-20231007', serialNo: 'SN231007', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'CS-008-PC', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E208', workstationCode: 'CS-008', departmentCode: 'CS' },
  
  // 市场部设备
  { assetTag: 'YP-PC-20231046', serialNo: 'SN231046', manufacturer: 'HP', model: 'EliteDesk 800', hostname: 'MKT-001-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E301', workstationCode: 'MKT-001', departmentCode: 'MKT' },
  { assetTag: 'YP-PC-20231041', serialNo: 'SN231041', manufacturer: 'HP', model: 'EliteDesk 800', hostname: 'MKT-002-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E302', workstationCode: 'MKT-002', departmentCode: 'MKT' },
  { assetTag: 'YP-PC-20241001', serialNo: 'SN241001', manufacturer: 'HP', model: 'EliteDesk 800', hostname: 'MKT-003-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E303', workstationCode: 'MKT-003', departmentCode: 'MKT' },
  { assetTag: 'YP-PC-20231042', serialNo: 'SN231042', manufacturer: 'HP', model: 'EliteDesk 800', hostname: 'MKT-004-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E304', workstationCode: 'MKT-004', departmentCode: 'MKT' },
  { assetTag: 'YP-PC-20241003', serialNo: 'SN241003', manufacturer: 'Lenovo', model: 'ThinkCentre M720', hostname: 'MKT-005-PC', cpu: 'Intel i5-9400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E305', workstationCode: 'MKT-005', departmentCode: 'MKT' },
  
  // IT部设备
  { assetTag: 'YP-PC-20231013', serialNo: 'SN231013', manufacturer: 'Dell', model: 'Precision 3650', hostname: 'IT-001-PC', cpu: 'Intel i7-11700K', ramGB: 32, storageGB: 1024, assigneeEmployeeNo: 'E401', workstationCode: 'IT-001', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231017', serialNo: 'SN231017', manufacturer: 'Dell', model: 'Precision 3650', hostname: 'IT-001-PC2', cpu: 'Intel i7-11700K', ramGB: 32, storageGB: 1024, assigneeEmployeeNo: 'E401', workstationCode: 'IT-001', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231020', serialNo: 'SN231020', manufacturer: 'Dell', model: 'Precision 3650', hostname: 'IT-001-PC3', cpu: 'Intel i7-11700K', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E401', workstationCode: 'IT-001', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231001', serialNo: 'SN231001', manufacturer: 'Dell', model: 'Precision 3650', hostname: 'IT-002-PC', cpu: 'Intel i7-11700K', ramGB: 32, storageGB: 1024, assigneeEmployeeNo: 'E402', workstationCode: 'IT-002', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231012', serialNo: 'SN231012', manufacturer: 'Dell', model: 'Precision 3650', hostname: 'IT-003-PC', cpu: 'Intel i7-11700K', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E403', workstationCode: 'IT-003', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231083', serialNo: 'SN231083', manufacturer: 'Dell', model: 'Precision 3650', hostname: 'IT-004-PC', cpu: 'Intel i7-11700K', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E404', workstationCode: 'IT-004', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231019', serialNo: 'SN231019', manufacturer: 'Dell', model: 'Precision 3650', hostname: 'IT-005-PC', cpu: 'Intel i5-11400', ramGB: 16, storageGB: 256, assigneeEmployeeNo: 'E405', workstationCode: 'IT-005', departmentCode: 'IT' },
  { assetTag: 'YP-LP-2023027', serialNo: 'SN232027', manufacturer: 'Lenovo', model: 'ThinkPad P15', hostname: 'IT-DATA-LP', cpu: 'Intel i7-10850H', ramGB: 32, storageGB: 1024, assigneeEmployeeNo: 'E406', departmentCode: 'IT' },
  
  // 采购部设备
  { assetTag: 'YP-PC-20231054', serialNo: 'SN231054', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'PCH-001-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E501', workstationCode: 'PCH-001', departmentCode: 'PCH' },
  { assetTag: 'YP-LP-2023001', serialNo: 'SN232001', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'PCH-002-LP', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E502', workstationCode: 'PCH-002', departmentCode: 'PCH' },
  { assetTag: 'YP-PC-20231063', serialNo: 'SN231063', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'PCH-003-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E503', workstationCode: 'PCH-003', departmentCode: 'PCH' },
  { assetTag: 'YP-PC-20231052', serialNo: 'SN231052', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'PCH-004-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E504', workstationCode: 'PCH-004', departmentCode: 'PCH' },
  { assetTag: 'YP-PC-20251001', serialNo: 'SN251001', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'PCH-005-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E505', workstationCode: 'PCH-005', departmentCode: 'PCH' },
  { assetTag: 'YP-PC-20231051', serialNo: 'SN231051', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'PCH-006-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E506', workstationCode: 'PCH-006', departmentCode: 'PCH' },
  { assetTag: 'YP-PC-20231049', serialNo: 'SN231049', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'PCH-007-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E507', workstationCode: 'PCH-007', departmentCode: 'PCH' },
  { assetTag: 'YP-PC-20231002', serialNo: 'SN231002', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'PCH-008-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E508', workstationCode: 'PCH-008', departmentCode: 'PCH' },
  { assetTag: 'YP-PC-20231045', serialNo: 'SN231045', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'PCH-LABEL-PC', cpu: 'Intel i3-9100', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E509', departmentCode: 'PCH' },
  { assetTag: 'YP-PC-20231076', serialNo: 'SN231076', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'PCH-DUTY-PC', cpu: 'Intel i3-9100', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E510', departmentCode: 'PCH' },
  
  // 总经办设备
  { assetTag: 'YP-LP-2023028', serialNo: 'SN232028', manufacturer: 'Lenovo', model: 'ThinkPad X1 Carbon', hostname: 'CEO-001-LP', cpu: 'Intel i7-11700', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E001', workstationCode: 'CEO-001', departmentCode: 'CEO' },
  { assetTag: 'YP-PC-20231015', serialNo: 'SN231015', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'CEO-001-PC', cpu: 'Intel i7-11700', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E001', workstationCode: 'CEO-001', departmentCode: 'CEO' },
  
  // Boss办公室设备
  { assetTag: 'N/A', serialNo: 'N/A', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'BOSS-001-PC', cpu: 'Intel i7-11700', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E002', workstationCode: 'BOSS-001', departmentCode: 'BOSS' },
  
  // 餐厅设备
  { assetTag: 'YP-LP-2023002', serialNo: 'SN232002', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'REST-001-LP', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E601', workstationCode: 'REST-001', departmentCode: 'REST' },
  
  // 运维部设备
  { assetTag: 'YP-PC-20231058', serialNo: 'SN231058', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'OPS-001-PC', cpu: 'Intel i7-10700', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E701', workstationCode: 'OPS-001', departmentCode: 'OPS' },
  { assetTag: 'YP-PC-20231060', serialNo: 'SN231060', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'OPS-002-PC', cpu: 'Intel i7-10700', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E702', workstationCode: 'OPS-002', departmentCode: 'OPS' },
  { assetTag: 'YP-PC-20231059', serialNo: 'SN231059', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'OPS-003-PC', cpu: 'Intel i7-10700', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E703', workstationCode: 'OPS-003', departmentCode: 'OPS' },
  { assetTag: 'YP-PC-20231057', serialNo: 'SN231057', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'OPS-004-PC', cpu: 'Intel i7-10700', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E704', workstationCode: 'OPS-004', departmentCode: 'OPS' },
  { assetTag: 'YP-PC-20231035', serialNo: 'SN231035', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'OPS-005-PC', cpu: 'Intel i7-10700', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E705', workstationCode: 'OPS-005', departmentCode: 'OPS' },
  { assetTag: 'YP-PC-20231036', serialNo: 'SN231036', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'OPS-006-PC', cpu: 'Intel i7-10700', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E706', workstationCode: 'OPS-006', departmentCode: 'OPS' },
  { assetTag: 'YP-PC-20231032', serialNo: 'SN231032', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'OPS-007-PC', cpu: 'Intel i7-10700', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E707', workstationCode: 'OPS-007', departmentCode: 'OPS' },
  { assetTag: 'YP-PC-20231033', serialNo: 'SN231033', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'OPS-008-PC', cpu: 'Intel i7-10700', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E708', workstationCode: 'OPS-008', departmentCode: 'OPS' },
  { assetTag: 'YP-PC-20231074', serialNo: 'SN231074', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'OPS-009-PC', cpu: 'Intel i7-10700', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E709', workstationCode: 'OPS-009', departmentCode: 'OPS' },
  
  // 产品部设备
  { assetTag: 'YP-PC-20231050', serialNo: 'SN231050', manufacturer: 'Apple', model: 'iMac 24"', hostname: 'PRD-001-MAC', cpu: 'Apple M1', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E801', workstationCode: 'PRD-001', departmentCode: 'PRD' },
  { assetTag: 'YP-PC-20231039', serialNo: 'SN231039', manufacturer: 'Apple', model: 'iMac 24"', hostname: 'PRD-002-MAC', cpu: 'Apple M1', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E802', workstationCode: 'PRD-002', departmentCode: 'PRD' },
  
  // 设计部设备
  { assetTag: 'YP-PC-20231022', serialNo: 'SN231022', manufacturer: 'Apple', model: 'iMac 27"', hostname: 'DES-001-MAC', cpu: 'Intel i7-10700K', ramGB: 32, storageGB: 1024, assigneeEmployeeNo: 'E901', workstationCode: 'DES-001', departmentCode: 'DES' },
  { assetTag: 'YP-PC-20231029', serialNo: 'SN231029', manufacturer: 'Apple', model: 'iMac 24"', hostname: 'DES-001-MAC2', cpu: 'Apple M1', ramGB: 16, storageGB: 512, assigneeEmployeeNo: 'E901', workstationCode: 'DES-001', departmentCode: 'DES' },
  { assetTag: 'YP-LP-2023023', serialNo: 'SN232023', manufacturer: 'Apple', model: 'MacBook Pro 16"', hostname: 'DES-002-MBP', cpu: 'Apple M1 Pro', ramGB: 32, storageGB: 1024, assigneeEmployeeNo: 'E902', workstationCode: 'DES-002', departmentCode: 'DES' },
  { assetTag: 'YP-PC-20231021', serialNo: 'SN231021', manufacturer: 'Apple', model: 'iMac 27"', hostname: 'DES-002-MAC', cpu: 'Intel i7-10700K', ramGB: 32, storageGB: 1024, assigneeEmployeeNo: 'E902', workstationCode: 'DES-002', departmentCode: 'DES' },
  
  // 市场部-中国组设备
  { assetTag: 'YP-PC-20231026', serialNo: 'SN231026', manufacturer: 'HP', model: 'EliteDesk 800', hostname: 'MKT_CN-001-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1001', workstationCode: 'MKT_CN-001', departmentCode: 'MKT_CN' },
  { assetTag: 'YP-PC-20231043', serialNo: 'SN231043', manufacturer: 'HP', model: 'EliteDesk 800', hostname: 'MKT_CN-002-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1002', workstationCode: 'MKT_CN-002', departmentCode: 'MKT_CN' },
  { assetTag: 'YP-PC-20231034', serialNo: 'SN231034', manufacturer: 'HP', model: 'EliteDesk 800', hostname: 'MKT_CN-003-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1003', workstationCode: 'MKT_CN-003', departmentCode: 'MKT_CN' },
  { assetTag: 'YP-PC-20241002', serialNo: 'SN241002', manufacturer: 'HP', model: 'EliteDesk 800', hostname: 'MKT_CN-004-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1004', workstationCode: 'MKT_CN-004', departmentCode: 'MKT_CN' },
  
  // 质检部设备
  { assetTag: 'YP-PC-20231025', serialNo: 'SN231025', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'QC-001-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1101', workstationCode: 'QC-001', departmentCode: 'QC' },
  { assetTag: 'YP-PC-20231079', serialNo: 'SN231079', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'QC-001-PC2', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1101', workstationCode: 'QC-001', departmentCode: 'QC' },
  { assetTag: 'YP-LP-2023003', serialNo: 'SN232003', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'QC-002-LP', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1102', workstationCode: 'QC-002', departmentCode: 'QC' },
  
  // 财务部设备
  { assetTag: 'YP-LP-2023020', serialNo: 'SN232020', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'FIN-001-LP', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1201', workstationCode: 'FIN-001', departmentCode: 'FIN' },
  { assetTag: 'YP-PC-20231067', serialNo: 'SN231067', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'FIN-002-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1202', workstationCode: 'FIN-002', departmentCode: 'FIN' },
  { assetTag: 'YP-PC-20231068', serialNo: 'SN231068', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'FIN-SPARE-PC1', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1203', departmentCode: 'FIN' },
  { assetTag: 'YP-PC-20231065', serialNo: 'SN231065', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'FIN-SPARE-PC2', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1204', departmentCode: 'FIN' },
  { assetTag: 'YP-PC-20231069', serialNo: 'SN231069', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'FIN-SPARE-PC3', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1205', departmentCode: 'FIN' },
  { assetTag: 'YP-PC-20231066', serialNo: 'SN231066', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'FIN-SPARE-PC4', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1204', departmentCode: 'FIN' },
  { assetTag: 'YP-PC-20231070', serialNo: 'SN231070', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'FIN-SPARE-PC5', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1204', departmentCode: 'FIN' },
  
  // 仓管部设备
  { assetTag: 'YP-PC-20231081', serialNo: 'SN231081', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'WH-001-PC', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1301', workstationCode: 'WH-001', departmentCode: 'WH' },
  { assetTag: 'YP-PC-20231056', serialNo: 'SN231056', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'WH-002-PC', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1302', workstationCode: 'WH-002', departmentCode: 'WH' },
  { assetTag: 'YP-PC-20231077', serialNo: 'SN231077', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'WH-003-PC', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1303', workstationCode: 'WH-003', departmentCode: 'WH' },
  { assetTag: 'YP-PC-20231080', serialNo: 'SN231080', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'WH-SPARE-PC1', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1304', departmentCode: 'WH' },
  { assetTag: 'YP-PC-20231078', serialNo: 'SN231078', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'WH-SPARE-PC2', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1305', departmentCode: 'WH' },
  { assetTag: 'YP-PC-20231082', serialNo: 'SN231082', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'WH-FRUIT-PC', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1306', departmentCode: 'WH' },
  { assetTag: 'YP-PC-20231037', serialNo: 'SN231037', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'WH-NORMAL-PC', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1307', departmentCode: 'WH' },
  
  // 物流部设备
  { assetTag: 'YP-PC-20231071', serialNo: 'SN231071', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'LOG-001-PC', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1401', workstationCode: 'LOG-001', departmentCode: 'LOG' },
  { assetTag: 'YP-PC-20231072', serialNo: 'SN231072', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'LOG-002-PC', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1402', workstationCode: 'LOG-002', departmentCode: 'LOG' },
  { assetTag: 'YP-PC-20231073', serialNo: 'SN231073', manufacturer: 'Lenovo', model: 'ThinkCentre M720q', hostname: 'LOG-003-PC', cpu: 'Intel i3-9100T', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1403', workstationCode: 'LOG-003', departmentCode: 'LOG' },
  
  // 台账组设备
  { assetTag: 'YP-PC-20231006', serialNo: 'SN231006', manufacturer: 'HP', model: 'ProDesk 400', hostname: 'ACC-001-PC', cpu: 'Intel i5-10500', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E1501', workstationCode: 'ACC-001', departmentCode: 'ACC' },
  
  // IT部闲置设备
  { assetTag: 'YP-PC-20231018', serialNo: 'SN231018', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'IT-SPARE-PC01', cpu: 'Intel i5-10400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231055', serialNo: 'SN231055', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'IT-SPARE-PC02', cpu: 'Intel i5-10400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231048', serialNo: 'SN231048', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'IT-SPARE-PC03', cpu: 'Intel i5-10400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231053', serialNo: 'SN231053', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'IT-SPARE-PC04', cpu: 'Intel i5-10400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231014', serialNo: 'SN231014', manufacturer: 'HP', model: 'All-in-One 24"', hostname: 'IT-SPARE-AIO01', cpu: 'Intel i5-10400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231062', serialNo: 'SN231062', manufacturer: 'HP', model: 'All-in-One 24"', hostname: 'IT-SPARE-AIO02', cpu: 'Intel i5-10400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231075', serialNo: 'SN231075', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'IT-SPARE-PC05', cpu: 'Intel i5-10400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231016', serialNo: 'SN231016', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'IT-SPARE-PC06', cpu: 'Intel i5-10400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231023', serialNo: 'SN231023', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'IT-SPARE-PC07', cpu: 'Intel i5-10400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231044', serialNo: 'SN231044', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'IT-SPARE-PC08', cpu: 'Intel i5-10400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231040', serialNo: 'SN231040', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'IT-SPARE-PC09', cpu: 'Intel i5-10400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231047', serialNo: 'SN231047', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'IT-SPARE-PC10', cpu: 'Intel i5-10400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231024', serialNo: 'SN231024', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'IT-SPARE-PC11', cpu: 'Intel i5-10400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231027', serialNo: 'SN231027', manufacturer: 'Dell', model: 'OptiPlex 7090', hostname: 'IT-SPARE-PC12', cpu: 'Intel i5-10400', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231061', serialNo: 'SN231061', manufacturer: 'Apple', model: 'iMac 24"', hostname: 'IT-SPARE-IMAC01', cpu: 'Apple M1', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'YP-PC-20231028', serialNo: 'SN231028', manufacturer: 'Apple', model: 'iMac 24"', hostname: 'IT-SPARE-IMAC02', cpu: 'Apple M1', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'YP-LP-2023019', serialNo: 'SN232019', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'IT-SPARE-LP01', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'N/A', serialNo: 'N/A', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'IT-SPARE-LP02', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'N/A', serialNo: 'N/A', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'IT-SPARE-LP03', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'N/A', serialNo: 'N/A', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'IT-SPARE-LP04', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'N/A', serialNo: 'N/A', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'IT-SPARE-LP05', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'N/A', serialNo: 'N/A', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'IT-SPARE-LP06', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'N/A', serialNo: 'N/A', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'IT-SPARE-LP07', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'N/A', serialNo: 'N/A', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'IT-SPARE-LP08', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'N/A', serialNo: 'N/A', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'IT-SPARE-LP09', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'N/A', serialNo: 'N/A', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'IT-SPARE-LP10', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'N/A', serialNo: 'N/A', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'IT-SPARE-LP11', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' },
  { assetTag: 'N/A', serialNo: 'N/A', manufacturer: 'Lenovo', model: 'ThinkPad E14', hostname: 'IT-SPARE-LP12', cpu: 'Intel i5-10210U', ramGB: 8, storageGB: 256, assigneeEmployeeNo: 'E407', departmentCode: 'IT' }
];

// 显示器设备数据 - 基于用户提供的最新资产数据更新
const monitors: MonitorData[] = [
  // 人事部显示器
  { assetTag: 'YP-MO-20232060', serialNo: 'MO232060', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E101', workstationCode: 'HR-001', departmentCode: 'HR', computerAssetTag: 'YP-PC-20231031' },
  
  // 客服部显示器
  { assetTag: 'YP-MO-20232003', serialNo: 'MO232003', manufacturer: 'AOC', model: '24G2', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E201', workstationCode: 'CS-001', departmentCode: 'CS', computerAssetTag: 'YP-PC-20231004' },
  { assetTag: 'YP-MO-20232007', serialNo: 'MO232007', manufacturer: 'AOC', model: '24G2', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E202', workstationCode: 'CS-002', departmentCode: 'CS', computerAssetTag: 'YP-PC-20231008' },
  { assetTag: 'YP-MO-202320010', serialNo: 'MO232010', manufacturer: 'AOC', model: '24G2', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E203', workstationCode: 'CS-003', departmentCode: 'CS', computerAssetTag: 'YP-PC-20231011' },
  { assetTag: 'YP-MO-20232004', serialNo: 'MO232004', manufacturer: 'AOC', model: '24G2', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E205', workstationCode: 'CS-005', departmentCode: 'CS', computerAssetTag: 'YP-PC-20231005' },
  { assetTag: 'YP-MO-20232008', serialNo: 'MO232008', manufacturer: 'AOC', model: '24G2', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E206', workstationCode: 'CS-006', departmentCode: 'CS', computerAssetTag: 'YP-PC-20231009' },
  { assetTag: 'YP-MO-20232002', serialNo: 'MO232002', manufacturer: 'AOC', model: '24G2', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E207', workstationCode: 'CS-007', departmentCode: 'CS', computerAssetTag: 'YP-PC-20231003' },
  { assetTag: 'YP-MO-20232006', serialNo: 'MO232006', manufacturer: 'AOC', model: '24G2', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E208', workstationCode: 'CS-008', departmentCode: 'CS', computerAssetTag: 'YP-PC-20231007' },
  
  // IT部显示器
  { assetTag: 'YP-MO-20232019', serialNo: 'MO232019', manufacturer: 'Dell', model: 'U2722DE', sizeInch: 27, resolution: '2560x1440', monitorType: 'desktop', assigneeEmployeeNo: 'E402', workstationCode: 'IT-002', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231001' },
  { assetTag: 'YP-MO-20232020', serialNo: 'MO232020', manufacturer: 'Dell', model: 'U2722DE', sizeInch: 27, resolution: '2560x1440', monitorType: 'desktop', assigneeEmployeeNo: 'E402', workstationCode: 'IT-002', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231001' },
  { assetTag: 'YP-MO-20242002', serialNo: 'MO242002', manufacturer: 'ASUS', model: 'PA278QV', sizeInch: 27, resolution: '2560x1440', monitorType: 'desktop', assigneeEmployeeNo: 'E403', workstationCode: 'IT-003', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231012' },
  { assetTag: 'YP-MO-20232017', serialNo: 'MO232017', manufacturer: 'ASUS', model: 'PA278QV', sizeInch: 27, resolution: '2560x1440', monitorType: 'desktop', assigneeEmployeeNo: 'E404', workstationCode: 'IT-004', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231083' },
  { assetTag: 'YP-MO-20232018', serialNo: 'MO232018', manufacturer: 'Samsung', model: 'S24F350FH', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E405', workstationCode: 'IT-005', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231019' },
  
  // 采购部显示器
  { assetTag: 'YP-MO-20232058', serialNo: 'MO232058', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E501', workstationCode: 'PCH-001', departmentCode: 'PCH', computerAssetTag: 'YP-PC-20231054' },
  { assetTag: 'YP-MO-20232054', serialNo: 'MO232054', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E503', workstationCode: 'PCH-003', departmentCode: 'PCH', computerAssetTag: 'YP-PC-20231063' },
  { assetTag: 'YP-MO-20242003', serialNo: 'MO242003', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E504', workstationCode: 'PCH-004', departmentCode: 'PCH', computerAssetTag: 'YP-PC-20231052' },
  { assetTag: 'YP-MO-20252001', serialNo: 'MO252001', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E505', workstationCode: 'PCH-005', departmentCode: 'PCH', computerAssetTag: 'YP-PC-20251001' },
  { assetTag: 'YP-MO-20232055', serialNo: 'MO232055', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E506', workstationCode: 'PCH-006', departmentCode: 'PCH', computerAssetTag: 'YP-PC-20231051' },
  { assetTag: 'YP-MO-20232053', serialNo: 'MO232053', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E507', workstationCode: 'PCH-007', departmentCode: 'PCH', computerAssetTag: 'YP-PC-20231049' },
  { assetTag: 'YP-MO-20232011', serialNo: 'MO232011', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E508', workstationCode: 'PCH-008', departmentCode: 'PCH', computerAssetTag: 'YP-PC-20231002' },
  { assetTag: 'YP-MO-20232033', serialNo: 'MO232033', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E509', departmentCode: 'PCH', computerAssetTag: 'YP-PC-20231045' },
  { assetTag: 'YP-MO-20232076', serialNo: 'MO232076', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E510', departmentCode: 'PCH', computerAssetTag: 'YP-PC-20231076' },
  
  // 总经办显示器
  { assetTag: 'YP-MO-20232036', serialNo: 'MO232036', manufacturer: 'Dell', model: 'U2720Q', sizeInch: 27, resolution: '3840x2160', monitorType: 'desktop', assigneeEmployeeNo: 'E001', workstationCode: 'CEO-001', departmentCode: 'CEO', computerAssetTag: 'YP-PC-20231015' },
  
  // 运维部显示器
  { assetTag: 'YP-MO-20232062', serialNo: 'MO232062', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E701', workstationCode: 'OPS-001', departmentCode: 'OPS', computerAssetTag: 'YP-PC-20231058' },
  { assetTag: 'YP-MO-20232064', serialNo: 'MO232064', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E702', workstationCode: 'OPS-002', departmentCode: 'OPS', computerAssetTag: 'YP-PC-20231060' },
  { assetTag: 'YP-MO-20232063', serialNo: 'MO232063', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E703', workstationCode: 'OPS-003', departmentCode: 'OPS', computerAssetTag: 'YP-PC-20231059' },
  { assetTag: 'YP-MO-20232026', serialNo: 'MO232026', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E704', workstationCode: 'OPS-004', departmentCode: 'OPS', computerAssetTag: 'YP-PC-20231057' },
  { assetTag: 'YP-MO-20232031', serialNo: 'MO232031', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E705', workstationCode: 'OPS-005', departmentCode: 'OPS', computerAssetTag: 'YP-PC-20231035' },
  { assetTag: 'YP-MO-20232005', serialNo: 'MO232005', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E706', workstationCode: 'OPS-006', departmentCode: 'OPS', computerAssetTag: 'YP-PC-20231036' },
  { assetTag: 'YP-MO-20232035', serialNo: 'MO232035', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E707', workstationCode: 'OPS-007', departmentCode: 'OPS', computerAssetTag: 'YP-PC-20231032' },
  { assetTag: 'YP-MO-20232037', serialNo: 'MO232037', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E708', workstationCode: 'OPS-008', departmentCode: 'OPS', computerAssetTag: 'YP-PC-20231033' },
  { assetTag: 'YP-MO-20232052', serialNo: 'MO232052', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E709', workstationCode: 'OPS-009', departmentCode: 'OPS', computerAssetTag: 'YP-PC-20231074' },
  
  // 产品部显示器
  { assetTag: 'YP-MO-20232041', serialNo: 'MO232041', manufacturer: 'Apple', model: 'Studio Display', sizeInch: 27, resolution: '5120x2880', monitorType: 'desktop', assigneeEmployeeNo: 'E801', workstationCode: 'PRD-001', departmentCode: 'PRD', computerAssetTag: 'YP-PC-20231050' },
  { assetTag: 'YP-MO-20232048', serialNo: 'MO232048', manufacturer: 'Apple', model: 'Studio Display', sizeInch: 27, resolution: '5120x2880', monitorType: 'desktop', assigneeEmployeeNo: 'E802', workstationCode: 'PRD-002', departmentCode: 'PRD', computerAssetTag: 'YP-PC-20231039' },
  
  // 市场部显示器
  { assetTag: 'YP-MO-20232044', serialNo: 'MO232044', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E302', workstationCode: 'MKT-002', departmentCode: 'MKT', computerAssetTag: 'YP-PC-20231041' },
  { assetTag: 'YP-MO-20232043', serialNo: 'MO232043', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E303', workstationCode: 'MKT-003', departmentCode: 'MKT', computerAssetTag: 'YP-PC-20241001' },
  { assetTag: 'YP-MO-20232045', serialNo: 'MO232045', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E304', workstationCode: 'MKT-004', departmentCode: 'MKT', computerAssetTag: 'YP-PC-20231042' },
  { assetTag: 'YP-MO-20242001', serialNo: 'MO242001', manufacturer: 'LG', model: 'UltraFine 4K', sizeInch: 24, resolution: '3840x2160', monitorType: 'desktop', assigneeEmployeeNo: 'E305', workstationCode: 'MKT-005', departmentCode: 'MKT', computerAssetTag: 'YP-PC-20241003' },
  
  // 设计部显示器
  { assetTag: 'YP-MO-20232024', serialNo: 'MO232024', manufacturer: 'Apple', model: 'Pro Display XDR', sizeInch: 32, resolution: '6016x3384', monitorType: 'desktop', assigneeEmployeeNo: 'E901', workstationCode: 'DES-001', departmentCode: 'DES', computerAssetTag: 'YP-PC-20231022' },
  { assetTag: 'YP-MO-20232022', serialNo: 'MO232022', manufacturer: 'Apple', model: 'Pro Display XDR', sizeInch: 32, resolution: '6016x3384', monitorType: 'desktop', assigneeEmployeeNo: 'E902', workstationCode: 'DES-002', departmentCode: 'DES', computerAssetTag: 'YP-PC-20231021' },
  
  // 市场部-中国组显示器
  { assetTag: 'YP-MO-20232029', serialNo: 'MO232029', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1001', workstationCode: 'MKT_CN-001', departmentCode: 'MKT_CN', computerAssetTag: 'YP-PC-20231026' },
  { assetTag: 'YP-MO-20232014', serialNo: 'MO232014', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1002', workstationCode: 'MKT_CN-002', departmentCode: 'MKT_CN', computerAssetTag: 'YP-PC-20231043' },
  { assetTag: 'YP-MO-20232038', serialNo: 'MO232038', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1003', workstationCode: 'MKT_CN-003', departmentCode: 'MKT_CN', computerAssetTag: 'YP-PC-20231034' },
  { assetTag: 'YP-MO-20232032', serialNo: 'MO232032', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1004', workstationCode: 'MKT_CN-004', departmentCode: 'MKT_CN', computerAssetTag: 'YP-PC-20241002' },
  
  // 质检部显示器
  { assetTag: 'YP-MO-20232028', serialNo: 'MO232028', manufacturer: 'LG', model: '24MK430H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1101', workstationCode: 'QC-001', departmentCode: 'QC', computerAssetTag: 'YP-PC-20231025' },
  { assetTag: 'YP-MO-20232061', serialNo: 'MO232061', manufacturer: 'LG', model: '24MK430H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1101', workstationCode: 'QC-001', departmentCode: 'QC', computerAssetTag: 'YP-PC-20231079' },
  
  // 财务部显示器
  { assetTag: 'YP-MO-20232067', serialNo: 'MO232067', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1202', workstationCode: 'FIN-002', departmentCode: 'FIN', computerAssetTag: 'YP-PC-20231067' },
  { assetTag: 'YP-MO-20232068', serialNo: 'MO232068', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1203', departmentCode: 'FIN', computerAssetTag: 'YP-PC-20231068' },
  { assetTag: 'YP-MO-20232065', serialNo: 'MO232065', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1204', departmentCode: 'FIN', computerAssetTag: 'YP-PC-20231065' },
  { assetTag: 'YP-MO-20232069', serialNo: 'MO232069', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1205', departmentCode: 'FIN', computerAssetTag: 'YP-PC-20231069' },
  { assetTag: 'YP-MO-20232066', serialNo: 'MO232066', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1204', departmentCode: 'FIN', computerAssetTag: 'YP-PC-20231066' },
  { assetTag: 'YP-MO-20232070', serialNo: 'MO232070', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1204', departmentCode: 'FIN', computerAssetTag: 'YP-PC-20231070' },
  
  // 仓管部显示器
  { assetTag: 'YP-MO-20232081', serialNo: 'MO232081', manufacturer: 'LG', model: '22MK400H', sizeInch: 22, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1301', workstationCode: 'WH-001', departmentCode: 'WH', computerAssetTag: 'YP-PC-20231081' },
  { assetTag: 'YP-MO-20232075', serialNo: 'MO232075', manufacturer: 'LG', model: '22MK400H', sizeInch: 22, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1302', workstationCode: 'WH-002', departmentCode: 'WH', computerAssetTag: 'YP-PC-20231056' },
  { assetTag: 'YP-MO-20232077', serialNo: 'MO232077', manufacturer: 'LG', model: '22MK400H', sizeInch: 22, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1303', workstationCode: 'WH-003', departmentCode: 'WH', computerAssetTag: 'YP-PC-20231077' },
  { assetTag: 'YP-MO-20232079', serialNo: 'MO232079', manufacturer: 'LG', model: '22MK400H', sizeInch: 22, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1304', departmentCode: 'WH', computerAssetTag: 'YP-PC-20231080' },
  { assetTag: 'YP-MO-20232078', serialNo: 'MO232078', manufacturer: 'LG', model: '22MK400H', sizeInch: 22, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1305', departmentCode: 'WH', computerAssetTag: 'YP-PC-20231078' },
  { assetTag: 'YP-MO-20232082', serialNo: 'MO232082', manufacturer: 'LG', model: '22MK400H', sizeInch: 22, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1306', departmentCode: 'WH', computerAssetTag: 'YP-PC-20231082' },
  { assetTag: 'YP-MO-20252057', serialNo: 'MO252057', manufacturer: 'LG', model: '22MK400H', sizeInch: 22, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1307', departmentCode: 'WH', computerAssetTag: 'YP-PC-20231037' },
  
  // 物流部显示器
  { assetTag: 'YP-MO-20232071', serialNo: 'MO232071', manufacturer: 'LG', model: '22MK400H', sizeInch: 22, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1401', workstationCode: 'LOG-001', departmentCode: 'LOG', computerAssetTag: 'YP-PC-20231071' },
  { assetTag: 'YP-MO-20232072', serialNo: 'MO232072', manufacturer: 'LG', model: '22MK400H', sizeInch: 22, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1402', workstationCode: 'LOG-002', departmentCode: 'LOG', computerAssetTag: 'YP-PC-20231072' },
  { assetTag: 'YP-MO-20232073', serialNo: 'MO232073', manufacturer: 'LG', model: '22MK400H', sizeInch: 22, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1403', workstationCode: 'LOG-003', departmentCode: 'LOG', computerAssetTag: 'YP-PC-20231073' },
  
  // 台账组显示器
  { assetTag: 'YP-MO-20232074', serialNo: 'MO232074', manufacturer: 'HP', model: 'E24 G5', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E1501', workstationCode: 'ACC-001', departmentCode: 'ACC', computerAssetTag: 'YP-PC-20231006' },
  
  // IT部闲置显示器
  { assetTag: 'YP-MO-20232042', serialNo: 'MO232042', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E407', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231018' },
  { assetTag: 'YP-MO-20232039', serialNo: 'MO232039', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E407', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231055' },
  { assetTag: 'YP-MO-20232013', serialNo: 'MO232013', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E407', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231048' },
  { assetTag: 'YP-MO-20232030', serialNo: 'MO232030', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E407', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231053' },
  { assetTag: 'YP-MO-20232056', serialNo: 'MO232056', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E407', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231075' },
  { assetTag: 'YP-MO-20232059', serialNo: 'MO232059', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E407', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231016' },
  { assetTag: 'YP-MO-20232080', serialNo: 'MO232080', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E407', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231023' },
  { assetTag: 'YP-MO-20232051', serialNo: 'MO232051', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E407', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231044' },
  { assetTag: 'YP-MO-20232046', serialNo: 'MO232046', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E407', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231040' },
  { assetTag: 'N/A', serialNo: 'N/A', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E407', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231047' },
  { assetTag: 'N/A', serialNo: 'N/A', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E407', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231024' },
  { assetTag: 'N/A', serialNo: 'N/A', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E407', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231027' },
  { assetTag: 'N/A', serialNo: 'N/A', manufacturer: 'Dell', model: 'P2419H', sizeInch: 24, resolution: '1920x1080', monitorType: 'desktop', assigneeEmployeeNo: 'E407', departmentCode: 'IT', computerAssetTag: 'YP-PC-20231061' }
];

// =================== 数据创建函数 ===================

async function createDepartments() {
  console.log('🏢 开始创建部门数据...');
  const departmentMap = new Map<string, string>();
  
  for (const dept of departments) {
    try {
      const created = await prisma.department.create({
        data: {
          name: dept.name,
          code: dept.code,
          description: dept.description,
          x: dept.x || 0,
          y: dept.y || 0,
          width: dept.width || 120,
          height: dept.height || 80
        }
      });
      
      departmentMap.set(dept.code, created.id);
      console.log(`  ✅ 创建部门: ${dept.name} (${dept.code})`);
    } catch (error) {
      console.error(`  ❌ 创建部门失败: ${dept.name}`, error);
    }
  }
  
  console.log(`📊 部门创建完成，共 ${departmentMap.size} 个部门\n`);
  return departmentMap;
}

async function createWorkstations(departmentMap: Map<string, string>) {
  console.log('🪑 开始创建工位数据...');
  const workstationMap = new Map<string, string>();
  
  for (const ws of workstations) {
    try {
      const departmentId = ws.departmentCode ? departmentMap.get(ws.departmentCode) : undefined;
      
      const created = await prisma.workstation.create({
        data: {
          code: ws.code,
          floor: ws.floor || '1F',
          area: ws.area || 'Main',
          status: 'vacant',
          ...(departmentId && { departmentId })
        }
      });
      
      workstationMap.set(ws.code, created.id);
      console.log(`  ✅ 创建工位: ${ws.code} (${ws.floor} ${ws.area})`);
    } catch (error) {
      console.error(`  ❌ 创建工位失败: ${ws.code}`, error);
    }
  }
  
  console.log(`📊 工位创建完成，共 ${workstationMap.size} 个工位\n`);
  return workstationMap;
}

async function createEmployees(departmentMap: Map<string, string>, workstationMap: Map<string, string>) {
  console.log('👥 开始创建员工数据...');
  const employeeMap = new Map<string, string>();
  
  for (const emp of employees) {
    try {
      const departmentId = emp.departmentCode ? departmentMap.get(emp.departmentCode) : undefined;
      const workstationId = emp.workstationCode ? workstationMap.get(emp.workstationCode) : undefined;
      
      const created = await prisma.employee.create({
        data: {
          employeeNo: emp.employeeNo,
          fullName: emp.fullName,
          email: emp.email,
          phone: emp.phone,
          position: emp.position || 'Employee',
          status: 'active',
          ...(departmentId && { departmentId }),
          ...(workstationId && { workstationId })
        }
      });
      
      employeeMap.set(emp.employeeNo, created.id);
      console.log(`  ✅ 创建员工: ${emp.fullName} (${emp.employeeNo}) - ${emp.position}`);
      
      // 更新工位状态为占用
      if (workstationId) {
        await prisma.workstation.update({
          where: { id: workstationId },
          data: { status: 'occupied' }
        });
      }
    } catch (error) {
      console.error(`  ❌ 创建员工失败: ${emp.fullName}`, error);
    }
  }
  
  console.log(`📊 员工创建完成，共 ${employeeMap.size} 个员工\n`);
  return employeeMap;
}

async function createComputers(
  departmentMap: Map<string, string>, 
  workstationMap: Map<string, string>, 
  employeeMap: Map<string, string>
) {
  console.log('💻 开始创建计算机设备数据...');
  let computerCount = 0;
  const computerAssetTagMap = new Map<string, string>();
  
  for (const comp of computers) {
    try {
      const departmentId = comp.departmentCode ? departmentMap.get(comp.departmentCode) : undefined;
      const workstationId = comp.workstationCode ? workstationMap.get(comp.workstationCode) : undefined;
      const assigneeId = comp.assigneeEmployeeNo ? employeeMap.get(comp.assigneeEmployeeNo) : undefined;
      
      const created = await prisma.computer.create({
        data: {
          assetTag: comp.assetTag,
          serialNo: comp.serialNo,
          manufacturer: comp.manufacturer || 'Unknown',
          model: comp.model || 'Unknown',
          hostname: comp.hostname,
          osName: comp.osName || 'Windows',
          osVersion: comp.osVersion || '10',
          cpu: comp.cpu || 'Intel i5',
          ramGB: comp.ramGB || 8,
          storageGB: comp.storageGB || 256,
          status: assigneeId ? 'active' as const : 'stock' as const,
          assigneeId,
          workstationId,
          departmentId
        }
      });
      
      computerAssetTagMap.set(comp.assetTag, created.id);
      computerCount++;
      console.log(`  ✅ 创建设备: ${comp.assetTag} - ${comp.manufacturer} ${comp.model}`);
    } catch (error) {
      console.error(`  ❌ 创建设备失败: ${comp.assetTag}`, error);
    }
  }
  
  console.log(`📊 设备创建完成，共 ${computerCount} 台设备\n`);
  return computerAssetTagMap;
}

async function createMonitors(
  departmentMap: Map<string, string>, 
  workstationMap: Map<string, string>, 
  employeeMap: Map<string, string>,
  computerAssetTagMap: Map<string, string>
) {
  console.log('🖥️ 开始创建显示器设备数据...');
  let monitorCount = 0;
  
  for (const mon of monitors) {
    try {
      const departmentId = mon.departmentCode ? departmentMap.get(mon.departmentCode) : undefined;
      const workstationId = mon.workstationCode ? workstationMap.get(mon.workstationCode) : undefined;
      const assigneeId = mon.assigneeEmployeeNo ? employeeMap.get(mon.assigneeEmployeeNo) : undefined;
      const computerId = mon.computerAssetTag ? computerAssetTagMap.get(mon.computerAssetTag) : undefined;
      
      await prisma.monitor.create({
        data: {
          assetTag: mon.assetTag,
          serialNo: mon.serialNo,
          manufacturer: mon.manufacturer || 'Unknown',
          model: mon.model || 'Unknown',
          sizeInch: mon.sizeInch || 24,
          resolution: mon.resolution || '1920x1080',
          monitorType: (mon.monitorType as any) || 'desktop',
          status: assigneeId ? 'active' as const : 'stock' as const,
          assigneeId,
          workstationId,
          departmentId,
          computerId
        }
      });
      
      monitorCount++;
      console.log(`  ✅ 创建显示器: ${mon.assetTag} - ${mon.manufacturer} ${mon.model} (${mon.sizeInch}")`);
    } catch (error) {
      console.error(`  ❌ 创建显示器失败: ${mon.assetTag}`, error);
    }
  }
  
  console.log(`📊 显示器创建完成，共 ${monitorCount} 台显示器\n`);
}

// =================== 主函数 ===================

async function main() {
  console.log('🚀 开始数据库种子初始化...\n');
  
  try {
    // 清理现有数据
    console.log('🧹 清理现有数据...');
    await prisma.monitor.deleteMany({});
    await prisma.computer.deleteMany({});
    await prisma.employee.deleteMany({});
    await prisma.workstation.deleteMany({});
    await prisma.department.deleteMany({});
    console.log('✅ 数据清理完成\n');
    
    // 按顺序创建数据
    const departmentMap = await createDepartments();
    const workstationMap = await createWorkstations(departmentMap);
    const employeeMap = await createEmployees(departmentMap, workstationMap);
    const computerAssetTagMap = await createComputers(departmentMap, workstationMap, employeeMap);
    await createMonitors(departmentMap, workstationMap, employeeMap, computerAssetTagMap);
    
    // 统计信息
    const stats = await Promise.all([
      prisma.department.count(),
      prisma.workstation.count(),
      prisma.employee.count(),
      prisma.computer.count(),
      prisma.monitor.count()
    ]);
    
    console.log('📈 数据库初始化完成！');
    console.log(`  部门: ${stats[0]} 个`);
    console.log(`  工位: ${stats[1]} 个`);
    console.log(`  员工: ${stats[2]} 个`);
    console.log(`  设备: ${stats[3]} 台`);
    console.log(`  显示器: ${stats[4]} 台`);
    console.log('\n🎉 所有数据创建成功！');
    
  } catch (error) {
    console.error('❌ 数据库初始化失败:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

// 执行主函数
main()
  .catch((e) => {
    console.error('❌ 程序执行失败:', e);
    process.exit(1);
  });
