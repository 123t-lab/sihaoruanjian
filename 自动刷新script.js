const standardsData = [
    {
        id: 1,
        code: "GB/T 12706.1-2020",
        name: "额定电压1kV(Um=1.2kV)到35kV(Um=40.5kV)挤包绝缘电力电缆及附件 第1部分：额定电压1kV(Um=1.2kV)和3kV(Um=3.6kV)电缆",
        type: "national",
        voltage: "low",
        sh: "bdy",
        year: "2020",
        issuer: "国家市场监督管理总局",
        implementDate: "2021-06-01",
        description: "本标准规定了额定电压1kV(Um=1.2kV)和3kV(Um=3.6kV)挤包绝缘电力电缆的结构、尺寸、技术要求和试验方法。适用于固定安装的电力电缆，用于传输和分配电能。",
        url: "https://www.doc88.com/p-37387687366056.html"
    },
    {
        id: 2,
        code: "GB/T 12706.2-2020",
        name: "额定电压1kV(Um=1.2kV)到35kV(Um=40.5kV)挤包绝缘电力电缆及附件 第2部分：额定电压6kV(Um=7.2kV)到35kV(Um=40.5kV)电缆",
        type: "national",
        voltage: "medium",
        sh: "bdy",
        year: "2020",
        issuer: "国家市场监督管理总局",
        implementDate: "2021-06-01",
        description: "本标准规定了额定电压6kV(Um=7.2kV)到35kV(Um=40.5kV)挤包绝缘电力电缆的结构、尺寸、技术要求和试验方法。适用于固定安装的电力电缆，用于传输和分配电能。",
        url: "https://www.doc88.com/p-01061351033862.html"
    },
    {
        id: 3,
        code: "GB/T 12706.3-2020",
        name: "额定电压1kV(Um=1.2kV)到35kV(Um=40.5kV)挤包绝缘电力电缆及附件 第3部分：额定电压6kV(Um=7.2kV)到35kV(Um=40.5kV)电缆附件",
        type: "national",
        voltage: "high",
        sh: "bdy",
        year: "2020",
        issuer: "国家市场监督管理总局",
        implementDate: "2021-06-01",
        description: "本标准规定了额定电压6kV(Um=7.2kV)到35kV(Um=40.5kV)挤包绝缘电力电缆附件的技术要求、试验方法和验收规则。适用于电缆终端和中间接头。",
        url: "https://www.doc88.com/p-39399649366071.html"
    },
    {
        id: 4,
        code: "GB/T 12527-2008",
        name: "额定电压1kV及以下架空绝缘电缆",
        type: "national",
        voltage: "jk",
        sh: "bdy",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2021-06-01",
        description: "不知道写啥",
        url: "https://www.doc88.com/p-1962900683868.html"
    },
    {
        id: 5,
        code: "GB/T 14049-2008",
        name: "额定电压10kV架空绝缘电缆",
        type: "national",
        voltage: "jk",
        sh: "bdy",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2021-06-01",
        description: "不知道写啥",
        url: "https://www.doc88.com/p-21673251096030.html"
    },
    {
        id: 6,
        code: "GB/T 9330-2020",
        name: "塑料绝缘控制电缆",
        type: "national",
        voltage: "kz",
        sh: "bdy",
        year: "2020",
        issuer: "国家市场监督管理总局",
        implementDate: "2021-06-01",
        description: "不知道写啥",
        url: "https://www.doc88.com/p-59059647308546.html"
    },
    {
        id: 7,
        code: "GB/T 9330.1-2008",
        name: "塑料绝缘控制电缆 第1部分:一般规定",
        type: "national",
        voltage: "kz",
        sh: "bdy",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2021-06-01",
        description: "不知道写啥",
        url: "https://www.doc88.com/p-51799567072855.html"
    },
    {
        id: 8,
        code: "GB/T 9330.2-2008",
        name: "塑料绝缘控制电缆 第2部分:聚氯乙烯绝缘和护套控制电缆",
        type: "national",
        voltage: "kz",
        sh: "bdy",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2021-06-01",
        description: "不知道写啥",
        url: "https://www.doc88.com/p-07443802263883.html"
    },
    {
        id: 9,
        code: "GB/T 9330.3-2008",
        name: "塑料绝缘控制电缆 第3部分:交联聚乙烯绝缘控制电缆",
        type: "national",
        voltage: "kz",
        sh: "bdy",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2021-06-01",
        description: "不知道写啥",
        url: "https://www.doc88.com/p-2169916819503.html"
    },
    {
        id: 10,
        code: "GB/T 31840.1-2025",
        name: "额定电压1kV(Um=1.2kV)到35kV(Um=40.5kV)铝合金芯挤包绝缘电力电缆 第1部分: 额定电压1kV (Um=1.2kV)和3kV(Um=3.6kV)电缆",
        type: "national",
        sh: "lhj",
        year: "2025",
        issuer: "国家市场监督管理总局",
        implementDate: "2026-02-01",
        description: "本文件规定了额定电压1kV (Um =1.2kV)和3kV (Um =3.6kV)铝合金芯挤包绝缘电力电缆的电压标示和材料、产品命名、导体、绝缘、缆芯、内衬层和填充物、金属层、外护套、检验规则、标志、标签和随行文件、包装、运输和贮存要求, 描述了相应试验方法。本文件适用于配电网或工业装置中固定安装的额定电压 1kV(Um = 1.2kV)和 3kV(Um = 3.6kV)铝合金芯挤包绝缘电力电缆。本文件不适用于特殊安装和运行条件的电缆, 例如架空电缆、采矿工业、核电厂(安全壳内及其附近)以及水下或船舶电缆。",
        url: "https://www.doc88.com/p-99554060127798.html"
    },
    {
        id: 11,
        code: "GB/T 31840.2-2025",
        name: "额定电压1kV(Um=1.2kV)到35kV(Um=40.5kV)铝合金芯挤包绝缘电力电缆 第2部分: 额定电压6kV (Um=7.2kV)到30kV(Um=36kV)电缆",
        type: "national",
        sh: "lhj",
        year: "2025",
        issuer: "国家市场监督管理总局",
        implementDate: "2026-02-01",
        description: "本文件规定了额定电压6 kV(Um =7.2 kV)到30 kV(Um=36 kV)铝合金芯挤包绝缘电力电缆的电压标示和材料、产品命名、导体、绝缘、屏蔽、缆芯、内衬层和填充物、金属层、外护套、检验规则、标志、标签和随行文件、包装、运输和贮存要求，描述了相应试验方法。本文件适用于配电网或工业装置中固定安装的额定电压6kV(Um = 7.2kV)到30kV(Um = 36kV)铝合金芯挤包绝缘电力电缆。本文件不适用于特殊安装和运行条件的电缆，例如架空电缆、采矿工业、核电厂(安全壳内及其附近)以及水下或船舶电缆。",
        url: "https://www.doc88.com/p-97337852173780.html"
    },
    {
        id: 12,
        code: "GB/T 31840.3-2025",
        name: "额定电压1kV (Um=1.2kV)到35kV(Um=40.5kV)铝合金芯挤包绝缘电力电缆 第3部分:额定电压35kV(Um=40.5kV)电缆",
        type: "national",
        sh: "lhj",
        year: "2025",
        issuer: "国家市场监督管理总局",
        implementDate: "2026-02-01",
        description: "本文件规定了额定电压35kV(Um=40.5kV)铝合金芯挤包绝缘电力电缆的电压标示和材料、产品命名、导体、绝缘、屏蔽、缆芯、内衬层和填充物、金属层、外护套、检验规则、标志、标签和随行文件、包装、运输和贮存要求，并描述了相应试验方法。本文件适用于额定电压35kV(Um = 40.5kV)固定安装的铝合金芯挤包绝缘电力电缆.本文件不适用于特殊安装和运行条件的电缆，例如架空电缆、采矿工业、核电厂(安全壳内及其附近)以及水下或船舶电缆。",
        url: "https://www.doc88.com/p-14468434408791.html"
    },
    {
        id: 13,
        code: "GB/T 31840.1-2015",
        name: "额定电压1kV(Um=1.2kV)到35 kV(Um =40.5 kV)铝合金芯挤包绝缘电力电缆第1部分:额定电压1kV(Um=1.2kV)和3kV(Um=3.6kV)电缆",
        type: "national",
        sh: "lhj",
        year: "2015",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2016-02-01",
        description: "GB/T31840的本部分规定了用于配电网或工业装置中,固定安装的额定电压1kV(U。=1.2kV)和3kV(U.=3.6kV)铝合金芯挤包绝缘电力电缆的材料、结构、尺寸和试验要求。本部分适用于额定电压1kV(U_ = 1.2kV)和3 kV(U_一3.6 kV)铝合金芯挤包绝缘电力电缆。本部分包括了阻燃、低烟和无卤电缆。本部分不包括用于特殊安装和运行条件的电缆。例如用于架空电缆、采矿工业、核电厂(安全壳内及其附近)，以及用于水下或船舶的电缆。",
        url: "https://www.doc88.com/p-4843995585837.html?s=rel&id=2"
    },
    {
        id: 14,
        code: "GB/T 31840.2-2015",
        name: "额定电压1kV(Um=1.2kV)到35 kV(Um=40.5 kV)铝合金芯挤包绝缘电力电缆第2部分:额定电压6kV(Um=7.2kV)至j30kV(Um=36kV)电缆",
        type: "national",
        sh: "lhj",
        year: "2015",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2016-02-01",
        description: "GB/T31840的本部分规定了用于配电网或工业装置中,固定安装的额定电压6kV(U-7.2kV)到30kV(U.= 36kV) 铝合金芯挤包绝缘电力电缆的材料、结构、尺寸和试验要求。本部分适用于额定电压6kV(U = 7.2kV)到30kV(U.= 36kV) 铝合金芯挤包绝缘电力电缆。在决定电缆应用时，建议考虑径向进水的可能风险。本部分包括了所谓纵向阻水结构电缆及其试验。本部分不包括特殊安装和运行条件的电缆，例如用于架空电缆、采矿工业、核电厂(安全壳内及其附 近)，以及用于水下或船舶的电缆。",
        url: "https://www.doc88.com/p-24280455576585.html"
    },
    {
        id: 15,
        code: "GB/T 31840.3-2015",
        name: "额定电压1kV(Um=1.2kV)到35 kV(Um=40.5 kV)铝合金芯挤包绝缘电力电缆第3部分:额定电压35kVUm=40.5kV)电缆",
        type: "national",
        sh: "lhj",
        year: "2015",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2016-02-01",
        description: "GB/T31840的本部分规定了用于配电网或工业装置中，固定安装的额定电压35kV(U=40.5kV)铝合金芯包绝缘电力电缆的材料、结构、尺寸和试验要求。本部分适用于额定电压35kV(U.= 40.5kV) 铝合金芯挤包绝缘电力电缆。在决定电缆应用时，建议考虑径向进水的可能风险。本部分包括了所谓纵向阻水结构电缆及其试验。本部分不适用于特殊安装和运行条件的电缆，例如用于架空电缆、采矿工业、核电厂(安全壳内及其 附近以及用于水下或船舶的电缆。",
        url: "https://www.doc88.com/p-78771822234762.html"
    },
    {
        id: 16,
        code: "GB/T 3956-2008/IEC 60228:2004",
        name: "电缆的导体",
        type: "national",
        sh: "dt",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2009-10-01",
        description: "本标准规定了标称截面积0.5mm2~2500mm2的电力电缆和软线用的导体。对单线的数量和尺寸以及电阻值的要求也包括在内。这些导体包括固定敷设的电缆中的实心和绞合的铜、铝和铝合金导体，以及柔软铜导体。本标准不适用于通信用途的导体。本标准适用于特定设计的电缆，只要该种类型电缆在本标准中作了规定。除非指明特定条款中的例外，本标准涉及电缆成品的导体，而不是为电缆挤出而制造或提供的导体。本标准包括的资料性附录提供了补充信息，包括电阻测量的温度校正系数(附录B)和圆形导体的尺寸范围(附录C).",
        url: "https://www.doc88.com/p-70587642268311.html"
    },
    {
        id: 17,
        code: "GB/T 3048.1-2007",
        name: "电线电缆电性能试验方法 第1部分:总则",
        type: "national",
        sh: "dt",
        year: "2007",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2008-05-01",
        description: "GB/T3048的本部分规定了电线电缆电性能试验的术语和定义、试验的一般规定、实现规定的目的和试验设备的定期校准。根据有关电线电缆标准规定，GB/ T3048后续部分规定的各项试验方法，适用于各种类型电线电缆及材料的电性能试验。",
        url: "https://www.doc88.com/p-90559772733098.html"
    },
    {
        id: 18,
        code: "GB/T 3048.2-2007",
        name: "电线电缆电性能试验方法 第2部分: 金属材料电阻率试验",
        type: "national",
        sh: "dt",
        year: "2007",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2008-05-01",
        description: "GB/T3048的本部分规定了金属材料电阻率试验的术语和定义、试验设备、试样制备、试验程序、试验结果及计算和试验记录。本部分规定的试验方法适用于测定实心(非纹合)铜、铝及其合金金属导体材料和电阻材料的体积电阻率和质量电阻率，以及测定实心金属导体材料(均匀截面积)的单位长度电阻。本部分所提供的方法为测定标准条件下电阻率在(0.01~2.0) 0·mm2 / m(pn·m)范围内的实心(非绞合)材料电阻率的基准试验和常规试验方法。本部分应与GB / T3048.1一起使用。",
        url: "https://www.doc88.com/p-6741785213388.html"
    },
    {
        id: 19,
        code: "GB/T 3048.3-2007",
        name: "电线电缆电性能试验方法 第3部分:半导电橡塑材料体积电阻率试验",
        type: "national",
        sh: "dt",
        year: "2007",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2008-05-01",
        description: "GB/T3048的本部分规了半导电橡塑材料体积电阻率试验的试验设备、试样制备、试验程序、试验结果及计算和试验记录。本部分规定的试验方法适用于测量电线电缆用橡皮和塑料半导电材料的体积电阻率，测量范围不大于10*0.cm.本部分应与GB / T 3048.1一起使用。",
        url: "https://www.doc88.com/p-6857093189460.html"
    },
    {
        id: 20,
        code: "GB/T 3048.4-2025",
        name: "电线电缆电性能试验方法 第4部分:导体直流电阻试验",
        type: "national",
        sh: "dt",
        year: "2025",
        issuer: "国家市场监督管理总局",
        implementDate: "2026-03-01",
        description: "GB/本文件描述了电线电缆的导体直流电阻的试验方法，包括试验设备、试样制备、试验条件、试验程序、试验结果及计算和试验记录。本文件适用于测量电线电缆导体的直流电阻，其测量范围为:双臂电桥: 1X10 - 0~99.9 0;单臂电桥: 10及以上。本文件不适用于测量已安装的电线电缆的导体直流电阻。.本部分应与GB / T3048.1一起使用。",
        url: "https://www.doc88.com/p-99137850575491.html"
    },
    {
        id: 21,
        code: "GB/T 3048.5-2007",
        name: "电线电缆电性能试验方法 第5部分:绝缘电阻试验",
        type: "national",
        sh: "dt",
        year: "2007",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2008-05-01",
        description: "GB/T3048的本部分规定了直流比较法和电压-电流法测试绝缘电阻的术语和定义、试验设备、试样制备、试验程序、试验结果及计算、注意事项和试验记录。本部分适用于测试电线电缆的绝缘电阻，包括直流比较法和电压- 电流法: 直流比较法的测量范围为(105~2X101)0: 电压 - 电流法测量范围为(10'~1010次方:测量电压一般为(100~500)V。电压-电流法如被测电压和电流在同一台仪器直接以电阻表示，则也可称之为“高阻计法”本部分应与GB/T3048.1一起使用。",
        url: "https://www.doc88.com/p-77680470690991.html"
    },
    {
        id: 22,
        code: "GB/T 3048.8-2007",
        name: "电线电缆电性能试验方法 第8部分: 交流电压试验",
        type: "national",
        sh: "dt",
        year: "2007",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2008-05-01",
        description: "GB/T3048的本部分规定了交流电压试验的术语和定义、试验设备、试样制备、试验程序、试验结果及评定、注意事项和试验记录。本部分适用于电线电缆产品耐受交流电压试验，但不适用于绕组线产品。本部分应与GB/ T3048.1一起使用。",
        url: "https://www.doc88.com/p-9542947560712.html?s=rel&id=3"
    },
    {
        id: 23,
        code: "GB/T 3048.9-2007",
        name: "电线电缆电性能试验方法 第9部分: 绝缘线芯火花试验",
        type: "national",
        sh: "dt",
        year: "2007",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2008-05-01",
        description: "GB/T3048的本部分规定了绝缘线芯(电线)火花试验的术语和定义、试验设备、试样制备、试验程序、试验结果及评定、试验设备的校准和试验记录。本部分适用于检验橡皮和塑料绝缘电线电缆绝缘线芯的绝缘层质量，可用于电线电缆的中间检验和例行试验。不适用于检验任何采用非导电材料制成的导电线芯的绝缘产品。本部分包括工频火花试验和直流火花试验。即采用工频火花机和直流火花机进行试验。本部分应与GB/ T3048.1一起使用。",
        url: "https://www.doc88.com/p-29520526807835.html"
    },
    {
        id: 24,
        code: "GB/T 3048.10-2007",
        name: "电线电缆电性能试验方法 第10部分: 挤出护套火花试验",
        type: "national",
        sh: "dt",
        year: "2007",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2008-05-01",
        description: "GB/T3048的本部分规定了挤出防蚀护套火花试验的术语和定义、试验设备、试样制备、试验程序、试验结果及评定、试验设备的校准和试验记录。本部分适用于检验挤包在金属套或金属铠装层外面的防蚀护套的密封性。本部分应与GB/ T3048.1一起使用。",
        url: "https://www.doc88.com/p-9406751845450.html"
    },
    {
        id: 25,
        code: "GB/T 3048.11-2007",
        name: "电线电缆电性能试验方法 第11部分:介质损耗角正切试验",
        type: "national",
        sh: "dt",
        year: "2007",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2008-05-01",
        description: "GB/T3048的本部分规定了介质损耗角正切试验的术语和定义、试验设备、试样制备、试验程序、试验结果及计算、注意事项和试验记录。本部分适用于工频交流电压下测量电缆产品的介质损耗角正切(tan8)值和电容值，但不适用于绕组线产品。本部分应与GB/ T3048.1一起使用",
        url: "https://www.doc88.com/p-17480413608690.html"
    },
    {
        id: 26,
        code: "GB/T 3048.12-2007",
        name: "电线电缆电性能试验方法 第12部分: 局部放电试验",
        type: "national",
        sh: "dt",
        year: "2007",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2008-05-01",
        description: "GB/T3048的本部分规定了局部放电试验的术语和定义、试验设备、试样制备、试验程序、注意事项、试验设备的校准和试验记录。本试验方法适用于测量不同长度挤包绝缘电力电缆的局部放电，即在规定电压下和给定灵敏度下测量电缆的放电量或检验放电量是否超过规定值。有关局部放电测量的一般技术参照IEC60270: 1981。本部分应与GB/ T3048.1一起使用。",
        url: "https://www.doc88.com/p-4973979406700.html"
    },
    {
        id: 27,
        code: "GB/T 3048.14-2007",
        name: "电线电缆电性能试验方法 第14部分: 直流电压试验",
        type: "national",
        sh: "dt",
        year: "2007",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2008-05-01",
        description: "GB/T3048的本部分规定了电线电缆直流电压试验的术语和定义、试验设备、试样制备、试验程序、试验结果及评定、注意事项和试验记录。本部分适用于电线电缆产品耐受直流电压试验。本部分应与GB/ T3048.1一起使用。",
        url: "https://www.doc88.com/p-06719708365749.html"
    },
    {
        id: 28,
        code: "GB/T 6995.1-2008",
        name: "电线电缆识别标志方法 第1部分: 一般规定",
        type: "national",
        sh: "bs",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2009-03-01",
        description: "GB/T6995的本部分适用于电气装备电线电缆、电力电缆和通信电缆等电缆识别标志及绝缘线芯的识别标志。本部分应与GB/ T6995中第2部分、第3部分、第4部分和第5部分一起使用。",
        url: "https://www.doc88.com/p-1167826878512.html"
    },
    {
        id: 29,
        code: "GB/T 6995.2-2008",
        name: "电线电缆识别标志方法 第2部分: 标准颜色",
        type: "national",
        sh: "bs",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2009-03-01",
        description: "GB/T6995的本部分适用于各种电线电缆的识别标志和其他绝缘线芯识别标志用的颜色。",
        url: "https://www.doc88.com/p-8721585073320.html"
    },
    {
        id: 30,
        code: "GB/T 6995.3-2008",
        name: "电线电缆识别标志方法 第3部分: 电线电缆识别标志",
        type: "national",
        sh: "bs",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2009-03-01",
        description: "GB/T6995的本部分适用于电气装备电线电缆、电力电线和通信电缆的识别标志。本部分应与GB/ T6995.1一2008和GB / T6995.2一2008一起使用。",
        url: "https://www.doc88.com/p-3949736886960.html"
    },
    {
        id: 31,
        code: "GB/T 6995.4-2008",
        name: "电线电缆识别标志方法 第4部分: 电气装备电线电缆绝缘线芯识别标志",
        type: "national",
        sh: "bs",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2009-03-01",
        description: "GB/T6995的本部分适用于橡皮缘和塑料緣的电气装备电线电缆的绝缘线芯识别标志.绝缘线芯识别标志除应符合本部分定外，还应符合GB/T6995.1一2008和GB/T6995.2一2008的相应规定。",
        url: "https://www.doc88.com/p-98261827998972.html"
    },
    {
        id: 32,
        code: "GB/T 6995.5-2008",
        name: "电线电缆识别标志方法 第5部分: 电力电缆绝缘线芯识别标志",
        type: "national",
        sh: "bs",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2009-03-01",
        description: "GB/T6995的本部分适用于电力电缆绝缘线芯的识别标志，包括充油电缆，油浸纸绝缘电缆和挤包固体绝缘电缆。绝缘线芯识别标志除应符合本部分规定外, 还应符合GB/ T6995.1一2008和GB / T6995.2一2008的相关规定。",
        url: "https://www.doc88.com/p-8062524750543.html"
    },
    {
        id: 33,
        code: "GB/T 6995.5-2008",
        name: "电线电缆识别标志方法 第5部分: 电力电缆绝缘线芯识别标志",
        type: "national",
        sh: "bs",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2009-03-01",
        description: "GB/T6995的本部分适用于电力电缆绝缘线芯的识别标志，包括充油电缆，油浸纸绝缘电缆和挤包固体绝缘电缆。绝缘线芯识别标志除应符合本部分规定外, 还应符合GB/ T6995.1一2008和GB / T6995.2一2008的相关规定。",
        url: "https://www.doc88.com/p-8062524750543.html"
    },
    {
        id: 34,
        code: "GB/T 2951.21-2008",
        name: "电缆和光缆绝缘和护套材料通用试验方法 第21部分: 弹性体混合料专用试验方法--耐臭氧试验-热延伸试验--浸矿物油试验",
        type: "national",
        sh: "rys",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2009-04-01",
        description: "GB/T2951规定了配电及通信用电缆和光缆，包括船舶及近海用电缆和光缆的聚合物绝缘和护套材料的试验方法。GB/ T2951的本部分规定了耐臭氧试验方法、热延伸试验方法和浸矿物油试验方法。适用于电线、电缆和光缆的弹性体混合料",
        url: "https://www.doc88.com/p-99719706837947.html"
    },
    {
        id: 35,
        code: "GB/T 2951.13-2008/IEC 60811-1-3:2001",
        name: "电缆和光缆绝缘和护套材料通用试验方法 第13部分: 通用试验方法一密度测定方法--吸水试验--收缩试验",
        type: "national",
        sh: "rss",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2009-04-01",
        description: "GB/T2951规定了配电及通信用电缆和光缆，包括船舶及近海用电缆和光缆的聚合物绝缘和护套材料的试验方法。GB/ T2951的本部分规定了密度测定方法、吸水试验方法和收缩试验方法。这些方法适用于最普通类型的绝缘和护套材料(弹性体、聚氯乙烯、聚乙烯、聚丙烯等).",
        url: "https://www.doc88.com/p-73847970448678.html"
    },
    {
        id: 36,
        code: "GB/T 2951.12-2008/IEC 60811-1-2:1985",
        name: "电缆和光缆绝缘和护套材料通用试验方法 第12部分: 通用试验方法-热老化试验方法",
        type: "national",
        sh: "rlh",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2009-04-01",
        description: "GB/T2951规定了配电及通信用电缆和光缆，包括船舶及近海用电缆和光缆的聚合物绝缘和护套|材料的试验方法。GB/ T2951的本部分规定了热老化试验方法。这些方法适用于最普通类型的绝缘和护套材料(弹性体、聚氯乙烯、聚乙烯、聚丙烯等)。",
        url: "https://www.doc88.com/p-4754731275616.html"
    },
    {
        id: 37,
        code: "GB/T 2951.32-2008/IEC 60811-3-2:1985",
        name: "电缆和光缆绝缘和护套材料通用试验方法第32部分:聚氯乙烯混合料专用试验方法--失重试验-热稳定性试验",
        type: "national",
        sh: "rsz",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2009-04-01",
        description: "GB/T2951规定了配电及通信用电缆和光缆，包括船舶及近海用电缆和光缆的聚合物绝缘和护套材料的试验方法。GB/ T2951的本部分规定了聚氯乙烯混合料的失重试验方法和热稳定性试验方法。",
        url: "https://www.doc88.com/p-30180430099402.html"
    },
    {
        id: 38,
        code: "GB/T 2951.11-2008/IEC 60811-1-1:2001",
        name: "电缆和光缆绝缘和护套材料通用试验方法第11部分:通用试验方法-厚度和外形尺寸测量--机械性能试验",
        type: "national",
        sh: "jx",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2009-04-01",
        description: "GB/T2951规定了配电及通信用电缆和光缆，包括船舶及近海用电缆和光缆的聚合物绝缘和护套材料的试验方法。GB/ T2951的本部分规定了厚度和外形尺寸的测量方法及机械性能试验方法。这些方法适用于最普通类型的绝缘和护套材料(弹性体、聚氯乙烯、聚乙烯、聚丙烯等)。",
        url: "https://www.doc88.com/p-5959107265311.html"
    },
    {
        id: 39,
        code: "GB/T 2951.31-2008/IEC 60811-3-1:1985",
        name: "电缆和光缆绝缘和护套材料通用试验方法第31部分:聚氯乙烯混合料专用试验方法-高温压力试验--抗开裂试验",
        type: "national",
        sh: "kkl",
        year: "2008",
        issuer: "中华人民共和国国家质量监督检验检疫总局",
        implementDate: "2009-04-01",
        description: "GB/T2951规定了配电及通信用电缆和光缆，包括船舶及近海用电缆和光缆的聚合物绝缘和护套材料的试验方法。GB/ T2951的本部分规定了高温压力试验方法和抗开裂试验方法。适用于电线、电缆和光缆的聚。",
        url: "https://www.doc88.com/p-17780415028412.html"
    },
    {
        id: 40,
        code: "MT/T 386-2011",
        name: "煤矿用电缆 阻燃性能的试验方法和判定规则",
        type: "national",
        voltage: "mk",
        year: "2011",
        issuer: "国家安全生产监督管理总局",
        implementDate: "2011-09-01",
        description: "本标准规定了煤矿用电缆、煤矿用非金属类电缆中间接头的阻燃性能试验方法和判定规则。本标准适用于煤矿用电缆、煤矿用非金属类电缆中间接头。",
        url: "https://www.doc88.com/p-9989008147308.html"
    },
    {
        id: 41,
        code: "MT 818.1-2009",
        name: "煤矿用电缆 第1部分: 移动类软电缆一般规定",
        type: "national",
        voltage: "mk",
        year: "2009",
        issuer: "国家安全生产监督管理总局",
        implementDate: "2010-07-01",
        description: "MT 818的本部分规定了煤矿用移动类橡套软电缆(以下简称电缆)的命名、一般要求、检验规则、标志、包装、运输和贮存。本部分适用于额定电压为8.7/10kV及以下煤矿用橡套软电缆。",
        url: "https://www.doc88.com/p-37780726988.html"
    },
    {
        id: 42,
        code: "MT 818.2-2009",
        name: "煤矿用电缆 第2部分: 额定电压1.9/3.3kV及以下采煤机软电缆",
        type: "national",
        voltage: "mk",
        year: "2009",
        issuer: "国家安全生产监督管理总局",
        implementDate: "2010-07-01",
        description: "MT 818的本部分规定了额定电压1.9/3.3kV及以下采煤机软电缆(以下简称电缆)的产品分类与命名、技术要求、试验方法和检验规则。本部分适用于额定电压为1.9/3.3kV及以下采煤机及类似设备用的铜芯橡皮护套软电缆。",
        url: "https://www.doc88.com/p-7458791964963.html"
    },
    {
        id: 43,
        code: "MT 818.3-2009",
        name: "煤矿用电缆 第3部分: 额定电压1.9/3.3kV及以下采煤机屏蔽监视加强型软电缆",
        type: "national",
        voltage: "mk",
        year: "2009",
        issuer: "国家安全生产监督管理总局",
        implementDate: "2010-07-01",
        description: "MT 818的本部分规定了额定电压0.66/1.14kV、1.9/3.3kV采煤机屏蔽监视加强型软电缆(以下简称电缆)的产品分类与命名、技术要求、试验方法和检验规则。本部分适用于交流额定电压0.66/1.14kV、1.9/3.3kV采煤机及其类似设备用钢芯橡皮护套屏蔽监视加强型软电缆。",
        url: "https://www.doc88.com/p-9445190028202.html?r=1"
    },
    {
        id: 44,
        code: "MT 818.4-2009",
        name: "煤矿用电缆 第4部分:额定电压1.9/3.3kV及以下采煤机金属屏蔽软电缆",
        type: "national",
        voltage: "mk",
        year: "2009",
        issuer: "国家安全生产监督管理总局",
        implementDate: "2010-07-01",
        description: "MT818的本部分规定了煤矿用额定电压0.66/1.14 kV、1.9/3.3 kV采煤机金属屏蔽软电缆(以下简称电缆)的产品分类与命名、技术要求、试验方法和检验规则。本部分适用于额定电压0.66/1.14kV和1.9/3.3kV采煤机及类似设备用钢芯橡皮护套金属屏",
        url: "https://www.doc88.com/p-7784769022630.html"
    },
    {
        id: 45,
        code: "MT 818.5-2009",
        name: "煤矿用电缆 第5部分:额定电压煤矿用电缆0.66/1.14kV及以下移动软电缆",
        type: "national",
        voltage: "mk",
        year: "2009",
        issuer: "国家安全生产监督管理总局",
        implementDate: "2010-07-01",
        description: "MT 818的本部分规定了煤矿用额定电压0.38/0.66 kV、0.66/1.14kV移动橡套软电缆(以下简称电缆)的产品分类与命名、技术要求、试验方法和检验规则。本部分适用于额定电压0.38/0.66 kV、0.66/1.14kV煤矿移动设备用橡皮绝缘橡皮护套软电缆。",
        url: "https://www.doc88.com/p-3009721872636.html"
    },
    {
        id: 46,
        code: "MT 818.6-2009",
        name: "煤矿用电缆 第6部分: 额定电压8.7/10kV及以下移动金属屏蔽监视型软电缆",
        type: "national",
        voltage: "mk",
        year: "2009",
        issuer: "国家安全生产监督管理总局",
        implementDate: "2010-07-01",
        description: "MT 818的本部分规定了额定电压8.7/10kV及以下煤矿用移动金属屏监视型橡套软电缆(以下简称电缆)的产品分类与命名、技术要求、试验方法和检验规则。本部分适用于额定电压3.6/6 kV、6/10 kV及8.7/10 kV煤矿移动设备用铜芯橡皮护套金属屏蔽监视型软电缆。",
        url: "https://www.doc88.com/p-2028702425529.html"
    },
    {
        id: 47,
        code: "MT 818.7-2009",
        name: "煤矿用电缆 第7部分: 额定电压6/10kV及以下移动屏蔽软电缆",
        type: "national",
        voltage: "mk",
        year: "2009",
        issuer: "国家安全生产监督管理总局",
        implementDate: "2010-07-01",
        description: "MT818的本部分规定了额定电压6/10kV及以下屏蔽软电缆(以下简称电缆)的分类与命名、技术要求、试验方法和检验规则。本部分适用于额定电压1.9/3.3kV、3.6/6kV、6/10kV煤矿移动设备用铜芯橡皮护套屏蔽软电缆。",
        url: "https://www.doc88.com/p-182436962621.html"
    },
    {
        id: 48,
        code: "MT 818.8-2009",
        name: "煤矿用电缆 第8部分: 额定电压0.3/0.5kV煤矿用电钻电缆",
        type: "national",
        voltage: "mk",
        year: "2009",
        issuer: "国家安全生产监督管理总局",
        implementDate: "2010-07-01",
        description: "MT 818的本部分规定了额定电压0.3/0.5kV煤矿用电钻电缆(以下简称电缆)的产品分类与命名、技术要求、试验方法和检验规则。本部分适用于额定电压0.3/0.5kV煤矿用铜芯电钻电缆。",
        url: "https://www.doc88.com/p-899907845189.html"
    },
    {
        id: 49,
        code: "MT 818.9-2009",
        name: "煤矿用电缆 第9部分:额定电压0.3/0.5kV煤矿用移动轻型软电缆",
        type: "national",
        voltage: "mk",
        year: "2009",
        issuer: "国家安全生产监督管理总局",
        implementDate: "2010-07-01",
        description: "MT818的本部分规定了额定电压0.3/0.5kV煤矿用移动轻型软电缆(以下简称电缆)的产品分类与命名、技术要求、试验方法和检验规则。本部分适用于额定电压0.3/0.5kV煤矿用铜芯橡皮护套移动轻型软电缆。",
        url: "https://www.doc88.com/p-68473803087454.html"
    },
    {
        id: 50,
        code: "MT 818.10-2009",
        name: "煤矿用电缆 第10部分: 煤矿用矿工帽灯线",
        type: "national",
        voltage: "mk",
        year: "2009",
        issuer: "国家安全生产监督管理总局",
        implementDate: "2010-07-01",
        description: "MT818的本部分规定了煤矿用矿工帽灯线(以下简称电线)的产品分类与命名、技术要求、试验方法和检验规则。本部分适用于煤矿用铜芯帽灯线.",
        url: "https://www.doc88.com/p-6496184717886.html"
    },
    {
        id: 51,
        code: "MT 818.11-2009",
        name: "煤矿用电缆 第11部分: 额定电压10kV及以下固定敷设电力电缆一般规定",
        type: "national",
        voltage: "mk",
        year: "2009",
        issuer: "国家安全生产监督管理总局",
        implementDate: "2010-07-01",
        description: "MT818的本部分规定了煤矿固定敷设用额定电压10kV及以下铜芯挤包绝缘电力电缆(以下简称电缆)的定义、电缆型号及表示方法、技术要求、试验要求和检验规则、标志、包装、运输和贮存。本部分适用于煤矿用固定敷设交流额定电压10kV及以下铜芯挤包绝缘电力电缆。",
        url: "https://www.doc88.com/p-2495318296875.html"
    },
    {
        id: 52,
        code: "MT 818.12-2009",
        name: "煤矿用电缆 第12部分: 额定电压1.8/3kV及以下煤矿用聚氯乙烯绝缘电力电缆",
        type: "national",
        voltage: "mk",
        year: "2009",
        issuer: "国家安全生产监督管理总局",
        implementDate: "2010-07-01",
        description: "MT 818的本部分规定了煤矿固定敷设用额定电压1.8/3kV及以下铜芯聚氯乙烯绝缘电力电缆(以下简称电缆)的型号规格、技术要求、试验方法和检验规则。本部分适用于煤矿固定敷设用交流额定电压1.8/3kV 及以下铜芯聚氯乙烯绝缘聚氯乙烯护套阻燃电力电缆。",
        url: "https://www.doc88.com/p-37780726570.html"
    },
    {
        id: 53,
        code: "MT 818.13-2009",
        name: "煤矿用电缆 第13部分: 额定电压8.7/10kV及以下煤矿用交联聚乙烯绝缘电力电缆",
        type: "national",
        voltage: "mk",
        year: "2009",
        issuer: "国家安全生产监督管理总局",
        implementDate: "2010-07-01",
        description: "MT818的本部分规定了煤矿固定敷设用额定电压8.7/10kV及以下铜芯交联聚乙烯绝缘聚氯乙烯护套电力电缆(以下简称电缆)的型号规格、技术要求、试验方法和检验规则。本部分适用于煤矿固定敷设用交流额定电压8.7/10kV及以下铜芯交联聚乙烯绝缘聚氯乙烯护套电力电缆",
        url: "https://www.doc88.com/p-7177317872636.html"
    },
    {
        id: 54,
        code: "MT 818.14-1999",
        name: "煤矿用阻燃电缆 第3单元: 煤矿用阻燃通信电缆",
        type: "national",
        voltage: "mk",
        year: "1999",
        issuer: "国家煤炭工业局",
        implementDate: "1999-08-01",
        description: "本标准规定了煤矿用阻燃通信电缆(以下简称电缆)的定义、产品分类与命名、技术要求与试验方法、检验规则、标志、包装、运输和贮存。本标准适用于煤矿用聚乙烯绝缘聚氯乙烯护套通信电缆。",
        url: "https://www.doc88.com/p-0929124610306.html"
    },
];

