import esp32Img from '../assets/products/esp32-s3.svg';
import rp2350Img from '../assets/products/rp2350-pro.svg';
import stm32Img from '../assets/products/stm32-h7.svg';
import logicAnalyzerImg from '../assets/products/logic-analyzer.svg';
import pocketScopeImg from '../assets/products/pocketscope-dso.svg';
import multimeterImg from '../assets/products/oled-multimeter.svg';
import ganPsuImg from '../assets/products/gan-psu.svg';
import loraGatewayImg from '../assets/products/lora-gateway.svg';
import solderingIronImg from '../assets/products/soldering-iron.svg';
import mechKeyboardImg from '../assets/products/mech-keyboard.svg';
import macroPadImg from '../assets/products/macro-pad.svg';
import tb4HubImg from '../assets/products/tb4-hub.svg';

export const CATEGORIES = [
  'Microcontrollers',
  'Test & Debug',
  'Power & RF',
  'Dev Peripherals'
];

export const CATEGORY_META = [
  {
    name: 'Microcontrollers',
    tagline: 'Dual-core MCUs, SoCs & compute carriers',
    icon: 'cpu',
    count: 3
  },
  {
    name: 'Test & Debug',
    tagline: 'Analyzers, pocket scopes & OLED meters',
    icon: 'activity',
    count: 3
  },
  {
    name: 'Power & RF',
    tagline: 'GaN bench PSUs, LoRa gateways & tools',
    icon: 'zap',
    count: 3
  },
  {
    name: 'Dev Peripherals',
    tagline: 'Programmable decks, hubs & desk gear',
    icon: 'keyboard',
    count: 3
  }
];

