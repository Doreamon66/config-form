import type { FormTemplate, FormSection } from './types';

let _id = 0;
const id = () => `preset_${++_id}`;

/* ===================== 模板1：通用配置 ===================== */
const template1Sections: FormSection[] = [
  {
    id: id(),
    title: '头图配置',
    fields: [
      { id: id(), label: '头图背景', type: 'upload', required: true, placeholder: '图片链接' },
      { id: id(), label: '规则文案', type: 'textarea', required: false, placeholder: '请输入规则文案' },
    ],
  },
  {
    id: id(),
    title: '备考进程',
    fields: [
      { id: id(), label: '预设备考类型数量', type: 'select', required: true, hint: '可选1~10', selectOptions: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'] },
      { id: id(), label: '类型名称', type: 'input', required: true, placeholder: '配置类型名称，15字以下' },
      { id: id(), label: '备考项目', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '项目名称', type: 'input', required: false },
          { id: id(), label: '目标日期', type: 'date', required: false },
      ] },
    ],
  },
  {
    id: id(),
    title: '每日签模块',
    fields: [
      { id: id(), label: '是否启用', type: 'select', required: true, hint: '不启用则不需填写此部分', selectOptions: ['是', '否'] },
      { id: id(), label: '签到活动周期', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '活动周期', type: 'dateRange', required: true, placeholder: '起始日-结束日' },
          { id: id(), label: '累计签到奖励', type: 'group', required: false, labelOptions: ['累计签到奖励', '连续签到奖励', '特定日期奖励'], maxItems: 20, children: [
              { id: id(), label: '天数/日期', type: 'input', required: true, placeholder: '累计/连续填天数如7，特定日期填日期如03-15' },
              { id: id(), label: '奖励内容', type: 'input', required: true, placeholder: '详情参考右侧部分' },
          ] },
          { id: id(), label: '连续签到奖励', type: 'group', required: false, labelOptions: ['累计签到奖励', '连续签到奖励', '特定日期奖励'], maxItems: 20, children: [
              { id: id(), label: '天数/日期', type: 'input', required: true, placeholder: '累计/连续填天数如7，特定日期填日期如03-15' },
              { id: id(), label: '奖励内容', type: 'input', required: true, placeholder: '详情参考右侧部分' },
          ] },
          { id: id(), label: '特定日期奖励', type: 'group', required: false, labelOptions: ['累计签到奖励', '连续签到奖励', '特定日期奖励'], maxItems: 20, children: [
              { id: id(), label: '天数/日期', type: 'input', required: true, placeholder: '累计/连续填天数如7，特定日期填日期如03-15' },
              { id: id(), label: '奖励内容', type: 'input', required: true, placeholder: '详情参考右侧部分' },
          ] },
      ] },
    ],
  },
  {
    id: id(),
    title: '备考资源',
    fields: [
      { id: id(), label: '备考资源来源数量', type: 'select', required: true, hint: '可选1-5', selectOptions: ['1', '2', '3', '4', '5'] },
      { id: id(), label: '来源标识', type: 'input', required: true, placeholder: '如：公共备考知识库/中公备考资源库' },
      { id: id(), label: '资源类型', type: 'group', required: false, children: [
          { id: id(), label: '类型标识', type: 'input', required: false },
          { id: id(), label: '匹配知识库', type: 'input', required: false },
      ] },
    ],
  },
];