function renderStandards(standards = standardsData) {
    const grid = document.getElementById('standardsGrid');
    grid.innerHTML = '';

    if (standards.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; padding: 50px; color: #666;">未找到符合条件的标准</div>';
        return;
    }

    standards.forEach(standard => {
        const card = document.createElement('div');
        card.className = 'standard-card';
        card.innerHTML = `
            <h3 class="standard-title">${standard.code} - ${standard.name}</h3>
            <div class="standard-info">
                <div class="info-item"><span class="info-label">标准类型：</span>${getTypeName(standard.type)}</div>
                <div class="info-item"><span class="info-label">电缆品类：</span>${getVoltageName(standard.voltage)}</div>
                <div class="info-item"><span class="info-label">发布年份：</span>${standard.year}</div>
                <div class="info-item"><span class="info-label">实施日期：</span>${standard.implementDate}</div>
                <div class="info-item"><span class="info-label">实验类型：</span>${getshName(standard.sh)}</div>
            </div>
            <div class="standard-desc">${standard.description.substring(0, 100)}...</div>
            <a href="javascript:void(0)" class="view-btn" onclick="openModal(${standard.id})">查看详情</a>
        `;
        grid.appendChild(card);
    });
}

function getTypeName(type) {
    const typeMap = {
        'national': '国家标准',
        'industry': '行业标准',
        'international': '国际标准'
    };
    return typeMap[type] || type;
}