export const PRODUCTS = [
  {
    id: 'vc-mcu-01',
    slug: 'voltcore-esp32-s3-devkit',
    title: 'VoltCore ESP32-S3 DevKit',
    category: 'Microcontrollers',
    price: 24.99,
    rating: 4.9,
    reviews: 148,
    stock: 42,
    badge: 'Best Seller',
    image: esp32Img,
    imageAlt: 'VoltCore ESP32-S3 development board with gold pin headers, USB-C port, RF shield, and PCB antenna',
    shortDesc: 'Dual-core 240 MHz Wi-Fi + BLE 5 board with native USB-C and vector AI instructions.',
    description:
      'Engineered for rapid IoT prototyping and edge inference, the VoltCore ESP32-S3 pairs a dual-core Xtensa LX7 processor with 16 MB quad-SPI flash and 8 MB octal PSRAM. Breadboard-friendly gold headers, dual USB-C ports (JTAG + OTG), and onboard NeoPixel diagnostics make bring-up effortless.',
    specs: {
      Processor: 'Dual-core Xtensa LX7 @ 240 MHz',
      Memory: '512 KB SRAM, 8 MB Octal PSRAM',
      Flash: '16 MB Quad-SPI',
      Wireless: '2.4 GHz Wi-Fi 4 + Bluetooth 5 (LE)',
      'I/O Pins': '36 programmable GPIOs, 20 ADC',
      Interface: 'USB-C OTG + Native JTAG/UART',
      'Supply Voltage': '3.3V logic / 5V USB-C input',
      Dimensions: '57.1 × 28.0 mm'
    }
  },
  {
    id: 'vc-mcu-02',
    slug: 'chronopi-rp2350-pro',
    title: 'ChronoPi RP2350 Pro',
    category: 'Microcontrollers',
    price: 32.5,
    rating: 4.8,
    reviews: 94,
    stock: 28,
    badge: 'New',
    image: rp2350Img,
    imageAlt: 'ChronoPi RP2350 Pro microcontroller board with castellated gold edge pads and dual-architecture QFN chip',
    shortDesc: 'Switchable ARM Cortex-M33 / RISC-V Hazard3 controller with 3 programmable PIO blocks.',
    description:
      'Built around the next-generation RP2350 silicon, the ChronoPi Pro lets you target either dual ARM Cortex-M33 or dual RISC-V Hazard3 cores at up to 150 MHz. Castellated edges support direct surface-mount carrier integration while the 3-pin SWD header streamlines real-time debugging.',
    specs: {
      Processor: 'Dual Cortex-M33 / Hazard3 @ 150 MHz',
      Memory: '520 KB on-chip SRAM',
      Flash: '16 MB QSPI NOR Flash',
      'PIO Blocks': '3 PIO blocks (12 state machines)',
      'I/O Pins': '30 multi-function GPIOs, 4 ADC',
      Security: 'Arm TrustZone, SHA-256, OTP',
      Interface: 'USB-C 2.0 FS + 3-pin SWD',
      Dimensions: '51.0 × 21.0 mm'
    }
  },
  {
    id: 'vc-mcu-03',
    slug: 'nexustm32-h7-compute',
    title: 'NexuSTM32 H7 Compute',
    category: 'Microcontrollers',
    price: 68.0,
    rating: 4.7,
    reviews: 61,
    stock: 14,
    badge: 'Pro',
    image: stm32Img,
    imageAlt: 'NexuSTM32 H7 high-density compute carrier module with dual board-to-board connectors and STM32H7 processor',
    shortDesc: '550 MHz Cortex-M7 compute module with double-precision FPU, Ethernet, and dual CAN-FD.',
    description:
      'Designed for robotics controllers, industrial HMIs, and real-time DSP audio engines, the NexuSTM32 H7 Compute delivers 550 MHz performance with tightly coupled memory, hardware JPEG acceleration, and high-density mezzanine headers ready for custom carrier boards.',
    specs: {
      Processor: 'ARM Cortex-M7 @ 550 MHz (DP-FPU)',
      Memory: '1 MB internal SRAM + 32 MB SDRAM',
      Flash: '1 MB internal + 64 MB Octo-SPI',
      Connectivity: '10/100 Ethernet MAC, 2× CAN-FD',
      'Display I/F': 'LTDC RGB + MIPI-DSI',
      Timers: '17 timers including motor-control PWM',
      'Operating Temp': '-40°C to +85°C industrial grade',
      Dimensions: '48.0 × 48.0 mm'
    }
  },
  {
    id: 'vc-tst-01',
    slug: 'logicsweep-16ch-analyzer',
    title: 'LogicSweep 16-Ch Analyzer',
    category: 'Test & Debug',
    price: 149.0,
    rating: 4.9,
    reviews: 203,
    stock: 19,
    badge: 'Top Pick',
    image: logicAnalyzerImg,
    imageAlt: 'LogicSweep 16-channel aluminum logic analyzer with live protocol waveform display and color-coded probe leads',
    shortDesc: '500 MS/s CNC-milled USB-C logic analyzer with hardware-triggered protocol decoders.',
    description:
      'Capture high-speed SPI flashes, glitchy I2C sensors, and CAN bus bursts without losing a sample. Housed in anodized aluminum, LogicSweep streams 16 digital channels over USB 3.2 with adjustable logic thresholds from 1.2V to 5.5V and open-format Sigrok / CSV export.',
    specs: {
      Channels: '16 digital channels (4 selectable thresholds)',
      'Max Sample Rate': '500 MS/s (4-ch) / 200 MS/s (16-ch)',
      'Input Range': '1.2V – 5.5V CMOS / TTL compatible',
      Decoders: 'SPI, I2C, UART, CAN, I2S, JTAG, 1-Wire',
      Protection: '±25V ESD & over-voltage clamped',
      'Host Link': 'USB 3.2 Gen 1 Type-C',
      Enclosure: 'CNC anodized aluminum (108 g)',
      Included: '20 micro-grabber clips & braided cable'
    }
  },
  {
    id: 'vc-tst-02',
    slug: 'pocketscope-100mhz-dso',
    title: 'PocketScope 100MHz DSO',
    category: 'Test & Debug',
    price: 219.0,
    rating: 4.8,
    reviews: 112,
    stock: 9,
    badge: 'Featured',
    image: pocketScopeImg,
    imageAlt: 'PocketScope 100MHz dual-channel handheld digital oscilloscope displaying orange and blue sine waveforms',
    shortDesc: 'Ultra-slim dual-channel 100 MHz oscilloscope with 1 GS/s sampling and USB-C PD battery.',
    description:
      'Leave the bulky bench scope behind during field service. PocketScope packs a crisp 4.3-inch IPS display, dual isolated BNC inputs, real-time FFT spectrum analysis, and a 6-hour rechargeable cell inside a rugged chassis that slips into any laptop sleeve.',
    specs: {
      Bandwidth: '100 MHz (dual analog channels)',
      'Sample Rate': '1 GS/s real-time',
      'Memory Depth': '16 Mpts per channel',
      Display: '4.3" IPS capacitive (800×480)',
      'Vertical Range': '5 mV/div – 10 V/div',
      Math: 'FFT, A±B, A×B, auto-measurements',
      Battery: '4000 mAh Li-Po (USB-C PD fast charge)',
      Weight: '420 g'
    }
  },
  {
    id: 'vc-tst-03',
    slug: 'trueohm-oled-multimeter',
    title: 'TrueOhm OLED Multimeter',
    category: 'Test & Debug',
    price: 89.0,
    rating: 4.6,
    reviews: 87,
    stock: 34,
    badge: null,
    image: multimeterImg,
    imageAlt: 'TrueOhm OLED digital multimeter showing 12.48 VDC with rotary range dial and shrouded banana jacks',
    shortDesc: '60,000-count True-RMS multimeter with high-contrast OLED readout and BLE data logging.',
    description:
      'Read tiny microamp sleep currents on battery-powered sensors with clarity even in dim server racks. TrueOhm combines 0.05% basic DC accuracy, ultra-fast continuity latching, and encrypted Bluetooth streaming to export CSV traces straight to your terminal.',
    specs: {
      Counts: '60,000 True-RMS display',
      'Basic Accuracy': '±(0.05% + 2 digits) DC voltage',
      Current: 'µA / mA / 10 A fused ranges',
      Resistance: '0.01 Ω to 60 MΩ + capacitance',
      Safety: 'CAT III 600V / CAT II 1000V',
      Display: 'Dual-line amber OLED (170° viewing)',
      Logging: 'Bluetooth LE stream & 10,000-pt buffer',
      Power: '2× AA or rechargeable NiMH'
    }
  },
  {
    id: 'vc-pwr-01',
    slug: 'benchvolt-gan-psu-140w',
    title: 'BenchVolt GaN PSU 140W',
    category: 'Power & RF',
    price: 129.0,
    rating: 4.9,
    reviews: 175,
    stock: 16,
    badge: 'Best Seller',
    image: ganPsuImg,
    imageAlt: 'BenchVolt 140W GaN programmable desktop power supply with OLED voltage readout, rotary encoder, and banana outputs',
    shortDesc: 'Programmable 0–30V / 6A GaN bench supply with USB-C PD 3.1 EPR and live power graphs.',
    description:
      'Power dev kits, charge laptops, and safely current-limit prototypes from one compact aluminum unit. BenchVolt uses high-efficiency GaN switching with low-ripple linear post-regulation, programmable OVP/OCP cutoffs, and a SCPI command interface over USB.',
    specs: {
      'Max Output': '140W combined (USB-C PD 3.1 + Banana)',
      'Voltage Range': '0.5V – 30.0V (10 mV resolution)',
      'Current Limit': '0.01A – 6.00A (1 mA resolution)',
      Ripple: '< 12 mVpp at full load',
      Protections: 'OVP, OCP, OPP, OTP, reverse polarity',
      Display: '1.9" IPS live V/A/W telemetry graph',
      Control: 'Detented encoder + SCPI over USB-C',
      Dimensions: '122 × 76 × 48 mm'
    }
  },
  {
    id: 'vc-pwr-02',
    slug: 'loramesh-915-gateway',
    title: 'LoRaMesh 915MHz Gateway',
    category: 'Power & RF',
    price: 175.0,
    rating: 4.7,
    reviews: 53,
    stock: 7,
    badge: 'Low Stock',
    image: loraGatewayImg,
    imageAlt: 'LoRaMesh 915MHz 8-channel dual-antenna gateway with orange RF signal arcs and status LEDs',
    shortDesc: '8-channel SX1302 LoRaWAN concentrator with PoE, GPS PPS sync, and 15 km LOS range.',
    description:
      'Deploy resilient wide-area sensor networks for agriculture, campus telemetry, or off-grid mesh experiments. Powered by the Semtech SX1302 baseband and a Linux-ready host, LoRaMesh ships preloaded with open-source packet forwarders and optional ChirpStack templates.',
    specs: {
      Transceiver: 'Semtech SX1302 (8 concurrent channels)',
      Frequency: 'US915 / AU915 ISM band (902–928 MHz)',
      'TX Power': 'Up to +27 dBm conducted',
      Range: 'Up to 15 km rural line-of-sight',
      Antennas: '2× 5 dBi SMA high-gain fiberglass',
      Networking: 'Gigabit PoE (802.3af) + Wi-Fi 6',
      Timing: 'Integrated GNSS with PPS timestamp',
      Enclosure: 'IP65 anodized alloy housing'
    }
  },
  {
    id: 'vc-pwr-03',
    slug: 'fluxtip-usb-c-soldering-iron',
    title: 'FluxTip USB-C Iron Pro',
    category: 'Power & RF',
    price: 74.5,
    rating: 4.8,
    reviews: 241,
    stock: 51,
    badge: 'Popular',
    image: solderingIronImg,
    imageAlt: 'FluxTip USB-C PD soldering iron showing 350°C OLED temperature readout and glowing conical tip',
    shortDesc: '100W USB-C PD smart soldering iron reaching 350°C in 6 seconds with PID tip control.',
    description:
      'Open-source IronOS firmware meets ergonomic CNC aluminum. FluxTip heats cartridge tips in seconds from any PD power bank, automatically sleeps when placed on the bench via its accelerometer, and delivers rock-steady thermal recovery across heavy ground planes.',
    specs: {
      'Max Power': '100W via USB-C PD 3.0 (28V EPR ready)',
      'Heat-Up Time': '~6 seconds (30°C to 350°C)',
      'Temp Range': '100°C – 450°C (±1°C PID stability)',
      Firmware: 'Open-source IronOS (USB-C upgradable)',
      Sensors: '3-axis IMU auto-sleep & wake',
      Display: '128×32 high-brightness OLED',
      Tips: 'Includes K-knife & fine BC2 cartridge',
      Cable: '1.5 m heat-resistant silicone PD cable'
    }
  },
  {
    id: 'vc-per-01',
    slug: 'hexkey-65-mech-keyboard',
    title: 'HexKey 65% Ortho Deck',
    category: 'Dev Peripherals',
    price: 189.0,
    rating: 4.9,
    reviews: 129,
    stock: 12,
    badge: 'Limited',
    image: mechKeyboardImg,
    imageAlt: 'HexKey 65% CNC aluminum mechanical keyboard with matte carbon keycaps and signature orange Esc and Enter accents',
    shortDesc: 'Gasket-mounted CNC 65% mechanical deck with QMK/VIA layers and hot-swap sockets.',
    description:
      'Tuned for deep coding sessions and rapid layer switching, HexKey combines a bead-blasted 6063 aluminum chassis, silicone gasket dampening, and south-facing Kailh hot-swap sockets. Program vim arrows, tmux chords, and debug macros straight from open QMK/VIA firmware.',
    specs: {
      Layout: '65% compact ANSI / Ortho plate options',
      Case: 'Bead-blasted 6063 CNC aluminum',
      Mount: 'Dual-stage silicone gasket mount',
      Switches: 'Hot-swap 5-pin (Tactile Orange 62g)',
      Keycaps: 'Double-shot PBT matte carbon profile',
      Firmware: 'QMK / VIA open-source programmable',
      Polling: '1000 Hz USB-C coiled cable',
      Weight: '1.42 kg'
    }
  },
  {
    id: 'vc-per-02',
    slug: 'macrolink-rotary-pad',
    title: 'MacroLink Rotary Pad',
    category: 'Dev Peripherals',
    price: 58.0,
    rating: 4.6,
    reviews: 76,
    stock: 26,
    badge: 'New',
    image: macroPadImg,
    imageAlt: 'MacroLink programmable macropad featuring six mechanical keys, orange accent cap, and knurled aluminum rotary encoder',
    shortDesc: '6-key hot-swap macropad with detented aluminum encoder for builds, scrubs & audio.',
    description:
      'Trigger CI builds, step through GDB breakpoints, or scrub waveforms with a twist. MacroLink fits beside any keyboard and stores 8 full profile layers in onboard flash with an addressable status LED strip that reflects active build state or layer index.',
    specs: {
      Keys: '6 hot-swap mechanical keys (linear 45g)',
      Encoder: '24-detent aluminum rotary w/ push click',
      Layers: '8 onboard layers + per-key RGB',
      Firmware: 'ZMK & QMK/VIA compatible',
      Connectivity: 'USB-C detachable braided lead',
      Feedback: '8-zone addressable LED progress bar',
      Enclosure: 'Weighted matte carbon alloy',
      Dimensions: '98 × 72 × 28 mm'
    }
  },
  {
    id: 'vc-per-03',
    slug: 'dockmatrix-tb4-hub',
    title: 'DockMatrix TB4 Dev Hub',
    category: 'Dev Peripherals',
    price: 164.0,
    rating: 4.7,
    reviews: 98,
    stock: 22,
    badge: null,
    image: tb4HubImg,
    imageAlt: 'DockMatrix Thunderbolt 4 desktop hub with dual TB4 ports, USB-A 10Gbps, SD UHS-II reader, and 2.5GbE port',
    shortDesc: 'Single-cable 40 Gbps Thunderbolt 4 station with 96W host charging and 2.5GbE LAN.',
    description:
      'Keep oscilloscopes, programmers, flash readers, and dual 4K60 monitors tethered behind one clean Thunderbolt 4 cable. DockMatrix maintains rock-solid bus power across all downstream ports while delivering 96W sustained Power Delivery to your workstation.',
    specs: {
      Bandwidth: '40 Gbps Thunderbolt 4 (USB4 compatible)',
      'Host Charging': 'Up to 96W sustained USB-C PD',
      Displays: 'Dual 4K @ 60 Hz or single 8K @ 30 Hz',
      Downstream: '3× TB4, 3× USB-A 10Gbps, 1× Audio',
      Network: '2.5 Gigabit Ethernet (RJ45)',
      Storage: 'SD 4.0 UHS-II reader (312 MB/s)',
      Chassis: 'Fin-cooled brushed carbon aluminum',
      Dimensions: '198 × 74 × 28 mm'
    }
  }
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((item) => item.slug === slug) ?? null;
}

export function getProductById(id) {
  return PRODUCTS.find((item) => item.id === id) ?? null;
}