/* ===================== 模板2：挑战专区移动端配置项 ===================== */
const template2Sections: FormSection[] = [
  {
    id: id(),
    title: '活动周期配置（月度更新-希望可自动更新）',
    fields: [
      { id: id(), label: '活动周期', type: 'dateRange', required: true, placeholder: '起始月/日-截止月/日' },
    ],
  },
  {
    id: id(),
    title: '头图配置',
    fields: [
      { id: id(), label: '头图背景', type: 'upload', required: true, placeholder: '图片链接' },
      { id: id(), label: '规则文案', type: 'textarea', required: true, placeholder: '请输入规则文案' },
    ],
  },
  {
    id: id(),
    title: '排行榜配置',
    fields: [
      { id: id(), label: '排行奖励类型数量', type: 'select', required: true, hint: '可选1~10', selectOptions: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'] },
      { id: id(), label: '奖励类型', type: 'group', required: false, maxItems: 10, children: [
          { id: id(), label: '开始名次', type: 'number', required: true, placeholder: '充满排名名次，整数' },
          { id: id(), label: '结束名次', type: 'number', required: true, placeholder: '配置排名名次，整数' },
          { id: id(), label: '奖品信息', type: 'input', required: true, hint: '参考右侧截图' },
          { id: id(), label: '奖品展示', type: 'upload', required: true, placeholder: '图片链接' },
      ] },
    ],
  },
  {
    id: id(),
    title: '阶梯奖励配置',
    fields: [
      { id: id(), label: '预期阶梯数量', type: 'select', required: true, hint: '可选1~10', selectOptions: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'] },
      { id: id(), label: '消费目标', type: 'group', required: false, maxItems: 10, children: [
          { id: id(), label: '目标消费金额', type: 'number', required: true, placeholder: '提示消费金额，例: 666' },
          { id: id(), label: '奖品', type: 'input', required: true, hint: '参考左侧截图 如：超级会员8小时' },
          { id: id(), label: '奖品图片', type: 'upload', required: true, placeholder: '图片链接' },
          { id: id(), label: '收银台sku', type: 'input', required: false },
          { id: id(), label: '支付来源', type: 'input', required: false },
      ] },
    ],
  },
  {
    id: id(),
    title: '进阶任务',
    fields: [
      { id: id(), label: '任务列表', type: 'group', required: false, maxItems: 20, children: [
          { id: id(), label: '任务类型', type: 'select', required: true, selectOptions: ['交易任务', '推广任务', '浏览任务', '签到任务', '分享任务'] },
          { id: id(), label: '任务名称', type: 'input', required: true, placeholder: '请输入任务名称' },
          { id: id(), label: '任务描述', type: 'textarea', required: false, placeholder: '请输入任务描述' },
          { id: id(), label: '交互功能', type: 'input', required: false, placeholder: '收银台' },
          { id: id(), label: '任务间隔天数', type: 'number', required: false, placeholder: '如：1' },
          { id: id(), label: '任务库存', type: 'number', required: false, placeholder: '9999999' },
          { id: id(), label: '限制参与次数', type: 'number', required: false, placeholder: '9999999' },
          { id: id(), label: '任务奖励(rewards)', type: 'group', required: false, maxItems: 10, children: [
              { id: id(), label: '奖品ID(reward_id)', type: 'input', required: true, placeholder: '如：66' },
              { id: id(), label: '奖励类型(reward_type)', type: 'select', required: true, selectOptions: ['挑战值', '优惠券', '会员时长', '积分', '实物奖品'] },
              { id: id(), label: '奖励名称(reward_title)', type: 'input', required: true, placeholder: '如：当前页面开卡还可额外得付费金额*10倍挑战值' },
              { id: id(), label: '奖品图标(reward_icon)', type: 'upload', required: false, placeholder: '图片链接' },
              { id: id(), label: '奖励数量(num)', type: 'number', required: true, placeholder: '如：10' },
          ] },
      ] },
    ],
  },
  {
    id: id(),
    title: '每日任务',
    fields: [
      { id: id(), label: '任务列表', type: 'group', required: false, maxItems: 20, children: [
          { id: id(), label: '任务类型', type: 'select', required: true, selectOptions: ['交易任务', '推广任务', '浏览任务', '签到任务', '分享任务'] },
          { id: id(), label: '任务名称', type: 'input', required: true, placeholder: '请输入任务名称' },
          { id: id(), label: '任务描述', type: 'textarea', required: false, placeholder: '请输入任务描述' },
          { id: id(), label: '交互功能', type: 'input', required: false, placeholder: '收银台' },
          { id: id(), label: '任务间隔天数', type: 'number', required: false, placeholder: '如：1' },
          { id: id(), label: '任务库存', type: 'number', required: false, placeholder: '9999999' },
          { id: id(), label: '限制参与次数', type: 'number', required: false, placeholder: '9999999' },
          { id: id(), label: '任务奖励(rewards)', type: 'group', required: false, maxItems: 10, children: [
              { id: id(), label: '奖品ID(reward_id)', type: 'input', required: true, placeholder: '如：66' },
              { id: id(), label: '奖励类型(reward_type)', type: 'select', required: true, selectOptions: ['挑战值', '优惠券', '会员时长', '积分', '实物奖品'] },
              { id: id(), label: '奖励名称(reward_title)', type: 'input', required: true, placeholder: '如：当前页面开卡还可额外得付费金额*10倍挑战值' },
              { id: id(), label: '奖品图标(reward_icon)', type: 'upload', required: false, placeholder: '图片链接' },
              { id: id(), label: '奖励数量(num)', type: 'number', required: true, placeholder: '如：10' },
          ] },
      ] },
    ],
  },
  {
    id: id(),
    title: '限时秒杀配置',
    fields: [
      { id: id(), label: '人群限售', type: 'group', required: false, children: [
          { id: id(), label: '投放人群', type: 'input', required: true, placeholder: '人群包' },
          { id: id(), label: '场次标识', type: 'input', required: true, hint: '当前时段配置方与其他时区分的唯一标识' },
          { id: id(), label: '秒杀时间段', type: 'dateRange', required: true, hint: '时间范围选择，如9:00-11:00' },
          { id: id(), label: '关联ITBcode', type: 'input', required: true, hint: '当前线上所赠scene_code' },
          { id: id(), label: '商品信息', type: 'group', required: false, children: [
              { id: id(), label: '商品信息表单', type: 'input', required: true, hint: '参考左侧表单内容' },
              { id: id(), label: '挑战值加赠数量', type: 'input', required: false },
          ] },
      ] },
    ],
  },
  {
    id: id(),
    title: '会员交易',
    fields: [
      { id: id(), label: '支付卡片', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '商品信息表单', type: 'input', required: false, hint: '参考左侧表单内容' },
          { id: id(), label: '加赠挑战值', type: 'input', required: false },
      ] },
      { id: id(), label: '人群', type: 'input', required: false },
    ],
  },
];