function getVoltageName(voltage) {
    const voltageMap = {
        'low': '低压电缆',
        'medium': '中压电缆',
        'high': '高压电缆',
        'jk': '架空绝缘电缆',
        'mk': '煤矿用电缆',
        'kz': '控制电缆'
    };
    return voltageMap[voltage] || voltage;
}
function getshName(sh) {
    const shMap = {
        'rys': '热延伸试验',
        'lhj': '铝合金',
        'rss': '热收缩试验',
        'rsz': '热失重试验',
        'jx': '机械性能试验',
        'bs': '标识',
        'rlh': '热老化试验',
        'dt': '电缆导体电性能试验',
        'kkl': '抗开裂实验',
        'bdy': '不定义'
    };
    return shMap[sh] || sh;
}

function searchStandards() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const typeFilter = document.getElementById('typeFilter').value;
    const voltageFilter = document.getElementById('voltageFilter').value;
    const yearFilter = document.getElementById('yearFilter').value;

    const shFilter = document.getElementById('shFilter') ? document.getElementById('shFilter').value : 'all';

    const filteredStandards = standardsData.filter(standard => {
        const matchesSearch = standard.code.toLowerCase().includes(searchTerm) ||
            standard.name.toLowerCase().includes(searchTerm) ||
            standard.description.toLowerCase().includes(searchTerm);
        const matchesType = typeFilter === 'all' || standard.type === typeFilter;
        const matchesVoltage = voltageFilter === 'all' || standard.voltage === voltageFilter;
        const matchesYear = yearFilter === 'all' || standard.year === yearFilter;

        const matchessh = shFilter === 'all' || standard.sh === shFilter;

        return matchesSearch && matchesType && matchesVoltage && matchesYear && matchessh;
    });

    renderStandards(filteredStandards);
}

