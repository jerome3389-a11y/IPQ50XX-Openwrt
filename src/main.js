/* 三件事：语言切换（整页切）、主题切换（自动 / 浅色 / 深色）、
   入场淡入和按板本跳最新 release。 */
(function () {
  'use strict';

  /* ---------- 语言：整页切，默认按浏览器识别，可手动切 ---------- */
  var I18N = {
    zh: {
      'meta.title': 'ZWRT — NSS 硬件加速的 OpenWrt',
      'meta.desc': 'ZWRT：小米 Redmi AX3000 / CR8808 与 JDCloud AX1800 的 OpenWrt，不绑运营商，代码公开可查，快 安全 自由',
      'nav.nss': 'NSS 加速',
      'nav.he160': 'HE160',
      'nav.patches': 'ath11k 补丁',
      'nav.build': '构建',
      'nav.history': '由来与历史',
      'nav.faq': '常见问题',
      'nav.download': '下载固件',
      'hero.sub': '小米 Redmi AX3000 / CR8808 与 JDCloud AX1800 的 OpenWrt，不绑运营商，代码公开可查',
      'hero.tagline': '快 安全 自由',
      'hero.download': '下载 CR880X 正式版',
      'hero.download.jd': '下载 JDCloud 正式版',
      'hero.note': 'CR880X 内核 6.18 · JDCloud 内核 6.12 · NSS 固件 12.5',
      's01.title': '上网更快',
      's01.lede': '上网数据走专用硬件，不占用处理器。',
      's01.p1': 'NSS 是一块专门处理网络数据的硬件。开启后，上网数据直接走这块硬件，不用处理器来转发。',
      's01.stat': '在 300M 宽带上的实测，手机跑满。',
      's01.p2': '测速用的宽带只有 300M，所以跑满就是 300M，不是固件只能跑 300M。测速时 NSS 核心占用约 4%，处理器几乎没事做。',
      's01.chart.dl': '下载',
      's01.chart.dln': '宽带上限 300M',
      's01.chart.cpu': 'NSS 核心占用',
      's01.chart.cpun': '测速时处理器几乎无占用',
      's02.title': 'WiFi 更快',
      's02.lede': '5G 用 160MHz 宽频，信道 36，速度更快。',
      's02.p1': '5G 支持 160MHz 频宽，信道自动选择。',
      's02.p2': '在中国，160MHz 只能用 36 信道。',
    's02.a.tag': '2.4 GHz',
    's02.a.h': 'OpenWrt',
    's02.a.p': '自动信道，HE20，开箱即用',
    's02.b.tag': '5 GHz',
    's02.b.h': 'OpenWrt_5G',
    's02.b.p': '信道 36，HE160，开箱即用',
    's02.note': '两个 WiFi 的密码都是 12345678，第一次连上后请改掉。',
    's02.chart.a': '2.4 GHz',
    's02.chart.b': '5 GHz',
    's02.chart.note': '理论速率（规格最大值，非实测）',
      's03.title': '更稳定',
      's03.lede': '两处无线小修复，让 WiFi 更稳、更快',
      's03.a.tag': '补丁 A · 稳定性',
      's03.a.h': '修复一个小概率崩溃',
      's03.a.p': '修掉一个极小概率会让路由器崩溃的问题',
      's03.b.tag': '补丁 B · 2.4G',
      's03.b.h': '2.4G 速度提升',
      's03.b.p': '2.4G 一次能传更多数据，速度可能更快。',
      's03.note': '两个补丁已验证，都在最新正式版里。',
      's04.title': '构建与 Release',
      's04.lede': '每次构建都在 GitHub Actions 里完成，公开可查。',
      's04.p1': '最新正式版是 #51，用 GitHub Actions 编译。',
      's04.p2': '去 <a href="https://github.com/jerome3389-a11y/cr880x-ipq5000-nss">GitHub 发布页</a>下载。',
      's04.p3': '开箱即带：BBR · Adblock · Argon 主题 · WiFi 预设',
    's04.a.tag': '正式版',
    's04.a.h': '主线 main',
    's04.a.p': '真机验证过的正式版，日常用这个',
    's04.b.tag': '测试版',
    's04.b.h': '测试分支 test',
    's04.b.p': '新上游的测试版，还没验证过',
    's04.p4': '同一个 Release 里有 M79A 和 M81 两个文件，说明里写了哪个文件对应哪个板本，按板本下载。',
      's04.p5': 'JDCloud AX1800 也有正式版：#11（6.12-12.5-11-1，2026-12-08 发布），去 <a href=\"https://github.com/jerome3389-a11y/jdcloud-ipq6018-nss\">JDCloud 发布页</a>下载。',
      's05.title': '安装',
      's05.lede': '首次安装用 factory 文件刷入，升级用 sysupgrade 文件。',
      's05.p1': '首次安装刷 factory.ubi；已装好 OpenWrt 要升级，用 sysupgrade.bin（LuCI 里系统 → 备份/升级），不用进 U-Boot 重刷。',
      's05.cr.h': '小米 CR880X（M79A / M81）',
      's05.jd.h': 'JDCloud AX1800（RE-SS-01 / RE-CS-02）',
      's05.jd.p': '首次安装先刷 U-Boot，再刷 factory.bin，原厂 web 刷不了第三方固件。拆机走高通 9008：进 9008 模式后用 QSaharaServer 传 SBL1，再把 CDT、DEVCFG、QSEE、RPM 和对应板本的 U-Boot 写进 eMMC；然后进 U-Boot 网页（192.168.1.1）刷 factory.bin。老固件可免拆开 telnet 刷 U-Boot。升级用 sysupgrade.bin，在 LuCI（系统 → 备份/升级）里刷入。RE-SS-01 和 RE-CS-02 固件与 U-Boot 都不可互刷，刷错开不了机。不改分区表能刷，但装不了太多软件；要装得多，先在 U-Boot 网页刷 2G GPT 模板再刷 factory.bin，两个板本的 GPT 文件不同。U-Boot 网页也能刷回官方固件。',
    's05.s1': '下载：去 GitHub 发布页，下载你板本（M79A 或 M81）的 factory.ubi。',
    's05.s2': '进 U-Boot：断电，按住 Reset 不放，再通电，按住几秒、等指示灯闪烁后松开；电脑用网线连 LAN 口，浏览器打开 192.168.10.1（trigsoft 网页刷机工具）。',
    's05.s3': '刷入：选择 factory.ubi 文件，开始刷机，等它完成。',
    's05.s4': '启动：等路由器重启，连 WiFi（OpenWrt / OpenWrt_5G，密码 12345678），打开 LuCI 开始用。',
    's05.uboot': 'U-Boot 项目：<a href=\"https://github.com/jerome3389-a11y/cr880x-web-uboot\">ZWRT web U-Boot</a>。刷固件用路由器里已有的 trigsoft U-Boot 就够了；移植版 U-Boot 还在测试，不要刷。',
      's06.title': '由来与历史',
      's06.lede': '这个固件从哪来，一路怎么走过来的',
      's06.p1': '这个固件是给小米 Redmi AX3000 / CR8808 做的，有 M79A / M81 两个板本。底包是 kuncy7 的 openwrt-nss-edma（内核 6.18，NSS 固件 12.5），每次构建都在 GitHub Actions 里完成，Release 公开可查。',
      's06.d1': '11 月 2 日',
      's06.t1': '<strong>构建 #1</strong> —— 第一个构建成功。',
      's06.d2': '11 月 4 日',
      's06.t2': '<strong>构建 #8</strong> —— #6、#7 两次刷入后开不了机（分区问题），#8 修好，第一次启动了自己的固件（当时还没有 WiFi）。',
      's06.d3': '11 月 4 日',
      's06.t3': '<strong>构建 #14</strong> —— 修好一个分区名字的小问题，WiFi 第一次通了；网络加速同一天验证通过。',
      's06.d4': '11 月 11 日',
      's06.t4': '<strong>构建 #35</strong> —— NSS 加速在真机上证实：100M 宽带跑到 99 Mbps，运行平稳。',
      's06.d5': '11 月 11 日',
      's06.t5': '<strong>构建 #39</strong> —— 5G 的 160MHz 在真机上证实，信道 36。',
      's06.d6': '11 月 15 日',
      's06.t6': '<strong>构建 #45</strong> —— 两个 ath11k 补丁加进来了，验证通过，还没刷机验证。',
      's06.d7': '12 月 7 日',
      's06.t7': '<strong>构建 #47</strong> —— 双通道在真机上证实，手机跑满 300M 宽带，运行平稳；已合入主线。',
      's06.d8': '12 月 8 日',
      's06.t8': '<strong>构建 #51</strong> —— 最新正式版发布（LuCI 有简体中文，语言跟随浏览器）。',
      's07.title': '硬件参数',
      's07.lede': '板本 M79A / M81 的硬件',
      's07.k1': '板本',
      's07.v1': 'M79A / M81（小米 Redmi AX3000 / CR8808；运营商后缀 8806 / 8808 / 8809 是同一硬件）',
      's07.k2': 'SoC',
      's07.v2': 'Qualcomm IPQ5018，双核 ARM Cortex-A53',
      's07.k3': '内存',
      's07.v3': '256 MiB',
      's07.k4': '闪存',
      's07.v4': '128 MiB SPI NAND（ESMT F50D1G41LB）',
      's07.k5': '交换机',
      's07.v5': 'QCA8337，1 个 WAN 口 + 3 个 LAN 口，千兆',
      's07.k6': '无线',
      's07.v6': '2.4 GHz 集成在 SoC 内；5 GHz QCN6122',
      's07.k7': '前端',
      's07.v7': '2.4 GHz：M79A MXD7223，M81 CTR66266；5 GHz：RTC66568',
      's07.k8': '发射功率（CN）',
      's07.v8': '2.4 GHz 与 5 GHz 均限 20 dBm',
      's07.jd.h': 'JDCloud AX1800',
      's07.jd.k1': '板本',
      's07.jd.v1': 'RE-SS-01 / RE-CS-02（JDCloud AX1800；两个板本固件不可互刷）',
      's07.jd.k2': 'SoC',
      's07.jd.v2': 'RE-SS-01 Qualcomm IPQ6000 / RE-CS-02 IPQ6010，四核 ARM Cortex-A53',
      's07.jd.k3': '内存',
      's07.jd.v3': 'RE-SS-01 512 MiB / 1 GiB，RE-CS-02 1 / 2 / 4 GiB（按版本分）',
      's07.jd.k4': '闪存',
      's07.jd.v4': 'eMMC',
      's07.jd.k5': '无线',
      's07.jd.v5': '2.4 GHz 集成在 SoC 内；5 GHz：RE-SS-01 QCN6122（80 MHz 上限），RE-CS-02 QCN9074（160 MHz）',
      's07.jd.note': 'JDCloud 用 .bin 文件（eMMC），CR880X 用 .ubi 文件（SPI NAND），格式跟闪存走，不可互换。',
      's07.note': 'B版（IPQ5018 + YT9215S）与 M79A / M81 不通用，不适用本固件。',
      's08.title': '软件特性',
      's08.lede': '系统里有什么，开箱什么样',
      's08.f1': '<strong>系统</strong> — OpenWrt，内核 6.18.64；NSS 固件 12.5',
      's08.f2': '<strong>界面</strong> — LuCI，Argon 主题（默认）；简体中文可用，语言跟随浏览器',
      's08.f3': '<strong>转发</strong> — NSS 硬件加速',
      's08.f4': '<strong>网速优化</strong> — BBR',
      's08.f5': '<strong>广告过滤</strong> — Adblock，已启用；规则源是 anti_ad 和 AdGuard',
      's08.f6': '<strong>内存</strong> — zram 压缩交换，省内存',
      's08.f7': '<strong>防卡顿</strong> — SQM，默认关闭',
      's08.f8': '<strong>自动开端口</strong> — UPnP，已安装',
      's08.f9': '<strong>网络诊断</strong> — tcpdump-mini，已安装',
      's08.f10': '<strong>组播</strong> — 已优化',
      's08.f11': '<strong>IPv6</strong> — 支持',
      's08.f12': '<strong>开箱预设</strong> — WiFi 名字是 OpenWrt / OpenWrt_5G，默认密码 12345678（第一次用请改掉）；5G 是 36 信道、160MHz；路由器地址 192.168.1.1',
      's08.jd': 'JDCloud 另带：代理（homeproxy，已安装，未配置，在 LuCI 里管理）、TTYD 网页终端、SFTP；5G 160 MHz：RE-SS-01 不支持（硬件上限 80 MHz），RE-CS-02 支持。',
      's09.title': '驱动特性',
      's09.lede': '无线与网络驱动的组成',
      's09.f1': '<strong>无线驱动</strong> — ath11k（mac80211，backports 7.2）；2.4 GHz 集成于 SoC，5 GHz QCN6122；校准数据从 ART 分区读取（0:ART）',
      's09.f2': '<strong>NSS</strong> — qca-nss-drv + ECM；ath11k NSS 支持已开；nss-tools-dwmac；NSS 内存配置 256m；NSS 固件 12.5',
      's09.f3': '<strong>交换机</strong> — qca8k DSA；双 conduit：WAN eth0（GMAC0 / 交换机 5 号口）、LAN eth1（GMAC1 / 交换机 0 号口）；DSA NSS 内部 VLAN：WAN VID 3076，LAN VID 3088；kmod-qca-nss-drv-vlan-mgr 保留',
      's09.f4': '<strong>ath11k 补丁</strong> — A 修复接收分片 double-free；B 让 2 GHz 报 7935 字节 A-MSDU；两个补丁已验证，都在最新正式版里',
      's09.f5': '<strong>漫游</strong> — 802.11k/v 开（wpad-mbedtls 完整版）；802.11r 关',
      's09.f6': '<strong>频谱</strong> — CN 5 GHz 160 MHz 补丁（5150–5350 @ 160）；中国没有 100–144 信道，160 MHz 只能走信道 36',
      's10.title': '状态',
      's10.lede': '当前状态，只写已验证的事',
      's10.f1': '<strong>CR880X #51</strong> — 最新正式版（6.18-12.5-51-1，2026-12-08 发布，M79A / M81 构建通过）',
      's10.f3': '<strong>M81</strong> — 构建已出，尚未在硬件上验证',
      's10.f4': '<strong>B版</strong> — 暂缓，不在当前计划内',
      's10.f5': '<strong>JDCloud #11</strong> — 最新正式版（6.12-12.5-11-1，2026-12-08 发布，RE-SS-01 构建通过，尚未真机验证；RE-CS-02 未验证）',
      'faq.title': '常见问题',
      'faq.q1': '能用在哪些路由器上？',
      'faq.a1': '适用于 M79A / M81（小米 CR880X）和 JDCloud RE-SS-01 / RE-CS-02',
      'faq.q2': 'NSS 是什么？',
      'faq.a2': 'NSS 是一块专门处理网络数据的硬件。开启后，上网数据走这块硬件，处理器就轻松了，网速更快。',
      'faq.q3': '最新正式版 / 测试版是什么状态？',
      'faq.a3': '正式版 #51 已发布。',
      'faq.q4': '和原厂固件有什么区别？',
      'faq.a4': '原厂固件锁运营商：CR8808 只能用移动宽带，不能用米家 App，也不能和别的运营商版本组 Mesh；而且闭源，后台跑什么看不见。这个固件开源，不绑任何运营商，任何宽带都能用，构建全程公开，还带 NSS 硬件加速、HE160、Adblock、SQM、LuCI。',
      'faq.q5': '在哪里下载？',
      'faq.a5': 'CR880X：去 <a data-latest href=\"https://github.com/jerome3389-a11y/cr880x-ipq5000-nss/releases\">GitHub 发布页</a>下载 CR880X 正式版，里面有 M79A 和 M81 两个文件，按板本选。JDCloud：去 <a data-latest-jdcloud href=\"https://github.com/jerome3389-a11y/jdcloud-ipq6018-nss/releases\">JDCloud 发布页</a>下载。',
      'faq.q6': '这个固件是谁维护的？',
      'faq.a6': '由 jerome3389-a11y 维护，仓库和构建都在 GitHub 上公开。',
      'faq.q7': 'JDCloud 和 CR880X 的固件有什么区别？',
      'faq.a7': '硬件不同，固件不能互刷。CR880X（SPI NAND）首次安装用 factory.ubi，JDCloud（eMMC）首次安装用 factory.bin；升级都用 sysupgrade.bin。JDCloud 是内核 6.12，CR880X 是内核 6.18；NSS 固件都是 12.5。JDCloud 另带代理（homeproxy）和 TTYD。',
      'footer.note': '非官方项目，与小米、OpenWrt 无隶属关系'
    },
    en: {
      'meta.title': 'ZWRT — OpenWrt with NSS Hardware Acceleration',
      'meta.desc': 'ZWRT: OpenWrt for Xiaomi Redmi AX3000 / CR8808 and JDCloud AX1800, no carrier lock, open source, Fast Secure Free',
      'nav.nss': 'NSS Acceleration',
      'nav.he160': 'HE160',
      'nav.patches': 'ath11k Patches',
      'nav.build': 'Builds',
      'nav.history': 'History',
      'nav.faq': 'FAQ',
      'nav.download': 'Download',
      'hero.sub': 'OpenWrt for Xiaomi Redmi AX3000 / CR8808 and JDCloud AX1800, no carrier lock, open source',
      'hero.tagline': 'Fast Secure Free',
      'hero.download': 'Download CR880X Stable',
      'hero.download.jd': 'Download JDCloud Stable',
      'hero.note': 'CR880X kernel 6.18 · JDCloud kernel 6.12 · NSS firmware 12.5',
      's01.title': 'Faster internet',
      's01.lede': 'Internet traffic goes through dedicated hardware, not the processor.',
      's01.p1': 'NSS is dedicated hardware for network traffic. With it on, internet traffic goes straight through it, so the processor doesn\u2019t handle forwarding.',
      's01.stat': 'Measured on a 300M connection: a phone maxed it out.',
      's01.p2': 'The test connection was only 300M, so maxing it out means 300M\u2014not that the firmware caps at 300M. During the test the NSS core sat at about 4%, and the processor was nearly idle.',
      's01.chart.dl': 'Download',
      's01.chart.dln': 'Broadband cap: 300M',
      's01.chart.cpu': 'NSS core load',
      's01.chart.cpun': 'Processor nearly idle during the test',
      's02.title': 'Faster WiFi',
      's02.lede': '5G uses 160 MHz bandwidth, channel 36, for faster speeds.',
      's02.p1': '5G supports 160 MHz bandwidth, with automatic channel selection.',
      's02.p2': 'In China, 160 MHz can only use channel 36.',
    's02.a.tag': '2.4 GHz',
    's02.a.h': 'OpenWrt',
    's02.a.p': 'Auto channel, HE20, ready out of the box',
    's02.b.tag': '5 GHz',
    's02.b.h': 'OpenWrt_5G',
    's02.b.p': 'Channel 36, HE160, ready out of the box',
    's02.note': 'Both use password 12345678. Change it after your first connection.',
    's02.chart.a': '2.4 GHz',
    's02.chart.b': '5 GHz',
    's02.chart.note': 'Theoretical rates (spec maximums, not measured)',
      's03.title': 'More stable',
      's03.lede': 'Two small WiFi fixes for a steadier, faster connection',
      's03.a.tag': 'Patch A · Stability',
      's03.a.h': 'Fix for a rare crash',
      's03.a.p': 'Fixes a problem that could very rarely crash the router.',
      's03.b.tag': 'Patch B · 2.4G',
      's03.b.h': 'Faster 2.4G',
      's03.b.p': '2.4G can send more data at once, so speeds may improve.',
      's03.note': 'Both patches have been verified and are in the latest stable release.',
      's04.title': 'Builds &amp; Releases',
      's04.lede': 'Every build runs on GitHub Actions, public and verifiable.',
      's04.p1': 'Latest stable is #51, built on GitHub Actions.',
      's04.p2': 'Download from the <a href="https://github.com/jerome3389-a11y/cr880x-ipq5000-nss">GitHub releases page</a>.',
      's04.p3': 'Included out of the box: BBR · Adblock · Argon theme · WiFi preset',
    's04.a.tag': 'Stable',
    's04.a.h': 'main branch',
    's04.a.p': 'Tested on real hardware, for daily use',
    's04.b.tag': 'Beta',
    's04.b.h': 'test branch',
    's04.b.p': 'Test build from new upstream, not yet verified',
    's04.p4': 'One release holds both M79A and M81 files. The description says which file is for which board. Download the one for your board.',
      's04.p5': 'JDCloud AX1800 has a stable release too: #11 (6.12-12.5-11-1, released 2026-12-08), download from the <a href=\"https://github.com/jerome3389-a11y/jdcloud-ipq6018-nss\">JDCloud releases page</a>.',
      's05.title': 'Install',
      's05.lede': 'First install uses the factory file; upgrades use the sysupgrade file.',
      's05.p1': 'First install uses factory.ubi; to upgrade a running OpenWrt, use sysupgrade.bin (LuCI System → Backup / Flash Firmware), no need to re-flash via U-Boot.',
      's05.cr.h': 'Xiaomi CR880X (M79A / M81)',
      's05.jd.h': 'JDCloud AX1800 (RE-SS-01 / RE-CS-02)',
      's05.jd.p': 'First install in two steps: flash U-Boot first, then factory.bin — the stock web UI cannot flash third-party firmware. With the case opened, use Qualcomm 9008: enter 9008 mode, use QSaharaServer to send SBL1, then write CDT, DEVCFG, QSEE, RPM and the U-Boot for your exact board to eMMC; then open the U-Boot web UI (192.168.1.1) and flash factory.bin. Old stock firmware can flash U-Boot over telnet without opening the case. Upgrades use sysupgrade.bin in LuCI (System → Backup / Flash Firmware). RE-SS-01 and RE-CS-02 firmware and U-Boot are not interchangeable — the wrong one will not boot. It fits without changing the partition table, but there is little room for extra packages; for more room, flash the 2G GPT template in the U-Boot web UI before factory.bin, using the GPT file for your board. The U-Boot web UI can also flash the stock firmware back.',
    's05.s1': 'Download: get the factory.ubi for your board (M79A or M81) from the GitHub release page.',
    's05.s2': 'Enter U-Boot: power off, hold Reset, power on, hold a few seconds until the LEDs blink, then release; connect your computer to a LAN port with a cable, then open 192.168.10.1 in your browser (trigsoft web U-Boot).',
    's05.s3': 'Flash: pick the factory.ubi file, start flashing, and wait for it to finish.',
    's05.s4': 'Boot: wait for the router to restart, connect to WiFi (OpenWrt / OpenWrt_5G, password 12345678), then open LuCI.',
    's05.uboot': 'U-Boot project: <a href=\"https://github.com/jerome3389-a11y/cr880x-web-uboot\">ZWRT web U-Boot</a>. The trigsoft U-Boot already on the router is all you need for flashing; the ported U-Boot is still in testing, do not flash it.',
      's06.title': 'Origin &amp; History',
      's06.lede': 'Where this firmware comes from, and how it got here',
      's06.p1': 'Built for the Xiaomi Redmi AX3000 / CR8808, in M79A / M81 board versions. The base is kuncy7\u2019s openwrt-nss-edma (kernel 6.18, NSS firmware 12.5); every build runs on GitHub Actions and every release is public.',
      's06.d1': 'Nov 2',
      's06.t1': '<strong>Build #1</strong> — the first successful build',
      's06.d2': 'Nov 4',
      's06.t2': '<strong>Build #8</strong> — builds #6 and #7 failed to boot (a partition problem); #8 fixed it and booted the firmware for the first time (no WiFi yet).',
      's06.d3': 'Nov 4',
      's06.t3': '<strong>Build #14</strong> — fixed a small partition-name problem; WiFi worked for the first time, and network acceleration was verified the same day.',
      's06.d4': 'Nov 11',
      's06.t4': '<strong>Build #35</strong> — NSS acceleration verified on-device: 99 Mbps on a 100M connection, running smoothly.',
      's06.d5': 'Nov 11',
      's06.t5': '<strong>Build #39</strong> — 5G 160 MHz verified on-device, channel 36',
      's06.d6': 'Nov 15',
      's06.t6': '<strong>Build #45</strong> — both ath11k patches in the build, verified, not yet flashed',
      's06.d7': 'Dec 7',
      's06.t7': '<strong>Build #47</strong> — dual-channel verified on-device, a phone maxed out a 300M connection, running smoothly; merged to main.',
      's06.d8': 'Dec 8',
      's06.t8': '<strong>Build #51</strong> — latest stable released (LuCI has Simplified Chinese, language follows the browser)',
      's07.title': 'Hardware',
      's07.lede': 'Hardware for boards M79A / M81',
      's07.k1': 'Board',
      's07.v1': 'M79A / M81 (Xiaomi Redmi AX3000 / CR8808; carrier suffixes 8806 / 8808 / 8809 are the same hardware)',
      's07.k2': 'SoC',
      's07.v2': 'Qualcomm IPQ5018, dual-core ARM Cortex-A53',
      's07.k3': 'Memory',
      's07.v3': '256 MiB',
      's07.k4': 'Flash',
      's07.v4': '128 MiB SPI NAND (ESMT F50D1G41LB)',
      's07.k5': 'Switch',
      's07.v5': 'QCA8337, 1 WAN + 3 LAN ports, gigabit',
      's07.k6': 'Wireless',
      's07.v6': '2.4 GHz integrated in the SoC; 5 GHz QCN6122',
      's07.k7': 'Front end',
      's07.v7': '2.4 GHz: M79A MXD7223, M81 CTR66266; 5 GHz: RTC66568',
      's07.k8': 'TX power (CN)',
      's07.v8': '2.4 GHz and 5 GHz both limited to 20 dBm',
      's07.jd.h': 'JDCloud AX1800',
      's07.jd.k1': 'Boards',
      's07.jd.v1': 'RE-SS-01 / RE-CS-02 (JDCloud AX1800; the two boards use different firmware)',
      's07.jd.k2': 'SoC',
      's07.jd.v2': 'RE-SS-01 Qualcomm IPQ6000 / RE-CS-02 IPQ6010, quad-core ARM Cortex-A53',
      's07.jd.k3': 'RAM',
      's07.jd.v3': 'RE-SS-01 512 MiB / 1 GiB, RE-CS-02 1 / 2 / 4 GiB (varies by version)',
      's07.jd.k4': 'Flash',
      's07.jd.v4': 'eMMC',
      's07.jd.k5': 'Wireless',
      's07.jd.v5': '2.4 GHz built into the SoC; 5 GHz: RE-SS-01 QCN6122 (80 MHz cap), RE-CS-02 QCN9074 (160 MHz)',
      's07.jd.note': 'JDCloud uses .bin files (eMMC), CR880X uses .ubi files (SPI NAND). The format follows the flash type and they are not interchangeable.',
      's07.note': 'The B board (IPQ5018 + YT9215S) is not compatible with M79A / M81 and cannot use this firmware.',
      's08.title': 'Software',
      's08.lede': 'What\u2019s in the system, and how it ships',
      's08.f1': '<strong>System</strong> — OpenWrt, kernel 6.18.64; NSS firmware 12.5',
      's08.f2': '<strong>Interface</strong> — LuCI, Argon theme (default); Simplified Chinese available, language follows the browser',
      's08.f3': '<strong>Forwarding</strong> — NSS hardware acceleration',
      's08.f4': '<strong>Speed optimization</strong> — BBR',
      's08.f5': '<strong>Ad blocking</strong> — Adblock, enabled; rule sources anti_ad and AdGuard',
      's08.f6': '<strong>Memory</strong> — zram compressed swap, saves memory',
      's08.f7': '<strong>Anti-lag</strong> — SQM, off by default',
      's08.f8': '<strong>Auto port opening</strong> — UPnP, installed',
      's08.f9': '<strong>Network diagnostics</strong> — tcpdump-mini, installed',
      's08.f10': '<strong>Multicast</strong> — optimized',
      's08.f11': '<strong>IPv6</strong> — supported',
      's08.f12': '<strong>Out-of-box preset</strong> — WiFi names OpenWrt / OpenWrt_5G, default password 12345678 (change after first use); 5G is channel 36, 160 MHz; router address 192.168.1.1',
      's08.jd': 'JDCloud also includes: proxy (homeproxy, installed but unconfigured, managed in LuCI), TTYD web terminal, SFTP; 5G 160 MHz: RE-SS-01 does not support it (80 MHz hardware cap), RE-CS-02 does.',
      's09.title': 'Drivers',
      's09.lede': 'How the wireless and network drivers are put together',
      's09.f1': '<strong>Wireless driver</strong> — ath11k (mac80211, backports 7.2); 2.4 GHz in the SoC, 5 GHz QCN6122; calibration data read from the ART partition (0:ART)',
      's09.f2': '<strong>NSS</strong> — qca-nss-drv + ECM; ath11k NSS support on; nss-tools-dwmac; NSS memory profile 256m; NSS firmware 12.5',
      's09.f3': '<strong>Switch</strong> — qca8k DSA; dual conduit: WAN eth0 (GMAC0 / switch port 5), LAN eth1 (GMAC1 / switch port 0); DSA NSS internal VLANs: WAN VID 3076, LAN VID 3088; kmod-qca-nss-drv-vlan-mgr kept',
      's09.f4': '<strong>ath11k patches</strong> — A fixes the receive-fragment double-free; B makes 2 GHz report a 7935-byte A-MSDU; both have been verified and are included in the latest stable release',
      's09.f5': '<strong>Roaming</strong> — 802.11k/v on (full wpad-mbedtls); 802.11r off',
      's09.f6': '<strong>Spectrum</strong> — CN 5 GHz 160 MHz patch (5150–5350 @ 160); China has no 100–144 channels, so 160 MHz only works on channel 36',
      's10.title': 'Status',
      's10.lede': 'Current status — only verified facts',
      's10.f1': '<strong>CR880X #51</strong> — latest stable (6.18-12.5-51-1, released 2026-12-08, M79A / M81 builds passed)',
      's10.f3': '<strong>M81</strong> — built, not yet verified on hardware',
      's10.f4': '<strong>B board</strong> — paused, not in the current plan',
      's10.f5': '<strong>JDCloud #11</strong> — latest stable (6.12-12.5-11-1, released 2026-12-08, RE-SS-01 build passed, not yet verified on hardware; RE-CS-02 unverified)',
      'faq.title': 'FAQ',
      'faq.q1': 'Which routers does it work on?',
      'faq.a1': 'M79A / M81 (Xiaomi CR880X) and JDCloud RE-SS-01 / RE-CS-02',
      'faq.q2': 'What is NSS?',
      'faq.a2': 'NSS is dedicated hardware for network traffic. With it on, internet traffic goes through it, so the processor has less work and speeds improve.',
      'faq.q3': 'What\u2019s the latest stable / beta?',
      'faq.a3': 'Stable #51 is released.',
      'faq.q4': 'How is it different from the stock firmware?',
      'faq.a4': 'Stock firmware locks you to a carrier: the CR8808 only works with China Mobile broadband, can\u2019t use the Mi Home app, and can\u2019t Mesh with other carriers\u2019 versions. It\u2019s also closed source, so you can\u2019t see what runs in the background. This firmware is open source, works with any carrier, builds in public on GitHub, and adds NSS hardware acceleration, HE160, Adblock, SQM, and LuCI.',
      'faq.q5': 'Where do I download it?',
      'faq.a5': 'CR880X: download the CR880X stable from the <a data-latest href=\"https://github.com/jerome3389-a11y/cr880x-ipq5000-nss/releases\">GitHub releases page</a>, which holds M79A and M81 files — pick the one for your board. JDCloud: download from the <a data-latest-jdcloud href=\"https://github.com/jerome3389-a11y/jdcloud-ipq6018-nss/releases\">JDCloud releases page</a>.',
      'faq.q6': 'Who maintains this firmware?',
      'faq.a6': 'Maintained by jerome3389-a11y; the repo and builds are public on GitHub.',
      'faq.q7': 'What is the difference between the JDCloud and CR880X firmware?',
      'faq.a7': 'Different hardware, so the firmware cannot be mixed. CR880X (SPI NAND) first installs with factory.ubi, JDCloud (eMMC) with factory.bin; upgrades use sysupgrade.bin on both. JDCloud runs kernel 6.12, CR880X runs 6.18; both use NSS firmware 12.5. JDCloud also includes a proxy (homeproxy) and TTYD.',
      'footer.note': 'Unofficial project, not affiliated with Xiaomi or OpenWrt'
    }
  };
  /* ---------- 语言与外观：两个下拉菜单（与空间一致）。
       选择只在本次打开期间有效，不写本地存储；每次打开都按浏览器自动识别。 ---------- */
  var UI = {
    zh: { lang: '语言', theme: '外观', auto: '自动', light: '浅色', dark: '深色', nav: '主导航' },
    en: { lang: 'Language', theme: 'Appearance', auto: 'Auto', light: 'Light', dark: 'Dark', nav: 'Main navigation' }
  };
  var langChoice = 'auto';
  var themeChoice = 'auto';
  var currentLang = 'zh';
  var langBtn = document.getElementById('lang-btn');
  var themeBtn = document.getElementById('theme-btn');
  var langMenu = document.getElementById('lang-menu');
  var themeMenu = document.getElementById('theme-menu');
  var langBtnLabel = document.getElementById('lang-btn-label');
  var themeBtnLabel = document.getElementById('theme-btn-label');
  var langMenuTitle = document.getElementById('lang-menu-title');
  var themeMenuTitle = document.getElementById('theme-menu-title');

  function detectedLang() {
    var l = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    return /^zh/i.test(l) ? 'zh' : 'en';
  }
  function choiceLabel(kind, choice) {
    if (choice === 'auto') return UI[currentLang].auto;
    if (kind === 'lang') return choice === 'zh' ? '中文' : 'English';
    return UI[currentLang][choice];
  }
  function refreshControls() {
    if (!langBtn || !themeBtn) return;
    var ui = UI[currentLang];
    var navLinks = document.querySelector('.nav-links');
    if (navLinks) navLinks.setAttribute('aria-label', ui.nav);
    if (langMenuTitle) langMenuTitle.textContent = ui.lang;
    if (themeMenuTitle) themeMenuTitle.textContent = ui.theme;
    if (langMenu) langMenu.setAttribute('aria-label', ui.lang);
    if (themeMenu) themeMenu.setAttribute('aria-label', ui.theme);
    var autoEls = document.querySelectorAll('[data-lang-choice-label="auto"], [data-theme-choice-label="auto"]');
    for (var i = 0; i < autoEls.length; i++) autoEls[i].textContent = ui.auto;
    var lightEls = document.querySelectorAll('[data-theme-choice-label="light"]');
    for (var j = 0; j < lightEls.length; j++) lightEls[j].textContent = ui.light;
    var darkEls = document.querySelectorAll('[data-theme-choice-label="dark"]');
    for (var k = 0; k < darkEls.length; k++) darkEls[k].textContent = ui.dark;
    if (langBtnLabel) langBtnLabel.textContent = choiceLabel('lang', langChoice);
    if (themeBtnLabel) themeBtnLabel.textContent = choiceLabel('theme', themeChoice);
    langBtn.setAttribute('aria-label', ui.lang + (currentLang === 'zh' ? '：' : ': ') + choiceLabel('lang', langChoice));
    themeBtn.setAttribute('aria-label', ui.theme + (currentLang === 'zh' ? '：' : ': ') + choiceLabel('theme', themeChoice));
    var langItems = document.querySelectorAll('[data-lang-choice]');
    for (var m = 0; m < langItems.length; m++) {
      langItems[m].setAttribute('aria-checked', langItems[m].getAttribute('data-lang-choice') === langChoice ? 'true' : 'false');
    }
    var themeItems = document.querySelectorAll('[data-theme-choice]');
    for (var n = 0; n < themeItems.length; n++) {
      themeItems[n].setAttribute('aria-checked', themeItems[n].getAttribute('data-theme-choice') === themeChoice ? 'true' : 'false');
    }
  }

  /* ---------- 语言：整页切，默认按浏览器识别，可手动切 ---------- */
  function applyLang(choice) {
    langChoice = choice;
    currentLang = choice === 'auto' ? detectedLang() : choice;
    var dict = I18N[currentLang];
    document.documentElement.setAttribute('lang', currentLang === 'zh' ? 'zh-CN' : 'en');
    document.documentElement.setAttribute('data-lang', currentLang);
    document.title = dict['meta.title'];
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', dict['meta.desc']);
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute('data-i18n');
      if (dict[key] !== undefined) els[i].innerHTML = dict[key];
    }
    refreshControls();
    if (window.__cr880xI18nFallback) { clearTimeout(window.__cr880xI18nFallback); window.__cr880xI18nFallback = null; }
    document.documentElement.classList.remove('i18n-pending');
  }

  /* ---------- 主题：自动 / 浅色 / 深色，下拉单选 ---------- */
  function applyTheme(choice) {
    themeChoice = choice;
    if (choice === 'auto') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', choice);
    }
    refreshControls();
  }

  /* ---------- 下拉菜单：开 / 关 / 选择 ---------- */
  if (langBtn && themeBtn && langMenu && themeMenu) {
    var menus = [
      { btn: langBtn, menu: langMenu },
      { btn: themeBtn, menu: themeMenu }
    ];
    var closeMenus = function (except) {
      menus.forEach(function (entry) {
        if (entry === except) return;
        entry.menu.hidden = true;
        entry.btn.setAttribute('aria-expanded', 'false');
      });
    };
    menus.forEach(function (entry) {
      entry.btn.addEventListener('click', function () {
        var opening = entry.menu.hidden;
        closeMenus(entry);
        entry.menu.hidden = !opening;
        entry.btn.setAttribute('aria-expanded', opening ? 'true' : 'false');
      });
    });
    document.addEventListener('click', function (event) {
      if (!(event.target.closest && event.target.closest('.menu-wrap'))) closeMenus(null);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      for (var i = 0; i < menus.length; i++) {
        if (!menus[i].menu.hidden) {
          menus[i].menu.hidden = true;
          menus[i].btn.setAttribute('aria-expanded', 'false');
          menus[i].btn.focus();
          break;
        }
      }
    });
    document.querySelectorAll('.menu').forEach(function (menu) {
      menu.addEventListener('keydown', function (event) {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        var items = menu.querySelectorAll('.menu-item');
        if (!items.length) return;
        var index = -1;
        for (var i = 0; i < items.length; i++) {
          if (items[i] === document.activeElement) { index = i; break; }
        }
        var next = event.key === 'ArrowDown'
          ? (index + 1) % items.length
          : (index - 1 + items.length) % items.length;
        items[next].focus();
        event.preventDefault();
      });
    });
    document.querySelectorAll('[data-lang-choice]').forEach(function (item) {
      item.addEventListener('click', function () {
        applyLang(item.getAttribute('data-lang-choice'));
        closeMenus(null);
        langBtn.focus();
      });
    });
    document.querySelectorAll('[data-theme-choice]').forEach(function (item) {
      item.addEventListener('click', function () {
        applyTheme(item.getAttribute('data-theme-choice'));
        closeMenus(null);
        themeBtn.focus();
      });
    });
  }
  window.addEventListener('languagechange', function () {
    if (langChoice === 'auto') applyLang('auto');
  });

  applyLang('auto');
  applyTheme('auto');

  /* ---------- 入场淡入：只加到 .reveal 上 ---------- */
  try {
    var revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealEls.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('in'); });
    }
  } catch (err) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 跳最新正式版 release（统一 release，含 M79A / M81 两个文件） ---------- */
  var RELEASES_API = 'https://api.github.com/repos/jerome3389-a11y/cr880x-ipq5000-nss/releases?per_page=100';
  var RELEASES_API_JDCLOUD = 'https://api.github.com/repos/jerome3389-a11y/jdcloud-ipq6018-nss/releases?per_page=100';
  function latestStable(api) {
    return new Promise(function (resolve) {
      var done = false;
      var timer = setTimeout(function () { finish(null); }, 5000);
      function finish(url) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve(url);
      }
      fetch(api || RELEASES_API).then(function (res) {
        if (!res.ok) throw new Error('releases ' + res.status);
        return res.json();
      }).then(function (list) {
        for (var i = 0; i < list.length; i++) {
          var r = list[i];
          if (!r || r.prerelease !== false) continue;
          finish(r.html_url);
          return;
        }
        finish(null);
      }).catch(function () { finish(null); });
    });
  }
  function bindLatestLinks(root) {
    (root || document).querySelectorAll('a[data-latest]').forEach(function (a) {
      if (a.__latestBound) return;
      a.__latestBound = true;
      a.addEventListener('click', function (e) {
        var fallback = a.getAttribute('href');
        if (!fallback) return;
        e.preventDefault();
        latestStable(RELEASES_API).then(function (url) {
          window.location.href = url || fallback;
        });
      });
    });
    (root || document).querySelectorAll('a[data-latest-jdcloud]').forEach(function (a) {
      if (a.__latestBound) return;
      a.__latestBound = true;
      a.addEventListener('click', function (e) {
        var fallback = a.getAttribute('href');
        if (!fallback) return;
        e.preventDefault();
        latestStable(RELEASES_API_JDCLOUD).then(function (url) {
          window.location.href = url || fallback;
        });
      });
    });
  }
  bindLatestLinks(document);
  /* 语言切换会重写 FAQ 里的下载链接，重新绑定一次。 */
  var _applyLang = applyLang;
  applyLang = function (next) {
    _applyLang(next);
    bindLatestLinks(document);
  };
})();