/* ===================== 模板3：教师专区H5配置项 ===================== */
const template3Sections: FormSection[] = [
  {
    id: id(),
    title: '基础配置',
    fields: [
      { id: id(), label: '认证背景', type: 'upload', required: true, hint: '上传个性化背景图' },
      { id: id(), label: '配图底色', type: 'input', required: false, placeholder: '请输入底色值或图片链接' },
      { id: id(), label: '认证标题', type: 'textarea', required: true, placeholder: '请输入已认证文案', hint: '参考右侧上方截图' },
      { id: id(), label: '返回背景', type: 'input', required: false, hint: '返回链接配置，可不填则跳转到默认地址' },
      { id: id(), label: '服务号显示配置', type: 'select', required: true, hint: '是否挂载服务号链接', selectOptions: ['显示', '隐藏'] },
    ],
  },
  {
    id: id(),
    title: '会员专享权益介绍',
    fields: [
      { id: id(), label: '模块开关', type: 'select', required: true, hint: '选择自定义可编辑文案', selectOptions: ['通用', '自定义'] },
      { id: id(), label: '介绍图', type: 'upload', required: false, hint: '上传权益介绍图片' },
      { id: id(), label: '字样类型', type: 'select', required: false, selectOptions: ['全额会员', '超级会员', '大会员'] },
      { id: id(), label: '是否默认认证会员', type: 'select', required: false, hint: '默认认证模块内容配置', selectOptions: ['是', '否'] },
    ],
  },
  {
    id: id(),
    title: '直接认证入口',
    fields: [
      { id: id(), label: '认证入口类型', type: 'select', required: true, hint: '选择认证入口', selectOptions: ['企业注册信息', '身份认证', '全部'] },
      { id: id(), label: '跳转链接', type: 'input', required: true, placeholder: '认证跳转链接地址' },
      { id: id(), label: '关联链接', type: 'input', required: false, placeholder: '关联的认证链接' },
    ],
  },
  {
    id: id(),
    title: '专享福利模块',
    fields: [
      { id: id(), label: '专享福利模块名', type: 'input', required: true, placeholder: '如：中小学教师', hint: '配置福利模块名称与显示标识' },
      { id: id(), label: '认证精选模块', type: 'input', required: false, hint: '如认证推荐类型，一般认证场景' },
      { id: id(), label: '权益标签', type: 'input', required: false, hint: '服务标签标识' },
      { id: id(), label: '福利活动模块', type: 'input', required: false, hint: '配置权益内容等金额' },
      { id: id(), label: '预期权益类型数量', type: 'select', required: true, hint: '可选1~10', selectOptions: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'] },
      { id: id(), label: '福利类型', type: 'group', required: false, maxItems: 10, children: [
          { id: id(), label: '商品类别', type: 'input', required: true, placeholder: '配置商品类别' },
          { id: id(), label: '标签名称', type: 'input', required: true, placeholder: '编辑标签名称' },
          { id: id(), label: '配置详情', type: 'input', required: true, hint: '配置详情信息' },
          { id: id(), label: '关联标签', type: 'input', required: false, hint: '显示上方对应配置' },
          { id: id(), label: '是否启用', type: 'select', required: true, selectOptions: ['是', '否'] },
          { id: id(), label: '生效日期', type: 'dateRange', required: false, hint: '选择生效时间范围' },
      ] },
    ],
  },
  {
    id: id(),
    title: '预设配置SKU - WPS超级会员类',
    fields: [
      { id: id(), label: 'SKU配置', type: 'group', required: false, maxItems: 3, children: [
          { id: id(), label: '商品ID', type: 'input', required: true, placeholder: 'pdss_id' },
          { id: id(), label: '配置code', type: 'input', required: true, placeholder: 'payment_config_data_2024_securitization' },
          { id: id(), label: '配置key', type: 'input', required: false, placeholder: 'entry_bn_xxx' },
          { id: id(), label: '商品product_id', type: 'input', required: true, placeholder: 'product_id' },
          { id: id(), label: '折扣模式', type: 'select', required: true, selectOptions: ['区域分配', '区块分配'] },
          { id: id(), label: '折扣', type: 'input', required: true, placeholder: 'limit_class' },
          { id: id(), label: '限时活动', type: 'select', required: false, hint: '第二购段配置', selectOptions: ['启用', '不启用'] },
          { id: id(), label: '新用户配置', type: 'select', required: false, selectOptions: ['开启', '关闭'] },
      ] },
    ],
  },
  {
    id: id(),
    title: '预设配置SKU - WPS大会员',
    fields: [
      { id: id(), label: 'SKU配置', type: 'group', required: false, maxItems: 3, children: [
          { id: id(), label: '商品ID', type: 'input', required: true, placeholder: 'pdss_id' },
          { id: id(), label: '配置code', type: 'input', required: true, placeholder: 'payment_config_data_2024_securitization' },
          { id: id(), label: '配置key', type: 'input', required: false, placeholder: 'entry_bn_xxx' },
          { id: id(), label: '商品product_id', type: 'input', required: true, placeholder: 'product_id' },
          { id: id(), label: '折扣模式', type: 'select', required: true, selectOptions: ['区域分配', '区块分配'] },
          { id: id(), label: '折扣', type: 'input', required: true, placeholder: 'limit_class' },
          { id: id(), label: '限时活动', type: 'select', required: false, hint: '第二购段配置', selectOptions: ['启用', '不启用'] },
          { id: id(), label: '新用户配置', type: 'select', required: false, selectOptions: ['开启', '关闭'] },
      ] },
    ],
  },
  {
    id: id(),
    title: '全部会员规则',
    fields: [
      { id: id(), label: '限时折扣', type: 'group', required: false, children: [
          { id: id(), label: '折扣比例', type: 'number', required: true, placeholder: '如：80表示8折' },
          { id: id(), label: '折扣文案', type: 'input', required: false, placeholder: '文案标识信息' },
          { id: id(), label: '指定配置', type: 'input', required: false },
          { id: id(), label: '折扣时间', type: 'dateRange', required: false },
      ] },
      { id: id(), label: '应答限制规则', type: 'group', required: false, children: [
          { id: id(), label: '金额上限', type: 'number', required: false, placeholder: '限制金额' },
          { id: id(), label: '限购数量', type: 'number', required: false },
      ] },
      { id: id(), label: '规则配置', type: 'group', required: false, children: [
          { id: id(), label: '规则名称', type: 'input', required: false },
          { id: id(), label: '规则详情', type: 'textarea', required: false },
      ] },
    ],
  },
  {
    id: id(),
    title: '已注册-未认证模块',
    fields: [
      { id: id(), label: '限时折扣', type: 'group', required: false, children: [
          { id: id(), label: '折扣配置', type: 'input', required: false },
          { id: id(), label: '限时时间', type: 'dateRange', required: false },
          { id: id(), label: '折扣金额', type: 'number', required: false },
      ] },
      { id: id(), label: '商家限制规则', type: 'group', required: false, children: [
          { id: id(), label: '商家配置', type: 'input', required: false },
          { id: id(), label: '限制条件', type: 'input', required: false },
      ] },
      { id: id(), label: '跳转URL', type: 'input', required: false, placeholder: '配置跳转地址' },
    ],
  },
  {
    id: id(),
    title: '已注册-已认证模块',
    fields: [
      { id: id(), label: '限时折扣', type: 'group', required: false, children: [
          { id: id(), label: '折扣配置', type: 'input', required: false },
          { id: id(), label: '限时时间', type: 'dateRange', required: false },
          { id: id(), label: '折扣金额', type: 'number', required: false },
      ] },
      { id: id(), label: '商家限制规则', type: 'group', required: false, children: [
          { id: id(), label: '商家配置', type: 'input', required: false },
          { id: id(), label: '限制条件', type: 'input', required: false },
      ] },
    ],
  },
  {
    id: id(),
    title: '认证其他限制',
    fields: [
      { id: id(), label: '已认证后是否允许再次认证', type: 'select', required: false, selectOptions: ['是', '否'] },
      { id: id(), label: '是否限制每日认证次数', type: 'select', required: false, selectOptions: ['是', '否'] },
      { id: id(), label: '认证限制说明', type: 'textarea', required: false, placeholder: '配置认证其他限制规则说明' },
    ],
  },
  {
    id: id(),
    title: '认证投放仪表盘',
    fields: [
      { id: id(), label: '认证措施时间', type: 'dateRange', required: false, hint: '不填则认证持续有效，含限时充值/获赠费用' },
      { id: id(), label: '完成认证配置', type: 'input', required: false, placeholder: '完成认证后的配置' },
      { id: id(), label: '特别说明', type: 'textarea', required: false, placeholder: '需要的额外通知说明' },
    ],
  },
];

/* ===================== 模板4：新人专区配置梳理 ===================== */
const template4Sections: FormSection[] = [
  {
    id: id(),
    title: '页面配置',
    fields: [
      { id: id(), label: '不符合人群弹窗', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '自动跳转时间', type: 'input', required: false },
          { id: id(), label: '自动跳转', type: 'switch', required: false, defaultChecked: false },
          { id: id(), label: '跳转链接', type: 'input', required: false },
          { id: id(), label: '按钮图', type: 'upload', required: false },
          { id: id(), label: '背景图', type: 'upload', required: false },
          { id: id(), label: '弹窗文案', type: 'input', required: false },
          { id: id(), label: '弹窗标题', type: 'input', required: false },
      ] },
      { id: id(), label: '导航栏', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '规则', type: 'group', required: false, maxItems: 5, children: [
              { id: id(), label: '图标', type: 'input', required: false },
              { id: id(), label: '弹窗标题', type: 'input', required: false },
              { id: id(), label: '弹窗宽高', type: 'input', required: false },
              { id: id(), label: '规则文案', type: 'input', required: false },
          ] },
          { id: id(), label: '奖品', type: 'group', required: false, maxItems: 5, children: [
              { id: id(), label: '图标', type: 'input', required: false },
              { id: id(), label: '跳转链接', type: 'input', required: false },
          ] },
      ] },
      { id: id(), label: '欢迎消息列表', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '消息文本', type: 'input', required: false },
          { id: id(), label: '跳转链接', type: 'input', required: false },
          { id: id(), label: '展示条件', type: 'select', required: false, selectOptions: ['无', '有勋章', '有积分'] },
      ] },
      { id: id(), label: '功能介绍', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '标题', type: 'input', required: false },
          { id: id(), label: '背景图', type: 'upload', required: false },
          { id: id(), label: '跳转链接', type: 'input', required: false },
      ] },
      { id: id(), label: '任务地图', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '标题', type: 'input', required: false },
          { id: id(), label: '背景图', type: 'upload', required: false },
          { id: id(), label: '兜底图', type: 'upload', required: false },
          { id: id(), label: '任务点列表', type: 'group', required: false, maxItems: 5, children: [
              { id: id(), label: '任务点配置', type: 'group', required: false, maxItems: 5, children: [
                  { id: id(), label: '定位', type: 'input', required: false },
                  { id: id(), label: '任务点', type: 'group', required: false, maxItems: 5, children: [
                      { id: id(), label: '标题', type: 'input', required: false },
                      { id: id(), label: '文案', type: 'input', required: false },
                      { id: id(), label: '背景图', type: 'upload', required: false },
                  ] },
              ] },
          ] },
          { id: id(), label: '大礼包奖励', type: 'group', required: false, maxItems: 5, children: [
              { id: id(), label: '未解锁', type: 'upload', required: false },
              { id: id(), label: '已解锁', type: 'upload', required: false },
              { id: id(), label: '可查看', type: 'upload', required: false },
              { id: id(), label: '跳转链接', type: 'input', required: false },
              { id: id(), label: '付费后是否全部点亮', type: 'switch', required: false, defaultChecked: false },
          ] },
      ] },
      { id: id(), label: '大礼包奖品', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '奖品列表', type: 'select', required: false, selectOptions: ['选项1', '选项2'] },
      ] },
      { id: id(), label: '支付模块', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '标题', type: 'input', required: false },
          { id: id(), label: '副标题', type: 'input', required: false },
          { id: id(), label: 'sku图标', type: 'upload', required: false },
      ] },
    ],
  },
  {
    id: id(),
    title: '支付组件（新增新人专属优惠价）',
    fields: [
      { id: id(), label: '策略配置', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '支付活动标识', type: 'input', required: false },
          { id: id(), label: '账号拦截', type: 'switch', required: false, defaultChecked: false },
          { id: id(), label: '使用优惠券', type: 'switch', required: false, defaultChecked: false },
          { id: id(), label: '是否积分抵扣', type: 'switch', required: false, defaultChecked: false },
          { id: id(), label: '优惠券类型', type: 'select', required: false, selectOptions: ['选项1', '选项2'] },
          { id: id(), label: '是否关联组件跳转展示', type: 'switch', required: false, defaultChecked: false },
          { id: id(), label: '活动内支付后隐藏', type: 'switch', required: false, defaultChecked: false },
          { id: id(), label: '商品信息列表', type: 'group', required: false, maxItems: 5, children: [
              { id: id(), label: '商品信息', type: 'input', required: false },
              { id: id(), label: '售卖类型', type: 'input', required: false },
              { id: id(), label: '商品id', type: 'input', required: false },
              { id: id(), label: '支付来源参数', type: 'input', required: false },
              { id: id(), label: '是否支持苹果支付', type: 'switch', required: false, defaultChecked: false },
              { id: id(), label: '是否限量', type: 'switch', required: false, defaultChecked: false },
              { id: id(), label: '客户端环境支付配置', type: 'input', required: false },
              { id: id(), label: '赠送挑战值', type: 'input', required: false },
          ] },
      ] },
      { id: id(), label: '页面配置', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '商品配置', type: 'group', required: false, maxItems: 5, children: [
              { id: id(), label: '会员类型', type: 'input', required: false },
              { id: id(), label: 'tab名称', type: 'input', required: false },
              { id: id(), label: '按钮图片', type: 'upload', required: false },
              { id: id(), label: '扫光', type: 'switch', required: false, defaultChecked: false },
              { id: id(), label: '商品列表', type: 'group', required: false, maxItems: 5, children: [
                  { id: id(), label: '商品id', type: 'input', required: false },
                  { id: id(), label: '角标文案', type: 'input', required: false },
                  { id: id(), label: '顶部文案', type: 'input', required: false },
                  { id: id(), label: '底部文案', type: 'input', required: false },
                  { id: id(), label: '支付按钮角标', type: 'upload', required: false },
              ] },
          ] },
      ] },
    ],
  },
  {
    id: id(),
    title: '任务列表（功能点配置）',
    fields: [
      { id: id(), label: '任务列表', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '任务类型', type: 'input', required: false },
          { id: id(), label: '任务id', type: 'input', required: false },
          { id: id(), label: '任务名称', type: 'input', required: false },
          { id: id(), label: '任务图标', type: 'upload', required: false },
          { id: id(), label: '交互功能', type: 'input', required: false },
          { id: id(), label: '跳转链接', type: 'input', required: false },
          { id: id(), label: '限制次数', type: 'input', required: false },
          { id: id(), label: '任务完成自动发奖', type: 'switch', required: false, defaultChecked: false },
          { id: id(), label: '任务库存', type: 'input', required: false },
          { id: id(), label: '周期', type: 'input', required: false },
          { id: id(), label: '任务奖励', type: 'group', required: false, maxItems: 5, children: [
              { id: id(), label: '奖品id', type: 'input', required: false },
              { id: id(), label: '奖励类型', type: 'select', required: false, selectOptions: ['选项1', '选项2'] },
              { id: id(), label: '奖励名称', type: 'input', required: false },
              { id: id(), label: '权益发放标识', type: 'input', required: false },
              { id: id(), label: '抽奖', type: 'input', required: false },
          ] },
      ] },
      { id: id(), label: '文案配置', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '拉端中间页', type: 'input', required: false },
          { id: id(), label: '最低客户端版本支持', type: 'input', required: false },
          { id: id(), label: '功能最低版本', type: 'group', required: false, maxItems: 5, children: [
              { id: id(), label: '功能类型', type: 'input', required: false },
              { id: id(), label: '版本号', type: 'input', required: false },
          ] },
      ] },
    ],
  },
  {
    id: id(),
    title: '试用模块（无改动）-平台研发新增支持复制现有线上配置',
    fields: [
,
    ],
  },
  {
    id: id(),
    title: '优惠券领取弹窗（无改动）-可复制现有线上配置',
    fields: [
,
    ],
  },
];