function openModal(id) {
    const standard = standardsData.find(s => s.id === id);
    if (!standard) return;

    const modal = document.getElementById('standardModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalInfo = document.getElementById('modalInfo');
    const modalDesc = document.getElementById('modalDesc');

    modalTitle.textContent = `${standard.code} - ${standard.name}`;
    modalInfo.innerHTML = `
        <div class="info-item"><span class="info-label">标准类型：</span>${getTypeName(standard.type)}</div>
        <div class="info-item"><span class="info-label">电压等级：</span>${getVoltageName(standard.voltage)}</div>
        <div class="info-item"><span class="info-label">发布年份：</span>${standard.year}</div>
        <div class="info-item"><span class="info-label">发布机构：</span>${standard.issuer}</div>
        <div class="info-item"><span class="info-label">实施日期：</span>${standard.implementDate}</div>
        <div class="info-item"><span class="info-label">实验类型：</span>${getshName(standard.sh)}</div>
        ${standard.url ? `<div class="info-item"><span class="info-label">标准链接：</span><a href="${standard.url}" target="_blank" style="color: #667eea; text-decoration: none;">${standard.url}</a></div>` : ''}
    `;
    modalDesc.textContent = standard.description;

    const modalContent = modal.querySelector('.modal-content');
    let btnContainer = modalContent.querySelector('.btn-container');
    if (!btnContainer) {
        btnContainer = document.createElement('div');
        btnContainer.className = 'btn-container';
        btnContainer.style.cssText = 'margin-top: 20px; display: flex; justify-content: flex-end; gap: 10px;';
        modalContent.appendChild(btnContainer);
    }

    if (standard.url) {
        btnContainer.innerHTML = `
            <a href="${standard.url}" target="_blank" class="view-btn">跳转到标准页面</a>
            <button onclick="closeModal()" style="padding: 8px 20px; background: #646464; color: white; border: none; border-radius: 20px; font-size: 14px; cursor: pointer;">关闭</button>
        `;
    } else {
        btnContainer.innerHTML = `
            <button onclick="closeModal()" style="padding: 8px 20px; background: #6e2727; color: white; border: none; border-radius: 4px; font-size: 14px; cursor: pointer;">关闭</button>
        `;
    }

    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('standardModal').style.display = 'none';
}

window.onclick = function (event) {
    const modal = document.getElementById('standardModal');
    if (event.target === modal) {
        closeModal();
    }
}

document.getElementById('searchInput').addEventListener('keyup', function (event) {
    if (event.key === 'Enter') {
        searchStandards();
    }
});

window.onload = function () {
    renderStandards();

    document.getElementById('yearFilter').addEventListener('change', function () {
        searchStandards();
    });

    document.getElementById('voltageFilter').addEventListener('change', function () {
        searchStandards();
    });

    document.getElementById('typeFilter').addEventListener('change', function () {
        searchStandards();
    });

    document.getElementById('shFilter').addEventListener('change', function () {
        searchStandards();
    });
};