/* ===================== 模板5：新人专区配置优化 ===================== */
const template5Sections: FormSection[] = [
  {
    id: id(),
    title: '页面配置',
    fields: [
      { id: id(), label: '不符合人群弹窗', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '跳转链接', type: 'input', required: false },
          { id: id(), label: '按钮图', type: 'upload', required: false },
      ] },
      { id: id(), label: '导航栏', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '规则', type: 'group', required: false, maxItems: 5, children: [
              { id: id(), label: '图标', type: 'input', required: false, hint: '全局' },
              { id: id(), label: '规则文案', type: 'input', required: false },
          ] },
          { id: id(), label: '奖品', type: 'group', required: false, maxItems: 5, children: [
              { id: id(), label: '图标', type: 'input', required: false, hint: '全局' },
              { id: id(), label: '跳转链接', type: 'input', required: false },
          ] },
      ] },
      { id: id(), label: '功能介绍', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '标题', type: 'input', required: false },
          { id: id(), label: '背景图', type: 'upload', required: false },
          { id: id(), label: '跳转链接', type: 'input', required: false },
      ] },
      { id: id(), label: '任务地图', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '标题', type: 'input', required: false },
          { id: id(), label: '背景图', type: 'upload', required: false },
          { id: id(), label: '兜底图', type: 'upload', required: false },
          { id: id(), label: '任务点列表', type: 'group', required: false, maxItems: 5, children: [
              { id: id(), label: '任务点', type: 'group', required: false, maxItems: 5, children: [
                  { id: id(), label: '任务点弹窗', type: 'group', required: false, maxItems: 5, children: [
                      { id: id(), label: '背景图', type: 'upload', required: false },
                      { id: id(), label: '跳转链接', type: 'input', required: false },
                  ] },
              ] },
          ] },
          { id: id(), label: '大礼包奖励', type: 'group', required: false, maxItems: 5, children: [
              { id: id(), label: '未解锁', type: 'upload', required: false },
              { id: id(), label: '已解锁', type: 'upload', required: false },
              { id: id(), label: '可查看', type: 'upload', required: false },
              { id: id(), label: '跳转链接', type: 'input', required: false },
              { id: id(), label: '付费后是否全部点亮', type: 'switch', required: false, defaultChecked: false },
          ] },
      ] },
      { id: id(), label: '大礼包奖品', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '奖品列表', type: 'select', required: false, selectOptions: ['选项1', '选项2'] },
      ] },
      { id: id(), label: '支付模块', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '背景图', type: 'upload', required: false },
      ] },
    ],
  },
  {
    id: id(),
    title: '支付组件（新增新人专属优惠价）',
    fields: [
      { id: id(), label: '策略配置', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '支付活动标识', type: 'input', required: false },
          { id: id(), label: '使用优惠券', type: 'switch', required: false, defaultChecked: false },
          { id: id(), label: '是否积分抵扣', type: 'switch', required: false, defaultChecked: false },
          { id: id(), label: '拦截账号', type: 'switch', required: false, defaultChecked: false },
          { id: id(), label: '优惠券类型', type: 'select', required: false, selectOptions: ['选项1', '选项2'] },
          { id: id(), label: '商品信息列表', type: 'group', required: false, maxItems: 5, children: [
              { id: id(), label: '商品信息', type: 'input', required: false },
              { id: id(), label: '售卖类型', type: 'select', required: true, selectOptions: ['手动开通'] },
              { id: id(), label: '商品id', type: 'input', required: false },
              { id: id(), label: '支付来源参数', type: 'input', required: false },
          ] },
      ] },
      { id: id(), label: '页面配置', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '商品配置', type: 'group', required: false, maxItems: 5, children: [
              { id: id(), label: '会员类型', type: 'input', required: false },
              { id: id(), label: '商品列表', type: 'group', required: false, maxItems: 5, children: [
                  { id: id(), label: '商品id', type: 'input', required: false },
                  { id: id(), label: '底部文案', type: 'input', required: false },
                  { id: id(), label: '支付按钮角标', type: 'upload', required: false },
              ] },
          ] },
      ] },
    ],
  },
  {
    id: id(),
    title: '任务列表（功能点配置）',
    fields: [
      { id: id(), label: '任务列表', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '任务id', type: 'input', required: false },
          { id: id(), label: '端内功能体验', type: 'select', required: false, selectOptions: ['选项1', '选项2'] },
          { id: id(), label: '跳转链接', type: 'input', required: false },
          { id: id(), label: '任务名称', type: 'input', required: false },
          { id: id(), label: '限制次数', type: 'input', required: false },
          { id: id(), label: '任务完成自动发奖', type: 'switch', required: false, defaultChecked: false },
          { id: id(), label: '任务奖励', type: 'group', required: false, maxItems: 5, children: [
              { id: id(), label: '奖品id', type: 'input', required: false },
              { id: id(), label: '奖励类型', type: 'select', required: false, selectOptions: ['选项1', '选项2'] },
              { id: id(), label: '奖励名称', type: 'input', required: false },
              { id: id(), label: '权益发放标识', type: 'input', required: false },
              { id: id(), label: '积分使用来源', type: 'input', required: false },
          ] },
      ] },
      { id: id(), label: '文案配置', type: 'group', required: false, maxItems: 5, children: [
          { id: id(), label: '拉端中间页', type: 'input', required: false },
          { id: id(), label: '最低客户端版本支持', type: 'input', required: false },
          { id: id(), label: '功能最低版本', type: 'group', required: false, maxItems: 5, children: [
              { id: id(), label: '功能类型', type: 'input', required: false },
              { id: id(), label: '版本号', type: 'input', required: false },
          ] },
      ] },
    ],
  },
  {
    id: id(),
    title: '试用模块（无改动）-平台研发新增支持复制现有线上配置',
    fields: [
,
    ],
  },
  {
    id: id(),
    title: '优惠券领取弹窗（无改动）-可复制现有线上配置',
    fields: [
,
    ],
  },
];

/* ===================== 预设模板列表 ===================== */
export const presetTemplates: FormTemplate[] = [
  {
    id: 'tpl_preset_1',
    name: '通用配置',
    sections: template1Sections,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'tpl_preset_2',
    name: '挑战专区移动端配置项',
    sections: template2Sections,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'tpl_preset_3',
    name: '教师专区H5配置项',
    sections: template3Sections,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'tpl_1783332571326',
    name: '新人专区配置梳理',
    sections: template4Sections,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'tpl_1783668004653',
    name: '新人专区配置优化',
    sections: template5Sections,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
];

export function createEmptyTemplate(): FormTemplate {
  return {
    id: `tpl_${Date.now()}`,
    name: '新表单',
    sections: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}

export function clonePresetTemplate(presetId: string): FormTemplate {
  const preset = presetTemplates.find((p) => p.id === presetId);
  if (!preset) return createEmptyTemplate();
  return {
    ...JSON.parse(JSON.stringify(preset)),
    id: `tpl_${Date.now()}`,
    name: `${preset.name}`,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}
