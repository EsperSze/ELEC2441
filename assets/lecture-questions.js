window.elecLectureQuestions = [
  {
    "number": 1,
    "title": "Computer organization and performance",
    "items": [
      {
        "prompt": "Which measurement would directly test Moore’s observation as introduced in LT1?",
        "options": [
          "The number of instructions needed by a fixed algorithm",
          "The clock cycles needed by each machine instruction",
          "The transistor count on a dense integrated circuit over successive generations",
          "The average energy per instruction on one CPU",
          "The elapsed time of a single database query"
        ],
        "answer": 2,
        "explanation": "Moore’s observation tracks how many transistors fit on a chip. A program’s speed also depends on how those transistors are used.",
        "page": 6
      },
      {
        "prompt": "A controller is integrated into a camera to run its focusing and exposure routines. Which feature best identifies it as an embedded system?",
        "options": [
          "Its processor must have a single core.",
          "Its hardware and related applications form one dedicated product.",
          "It communicates with several external computers.",
          "Its memory must retain every value when powered off.",
          "It must use a different instruction set from desktop computers."
        ],
        "answer": 1,
        "explanation": "The camera’s computing hardware is built around a particular set of closely related tasks. Core count and instruction set do not define this class.",
        "page": 9
      },
      {
        "prompt": "A university is choosing hardware for a service that runs large workloads and must stay available as demand grows. Which design priorities most closely match the lecture’s server category?",
        "options": [
          "Reliability and room to expand the system",
          "The lowest purchase price for a single desktop user",
          "Integration into one appliance for a fixed control task",
          "Dependence on a particular high-level programming language",
          "Maximum clock rate regardless of service interruptions"
        ],
        "answer": 0,
        "explanation": "Servers often use the same basic technologies as desktops, but supporting larger workloads makes dependability and expandability especially important.",
        "page": 9
      },
      {
        "prompt": "Two programs share memory and files on one computer. Which component allocates resources and enforces protected sharing?",
        "options": [
          "Compiler",
          "Assembler",
          "Arithmetic logic unit",
          "Operating system",
          "Network adapter"
        ],
        "answer": 3,
        "explanation": "Resource allocation and protected sharing are operating-system services. Compilers and assemblers translate programs.",
        "page": 16
      },
      {
        "prompt": "The same C source is built separately for two processors with different instruction sets. What makes this form of portability possible?",
        "options": [
          "Any machine instruction has the same encoding on both processors.",
          "Every compiled binary contains an interpreter for both targets.",
          "Both processors must have identical register files.",
          "Each target’s compiler can translate the source into instructions for that target.",
          "The source file already contains the instruction encodings for both processors."
        ],
        "answer": 3,
        "explanation": "Source can express the algorithm independently of the processor. Target-specific translation produces the machine instructions each processor understands.",
        "page": 18
      },
      {
        "prompt": "In the five-component organization, which pair belongs inside the datapath?",
        "options": [
          "Input unit and output unit",
          "Control unit and main memory",
          "Main memory and output unit",
          "Control unit and input unit",
          "Registers and arithmetic logic unit"
        ],
        "answer": 4,
        "explanation": "Registers hold operands and results, and the ALU operates on them. Both are functional units in the datapath.",
        "page": 19
      },
      {
        "prompt": "What does the stored-program model allow the processor to obtain from memory?",
        "options": [
          "Only operands, with every instruction fixed in control wiring",
          "Only instructions, with all operands held permanently in registers",
          "Both encoded instructions and their data",
          "Only addresses, with instructions supplied by input devices",
          "Only finished results, with programs supplied by the ALU"
        ],
        "answer": 2,
        "explanation": "Instructions have memory representations just as data do. The processor fetches instructions and uses them to operate on data.",
        "page": 20
      },
      {
        "prompt": "Which choice matches the memory technologies to their typical roles in the lecture?",
        "options": [
          "DRAM for on-chip cache and SRAM for main memory",
          "Flash for on-chip cache and SRAM for main memory",
          "SRAM for secondary storage and flash for main memory",
          "DRAM for secondary storage and flash for on-chip cache",
          "SRAM for on-chip cache and DRAM for main memory"
        ],
        "answer": 4,
        "explanation": "SRAM’s shorter access time suits caches. DRAM typically provides the larger main memory.",
        "page": 21
      },
      {
        "prompt": "A device must retain a saved setting after its power supply is disconnected. Which of these locations has that property without backup power?",
        "options": [
          "An SRAM cache line",
          "A DRAM cell",
          "A general-purpose CPU register",
          "Flash memory",
          "A clocked D flip-flop"
        ],
        "answer": 3,
        "explanation": "Flash is nonvolatile and retains stored information after power loss. The other choices depend on power to maintain their state.",
        "page": 22
      },
      {
        "prompt": "An idle computer on a local network executes part of another computer’s workload. Which benefit of networking does this illustrate most directly?",
        "options": [
          "Instruction-set compatibility",
          "Resource sharing",
          "Nonvolatile storage",
          "Increased clock frequency",
          "A shorter local clock period"
        ],
        "answer": 1,
        "explanation": "Idle CPU time is a resource another machine can use across the network, just as a network printer can be shared.",
        "page": 23
      },
      {
        "prompt": "A research group needs access to data held at laboratories in distant countries. Which network scope fits the links between the sites?",
        "options": [
          "A local area network confined to one building",
          "A processor’s memory bus",
          "A storage link inside one laboratory computer",
          "A peripheral link within one instrument",
          "A wide area network (WAN)"
        ],
        "answer": 4,
        "explanation": "A WAN connects geographically separated sites. Each laboratory can still use a LAN for its local devices.",
        "page": 23
      },
      {
        "prompt": "A web server completes 300 requests each second. A particular visitor waits 80 ms for a reply. What do the two measurements represent, respectively?",
        "options": [
          "Response time and throughput",
          "Throughput and response time",
          "Clock rate and CPU cycle time",
          "Instruction count and CPI",
          "System CPU time and user CPU time"
        ],
        "answer": 1,
        "explanation": "Throughput counts completed tasks per unit time. Response time follows one request from start to completion.",
        "page": 25
      },
      {
        "prompt": "An oscillator drives a processor at 2 GHz. How long is one processor clock period?",
        "options": [
          "0.5 ns",
          "2 ns",
          "0.5 ps",
          "2 μs",
          "500 ns"
        ],
        "answer": 0,
        "explanation": "Period is the reciprocal of frequency. One second divided by 2 × 10⁹ cycles gives 5 × 10⁻¹⁰ s, or 0.5 ns.",
        "page": 28
      },
      {
        "prompt": "A loop body contains four machine instructions and runs 25 times. Ignoring loop control and all other instructions, what instruction count enters the CPU-time equation?",
        "options": [
          "4",
          "25",
          "100",
          "29",
          "One count per distinct opcode"
        ],
        "answer": 2,
        "explanation": "The equation uses executed instructions. Each of the four instructions runs 25 times, so the dynamic count is 100.",
        "page": 31
      },
      {
        "prompt": "A trace contains 80 one-cycle instructions and 20 four-cycle instructions. What average CPI describes this trace?",
        "options": [
          "2.5",
          "4.0",
          "0.625",
          "1.6",
          "1.25"
        ],
        "answer": 3,
        "explanation": "The trace takes 80 × 1 + 20 × 4 = 160 cycles for 100 instructions. CPI is total cycles divided by executed instructions.",
        "page": 31
      },
      {
        "prompt": "A processor designer could raise the clock rate, but the cooling system can no longer remove the heat generated at the higher rate. Which design limit does this illustrate?",
        "options": [
          "The memory alignment restriction",
          "The processor’s instruction count",
          "The power wall",
          "The address-space limit",
          "The minimum cache-line size"
        ],
        "answer": 2,
        "explanation": "The power wall refers to practical constraints on power dissipation and cooling. These constraints can limit clock-frequency scaling.",
        "page": 36
      },
      {
        "prompt": "A server gains a second core and runs two independent jobs at once. Each job still takes 4 s. What can improve under these conditions?",
        "options": [
          "The number of completed jobs per second",
          "The response time of either individual job",
          "The clock frequency of each core",
          "The instruction count within either job",
          "The time required for one clock period"
        ],
        "answer": 0,
        "explanation": "Independent work can use the additional core. Two jobs in 4 s gives 0.5 jobs/s, even though each job still takes 4 s.",
        "page": 39
      },
      {
        "prompt": "Two CPU designs run the same machine instructions but have different circuits, costs and execution times. Which concept explains this?",
        "options": [
          "A shared instruction set architecture",
          "Equal average CPI",
          "Equal clock frequency",
          "The same physical datapath",
          "A shared memory chip"
        ],
        "answer": 0,
        "explanation": "The ISA defines what software can rely on. Different hardware implementations can satisfy that interface with different performance.",
        "page": 40
      },
      {
        "prompt": "An operating system lets an application read a file without specifying how the disk positions its head. Which principle does this illustrate?",
        "options": [
          "Duplication of hardware in every application",
          "Abstraction between layers",
          "Simultaneous execution on several cores",
          "One-to-one correspondence between source statements and instructions",
          "Encoding instructions as absolute memory addresses"
        ],
        "answer": 1,
        "explanation": "A layer provides an interface and hides lower-level implementation details. Here the application requests a file operation through that interface.",
        "page": 40
      }
    ]
  },
  {
    "number": 2,
    "title": "Computer operations and I/O",
    "items": [
      {
        "prompt": "A circuit specifies 0 to 0.5 V as logic LOW. Its input is 0.3 V. What does the receiver interpret?",
        "options": [
          "A third stored bit value",
          "A high-impedance output",
          "A logic 1 because the voltage is positive",
          "An undefined input until it reaches exactly 0 V",
          "A valid logic 0"
        ],
        "answer": 4,
        "explanation": "A digital logic level corresponds to a permitted range of voltages. Here 0.3 V lies within the specified LOW range.",
        "page": 3
      },
      {
        "prompt": "In the lecture’s Boolean notation, X + Y is written on a logic diagram. If X and Y are both 1, what is the value of this expression?",
        "options": [
          "10 because the two inputs are added as binary integers",
          "0 because + denotes exclusive OR here",
          "0 because + complements the common input",
          "1 because + denotes logical OR here",
          "High impedance because both inputs are asserted"
        ],
        "answer": 3,
        "explanation": "In Boolean algebra, + denotes OR. Its output is high if either or both inputs are high.",
        "page": 4
      },
      {
        "prompt": "An active-high NOR RS latch has Q = 1. What happens when both S and R are held at 0?",
        "options": [
          "Q resets to 0.",
          "Q toggles on every input delay.",
          "Q becomes high impedance.",
          "Q holds 1.",
          "Q takes the inverse of its previous value once."
        ],
        "answer": 3,
        "explanation": "With both inputs inactive, the latch’s feedback preserves its previous state.",
        "page": 7
      },
      {
        "prompt": "Why is asserting S and R together prohibited on the active-high NOR RS latch shown in LT2?",
        "options": [
          "It drives both outputs to high impedance.",
          "It drives both outputs low, so Q and its complement cease to be opposites.",
          "It always preserves the previous value of Q.",
          "It converts the latch into a rising-edge flip-flop.",
          "It causes the output to copy the clock level."
        ],
        "answer": 1,
        "explanation": "Each NOR gate produces 0 when it has a high input. Simultaneous set and reset force both outputs to 0.",
        "page": 7
      },
      {
        "prompt": "A gated, active-high latch changes state more than once during a single HIGH clock interval. What property permits this?",
        "options": [
          "While the gate is open, changes at the inputs can affect the output.",
          "The latch samples inputs only at the falling edge.",
          "The latch samples inputs only at the rising edge.",
          "The latch stores a separate bit for every input change.",
          "The HIGH clock interval forces the output to toggle continuously."
        ],
        "answer": 0,
        "explanation": "Level-sensitive storage can respond throughout its active level. An edge-triggered device samples at its designated edge.",
        "page": 8
      },
      {
        "prompt": "D is 1 at the rising edge of a positive-edge-triggered D flip-flop. D then goes to 0 midway to the next rising edge. What is Q just before that next edge?",
        "options": [
          "0, the latest D value",
          "1, the value sampled at the previous rising edge",
          "The inverse of D at the previous rising edge",
          "High impedance until the next rising edge",
          "The current clock level"
        ],
        "answer": 1,
        "explanation": "Q retains the sampled value between active edges, assuming ordinary timing requirements are met.",
        "page": 10
      },
      {
        "prompt": "A four-bit register can hold 16 different bit patterns. How many one-bit flip-flops are needed for the storage itself?",
        "options": [
          "2",
          "4",
          "8",
          "16",
          "32"
        ],
        "answer": 1,
        "explanation": "Each flip-flop stores one bit. Four stored bits yield 2⁴ = 16 possible patterns.",
        "page": 12
      },
      {
        "prompt": "A four-bit register currently holds 0101. Its data inputs show 1100 at a rising clock edge, but LOAD is 0. What should the register hold after this edge?",
        "options": [
          "0101",
          "1100",
          "0000",
          "0011",
          "1111"
        ],
        "answer": 0,
        "explanation": "LOAD enables writing. With the load disabled, the register keeps its previous bits even though the input pins show a different value.",
        "page": 12
      },
      {
        "prompt": "In a serial shift register, the input feeds Q1, Q1 feeds Q2, and Q2 feeds Q3. Initially (Q1,Q2,Q3) = (1,0,0). A 0 enters on one rising edge. What are the new outputs?",
        "options": [
          "(0,0,1)",
          "(0,0,0)",
          "(1,0,0)",
          "(1,1,0)",
          "(0,1,0)"
        ],
        "answer": 4,
        "explanation": "Each flip-flop samples the preceding stage’s old value at the same edge. The original 1 moves from Q1 to Q2 in one pulse.",
        "page": 13
      },
      {
        "prompt": "A device disables its tri-state output buffer while another device drives the shared wire HIGH. What is the disabled device doing to that wire?",
        "options": [
          "Actively driving LOW to indicate inactivity",
          "Presenting high impedance so the other driver can set the level",
          "Holding the wire at its previous level",
          "Driving HIGH to agree with the other device",
          "Producing a third data value for the receiver"
        ],
        "answer": 1,
        "explanation": "High-Z means the output effectively disconnects from the line. Another enabled driver can supply either logic level.",
        "page": 14
      },
      {
        "prompt": "An interface has a 16-bit parallel data bus and no other path for payload data. Ignoring handshakes, how many full-width transfers carry 48 bits?",
        "options": [
          "1",
          "2",
          "3",
          "6",
          "16"
        ],
        "answer": 2,
        "explanation": "Sixteen data lines carry 16 bits together in each transfer. Carrying 48 bits therefore takes three transfers.",
        "page": 16
      },
      {
        "prompt": "An output-enable signal is asserted at time t. Why does the receiver sample the data slightly later?",
        "options": [
          "The bus must become high impedance before the receiver can read it.",
          "The receiving device must first become bus master.",
          "The address bus has to copy the data back to the sender.",
          "The driver and wiring need time for the selected value to reach the receiver.",
          "The receiver has to enable its own output driver."
        ],
        "answer": 3,
        "explanation": "A real buffer has a turn-on delay and the signal takes time to propagate. The receiver samples while the driven data is valid.",
        "page": 17
      },
      {
        "prompt": "Exactly one of eight request lines is asserted. The next block needs a three-bit number identifying that line. Which circuit supplies it?",
        "options": [
          "A 3-to-8 decoder",
          "A serial shift register",
          "An 8-to-3 encoder",
          "A tri-state buffer",
          "A 1-to-8 demultiplexer"
        ],
        "answer": 2,
        "explanation": "An encoder maps the active input line to its binary index. The single-active-input assumption makes the result unambiguous.",
        "page": 20
      },
      {
        "prompt": "A CPU reads a particular memory cell. Which assignment correctly identifies the bus carrying each item?",
        "options": [
          "Cell location on the data bus, READ on the control bus, returned value on the address bus",
          "Cell location on the address bus, READ on the data bus, returned value on the control bus",
          "Cell location on the control bus, READ on the address bus, returned value on the data bus",
          "Cell location on the address bus, READ on the control bus, returned value on the data bus",
          "Cell location on the data bus, READ on the address bus, returned value on the control bus"
        ],
        "answer": 3,
        "explanation": "The address identifies the target, the control signal tells it what to do, and the data bus carries the value it returns.",
        "page": 27
      },
      {
        "prompt": "A hypothetical instruction dedicates 4 bits to the opcode and 16 bits to its address field. Which pair of limits follows directly?",
        "options": [
          "4 opcode patterns and 16 address patterns",
          "16 opcode patterns and 16,384 address patterns",
          "16 opcode patterns and 65,536 address patterns",
          "256 opcode patterns and 65,536 address patterns",
          "65,536 opcode patterns and 16 address patterns"
        ],
        "answer": 2,
        "explanation": "A field of n bits has 2ⁿ bit patterns. Apply this separately to each field.",
        "page": 33
      },
      {
        "prompt": "What does it mean for an I/O device’s registers to be memory-mapped?",
        "options": [
          "Their assigned addresses can be accessed using ordinary memory-access instructions.",
          "Their contents must be physically stored in main RAM.",
          "Every device transfer must use DMA.",
          "The device exchanges data only by interrupting the CPU.",
          "The device’s data register uses the same address as every RAM cell."
        ],
        "answer": 0,
        "explanation": "The address selects hardware on the I/O interface. Software can read or write the mapped register with a memory-access instruction.",
        "page": 44
      },
      {
        "prompt": "An input device has completed a read. Which register should the CPU read to obtain the incoming data byte?",
        "options": [
          "Control/status register (CSR)",
          "Interrupt vector register (IVR)",
          "Data buffer register (DBR)",
          "Program counter (PC)",
          "Processor status register (SR)"
        ],
        "answer": 2,
        "explanation": "The CSR carries commands and status. The device places the returned data in its DBR.",
        "page": 45
      },
      {
        "prompt": "A CPU repeatedly reads a device’s status while waiting for it to become ready. What is this activity called?",
        "options": [
          "Interrupt acknowledgment",
          "Polling",
          "Vector dispatch",
          "Bus arbitration",
          "Block transfer by DMA"
        ],
        "answer": 1,
        "explanation": "Polling discovers readiness by repeatedly checking status. In interrupt I/O, the device can signal readiness while the CPU does other work.",
        "page": 47
      },
      {
        "prompt": "In LT2’s vectored-interrupt example, a device asserts IRQ. Which comparison determines whether the CPU issues IACK?",
        "options": [
          "The device’s vector number against the CPU program counter",
          "The new byte in the data buffer against the previous byte",
          "The handler’s start address against the current stack pointer",
          "The number of pending bytes against the address-bus width",
          "Device priority against the current level in the CPU status register"
        ],
        "answer": 4,
        "explanation": "IRQ requests attention. In this example the CPU acknowledges only a request whose priority exceeds the current level recorded in its status register.",
        "page": 50
      },
      {
        "prompt": "In the LT2 interrupt example, what does the final RTI restore so the interrupted program can resume?",
        "options": [
          "The device’s CSR and DBR",
          "The interrupt vector number and its table entry",
          "The previous program counter and status register",
          "The bus grant and the interrupt request",
          "The received data byte and the device address"
        ],
        "answer": 2,
        "explanation": "The processor saved the PC and SR on the stack when it accepted the interrupt. RTI restores that execution context.",
        "page": 52
      },
      {
        "prompt": "One interrupt reports that a buffer holds 64 data items. If its handler uses one CPU load and one CPU store per item, how many transfer instructions does it still execute?",
        "options": [
          "128",
          "1",
          "2",
          "64",
          "256"
        ],
        "answer": 0,
        "explanation": "Batching reduces the number of interrupts. The CPU still moves each item, so 64 × 2 = 128 transfer instructions are needed.",
        "page": 53
      },
      {
        "prompt": "During the DMA block transfer in LT2, which unit generates the memory addresses and read/write signals for the individual items?",
        "options": [
          "CPU’s instruction decoder",
          "Peripheral’s interrupt vector register",
          "CPU’s program counter",
          "Interrupt service routine running on the CPU",
          "DMA controller"
        ],
        "answer": 4,
        "explanation": "The CPU sets up the transfer. The DMA controller then obtains the bus and carries out the individual transfers between the peripheral and memory.",
        "page": 54
      },
      {
        "prompt": "DREQ, DACK, BR and BG are drawn separately from the buses in the DMA diagram. To which bus do these signals conceptually belong?",
        "options": [
          "Control bus",
          "Address bus",
          "Data bus",
          "An extra interrupt-vector bus",
          "The data-buffer register’s internal bus"
        ],
        "answer": 0,
        "explanation": "Request, acknowledge, bus request and bus grant coordinate access. Drawing the lines separately makes the handshakes easier to see.",
        "page": 55
      }
    ]
  },
  {
    "number": 3,
    "title": "ARM instructions and addressing",
    "items": [
      {
        "prompt": "In the LT3 three-operand A32 form SUB r4, r1, r2, which operand names the explicit destination register?",
        "options": [
          "The second operand, r1",
          "The first operand, r4",
          "The third operand, r2",
          "Both source operands, r1 and r2",
          "An implicit accumulator outside the listed registers"
        ],
        "answer": 1,
        "explanation": "The form is SUB destination, first source, second source. The instruction writes r1 − r2 into r4.",
        "page": 7
      },
      {
        "prompt": "ARM’s three-operand arithmetic examples give the destination and both inputs in fixed positions. Which hardware-design principle does the lecture use this to illustrate?",
        "options": [
          "Memory capacity determines arithmetic precision.",
          "Parallelism requires a variable number of operands.",
          "Every operation must use an implicit accumulator.",
          "All instructions occupy separate instruction and data memories.",
          "Simplicity favors regularity."
        ],
        "answer": 4,
        "explanation": "A regular format gives the hardware predictable places to find the operands. This simplifies the equipment needed to interpret an instruction.",
        "page": 7
      },
      {
        "prompt": "Starting with four distinct values in registers, what is the minimum number of ordinary two-input ADD instructions to add all four, without shifting or using precomputed sums?",
        "options": [
          "1",
          "2",
          "3",
          "4",
          "5"
        ],
        "answer": 2,
        "explanation": "Each binary addition combines two partial values into one. Four separate values require three additions to produce one sum.",
        "page": 8
      },
      {
        "prompt": "Label TOTAL refers to a word at address 0x240 that holds 73. What do r0 and r1 contain after the two loads?",
        "options": [
          "r0 = 0x240 and r1 = 73",
          "r0 = 73 and r1 = 0x240",
          "r0 = 73 and r1 = 73",
          "r0 = 0x240 and r1 = 0x244",
          "r0 = 0x244 and r1 = 73"
        ],
        "answer": 0,
        "explanation": "In VisUAL2, =TOTAL gives the label’s address. Brackets tell the second load to read the word stored at that address.",
        "page": 9,
        "code": "LDR r0, =TOTAL\nLDR r1, [r0]"
      },
      {
        "prompt": "In a VisUAL2 program, what does DCD do in the declaration COUNT DCD 17?",
        "options": [
          "Loads 17 into the program counter whenever execution reaches COUNT",
          "Defines a word of data initialized to 17 at the label COUNT",
          "Adds 17 to the register that holds COUNT",
          "Reserves 17 consecutive words without initializing them",
          "Branches to byte address 17 when COUNT is encountered"
        ],
        "answer": 1,
        "explanation": "DCD declares initialized word data. A later load can use the label COUNT to locate that data.",
        "page": 9
      },
      {
        "prompt": "A value P is in memory and a value Q is in a register. Which sequence computes P + Q and leaves the answer back in P in the LT3 ARM model?",
        "options": [
          "Load P into a register, add Q to that register’s value, then store the sum to P.",
          "Add Q directly to the memory operand of ADD.",
          "Load P into a register and add Q, which updates P automatically.",
          "Store Q at P and then add P’s address to Q.",
          "Add P’s address to Q and store that value to P."
        ],
        "answer": 0,
        "explanation": "LDR brings the operand into the register file. Arithmetic produces a register result, and a separate STR updates memory.",
        "page": 12
      },
      {
        "prompt": "Under LT3’s word-alignment rule, which hexadecimal address can start a four-byte word?",
        "options": [
          "0x1031",
          "0x1036",
          "0x103A",
          "0x103C",
          "0x103F"
        ],
        "answer": 3,
        "explanation": "A word-aligned address is divisible by 4. The last hex digit C represents 12, whose lowest two bits are zero.",
        "page": 14
      },
      {
        "prompt": "The word 0x10203040 begins at address 0x100 on a big-endian machine. Which byte is at 0x101?",
        "options": [
          "0x10",
          "0x30",
          "0x40",
          "0x01",
          "0x20"
        ],
        "answer": 4,
        "explanation": "Big-endian storage places the most significant byte first. The four ascending addresses contain 10, 20, 30 and 40 in hexadecimal.",
        "page": 14
      },
      {
        "prompt": "Memory contains bytes 0xA0, 0xB1, 0xC2, 0xD3 at increasing addresses. What word does a little-endian load produce?",
        "options": [
          "0xA0B1C2D3",
          "0x0A1B2C3D",
          "0x3D2C1B0A",
          "0xD3C2B1A0",
          "0xB1A0D3C2"
        ],
        "answer": 3,
        "explanation": "The byte at the lowest address becomes the least significant byte of the word. Byte order changes while bit order within each byte stays intact.",
        "page": 15
      },
      {
        "prompt": "Why might a compiler keep a frequently reused intermediate result in a register?",
        "options": [
          "The value becomes nonvolatile until a store occurs.",
          "A register can hold a longer ARM word than memory can.",
          "Later arithmetic can reuse it without another load from memory.",
          "The register holds the result at all its former memory addresses.",
          "Register values are automatically visible as updated array elements."
        ],
        "answer": 2,
        "explanation": "Register access is fast and arithmetic can use a register directly. Storing and reloading a temporary adds memory traffic.",
        "page": 16
      },
      {
        "prompt": "The compiler has more simultaneously needed values than available registers. It temporarily saves one value to memory to free a register. What is this called?",
        "options": [
          "Sign extension",
          "Word alignment",
          "Byte ordering",
          "Register spilling",
          "Operand shifting"
        ],
        "answer": 3,
        "explanation": "A spilled value is kept in memory while its register is reused. The compiler can load it back into a register when needed.",
        "page": 18
      },
      {
        "prompt": "A signed 16-bit sample is stored in memory as 0xFFFE. Which instruction loads its value as −2 in a 32-bit register?",
        "options": [
          "LDRSH",
          "LDRH",
          "LDRB",
          "STRH",
          "STRB"
        ],
        "answer": 0,
        "explanation": "LDRSH loads a signed halfword and extends bit 15 into the upper 16 bits. The resulting word is 0xFFFFFFFE.",
        "page": 19
      },
      {
        "prompt": "A program must replace just one 16-bit field in memory using the low 16 bits of r1. Which store has the right width?",
        "options": [
          "STR",
          "STRB",
          "STRH",
          "LDRH",
          "LDRSH"
        ],
        "answer": 2,
        "explanation": "A halfword contains two bytes. STRH writes that width, leaving adjacent fields outside those two bytes untouched.",
        "page": 19
      },
      {
        "prompt": "The byte at the address in r2 is 0x84. Which pair of 32-bit results do LDRB and LDRSB produce, respectively?",
        "options": [
          "0xFFFFFF84 and 0x00000084",
          "0x00000084 and 0xFFFFFF84",
          "0x00000084 and 0x00000084",
          "0xFFFFFF84 and 0xFFFFFF84",
          "0x00000084 and 0x80000084"
        ],
        "answer": 1,
        "explanation": "A byte load with zero extension fills the new bits with zero. A signed byte load repeats bit 7, which is 1 in 0x84.",
        "page": 20
      },
      {
        "prompt": "Memory at the address in r0 holds 5 and r2 holds 9. In the classic ARM instruction shown, what are the final r1 and memory values?",
        "options": [
          "r1 = 9 and memory = 5",
          "r1 = 9 and memory = 9",
          "r1 = 5 and memory = 5",
          "r1 = 5 and memory = 9",
          "r1 = 14 and memory = 9"
        ],
        "answer": 3,
        "explanation": "SWP returns the old memory value in r1 and writes r2 to the same location as an atomic exchange.",
        "page": 20,
        "code": "SWP r1, r2, [r0]"
      },
      {
        "prompt": "What does the N in the ARM mnemonic MVN mean for a 32-bit source?",
        "options": [
          "Write a Boolean indicating whether the source is zero.",
          "Take the two’s-complement arithmetic negative of the source.",
          "Copy the source only when its sign bit is set.",
          "Keep the sign bit and complement only the magnitude bits.",
          "Complement every bit of the source before writing the result."
        ],
        "answer": 4,
        "explanation": "MVN means move NOT. It performs bitwise NOT over the entire machine word, producing a word-sized result.",
        "page": 20
      },
      {
        "prompt": "For a four-bit sign-and-magnitude integer, what do 0000 and 1000 represent?",
        "options": [
          "Zero and −8",
          "Zero and −7",
          "Two encodings of zero",
          "Zero and −1",
          "Zero and +8"
        ],
        "answer": 2,
        "explanation": "The first bit supplies the sign and the remaining three bits give magnitude zero in both patterns. This produces +0 and −0.",
        "page": 23
      },
      {
        "prompt": "The signed 8-bit pattern 1110 0101 is widened to 16 bits while preserving its two’s-complement value. What is the new pattern in hex?",
        "options": [
          "0x00E5",
          "0xE500",
          "0xFF1B",
          "0x8005",
          "0xFFE5"
        ],
        "answer": 4,
        "explanation": "Sign extension keeps the original byte E5 and fills the new upper bits with copies of its leading 1.",
        "page": 25
      },
      {
        "prompt": "r1 contains 0x80000002. What value reaches r0 after a logical right shift by one?",
        "options": [
          "0x40000001",
          "0xC0000001",
          "0x00000004",
          "0x80000001",
          "0x40000002"
        ],
        "answer": 0,
        "explanation": "LSR shifts all bits right, discards the former least significant bit and fills the new most significant bit with 0.",
        "page": 29,
        "code": "MOV r0, r1, LSR #1"
      },
      {
        "prompt": "r3 holds 2 and r5 holds 48. What controls the shift amount and what is written to r6?",
        "options": [
          "The register number 3 controls it, giving r6 = 6.",
          "The value in r3 controls it, giving r6 = 12.",
          "The value in r5 controls it, giving r6 = 0.",
          "The value in r3 is added first, giving r6 = 50.",
          "The register number 5 controls it, giving r6 = 1."
        ],
        "answer": 1,
        "explanation": "LSR r3 takes the shift count from r3. A logical right shift of 48 by two positions gives 12.",
        "page": 30,
        "code": "MOV r6, r5, LSR r3"
      }
    ]
  },
  {
    "number": 4,
    "title": "ARM assembly programs",
    "items": [
      {
        "prompt": "A high-level switch on an integer must work on the lecture's ARM machine even if the programmer uses no jump table. Which translation can select one of several case bodies?",
        "options": [
          "Perform one BL for every case body before reading the selector.",
          "Store the selector in lr and return through each case in order.",
          "Push the case constants on the stack and read the top word.",
          "Put each case value in the program counter in succession.",
          "Compare the selector with successive case constants and branch on a match."
        ],
        "answer": 4,
        "explanation": "A switch can be expressed as a sequence of if/else tests. Each comparison chooses a target block, and the no-match path can reach the default case.",
        "page": 9
      },
      {
        "prompt": "A loop implements while (a[i] == k) i++. At the instant the first unequal element is found, which quantity should the code preserve to report its index?",
        "options": [
          "The current i after incrementing it",
          "The address of a[i] counted in bytes",
          "The current i before incrementing it",
          "The value loaded from a[i]",
          "The difference a[i] minus k"
        ],
        "answer": 2,
        "explanation": "The failed equality test exits before the loop body executes. The counter still identifies the element that caused the exit.",
        "page": 7
      },
      {
        "prompt": "In an A32 conditional instruction, which statement describes the four-bit Cond field?",
        "options": [
          "It encodes the condition that the status flags must satisfy.",
          "It stores the current values of all four status flags.",
          "It identifies the register that holds the comparison result.",
          "It contains the low four bits of the branch target.",
          "It gives the number of subsequent instructions to skip."
        ],
        "answer": 0,
        "explanation": "Cond selects a test such as EQ or NE. The CPU evaluates that test against the current flags when deciding whether the instruction takes effect.",
        "page": 10
      },
      {
        "prompt": "In the lecture's A32 setting, what makes MOV pc, lr change the flow of the program?",
        "options": [
          "Writing r14 makes the next instruction conditional.",
          "Writing r15 changes the address from which execution continues.",
          "Reading lr automatically pops the stack.",
          "Reading pc resets the instruction counter to zero.",
          "Writing sp redirects the next instruction fetch."
        ],
        "answer": 1,
        "explanation": "The destination pc is r15, the program counter. Copying lr into it sends execution to the saved address.",
        "page": 9
      },
      {
        "prompt": "The recursive Accum routine subtracts 8 from sp and reserves a new frame on each entry. When Accum(4) calls Accum(3), what happens to Accum(4)'s saved argument?",
        "options": [
          "It moves automatically to the new frame at a lower address.",
          "The child overwrites it as soon as it saves the value 3.",
          "The saved argument moves to the caller's link register.",
          "It remains in the older frame at a higher address.",
          "The child's return address replaces it."
        ],
        "answer": 3,
        "explanation": "The stack grows down. Each active invocation has its own frame, so reserving the child's frame leaves the parent's saved words in place.",
        "page": 23
      },
      {
        "prompt": "A caller has four ordinary 32-bit integer arguments for the procedure in the LT4 template. Which registers carry those arguments into the procedure?",
        "options": [
          "r1 through r4",
          "r4 through r7",
          "r0 through r3",
          "r8 through r11",
          "r12 through r15"
        ],
        "answer": 2,
        "explanation": "The template uses r0, r1, r2 and r3 as the four argument registers. A callee can read them on entry.",
        "page": 14
      },
      {
        "prompt": "An A32 BL instruction occupies address 0x1000. It calls a routine at 0x1800. Which address does the routine need in lr to resume the caller?",
        "options": [
          "0x1000",
          "0x1004",
          "0x1008",
          "0x1800",
          "0x1804"
        ],
        "answer": 1,
        "explanation": "BL records the address immediately following the call. A32 instructions occupy four bytes, so returning resumes at 0x1004.",
        "page": 15
      },
      {
        "prompt": "In the descending stack used in the notes, sp is 0x2000 on entry. Which action reserves room for four 32-bit registers?",
        "options": [
          "Add 16 to sp, producing 0x2010.",
          "Subtract 4 from sp, producing 0x1FFC.",
          "Add 4 to sp, producing 0x2004.",
          "Subtract 16 from sp, producing 0x1FF0.",
          "Subtract 32 from sp, producing 0x1FE0."
        ],
        "answer": 3,
        "explanation": "Four words need 4 × 4 = 16 bytes. This stack grows towards lower addresses.",
        "page": 16
      },
      {
        "prompt": "A procedure reserves stack space and stores a register as shown. While sp still has the same value, which instruction retrieves the original r5?",
        "options": [
          "STR r5, [sp, #4]",
          "LDR r5, [sp, #8]",
          "ADD r5, sp, #4",
          "LDR sp, [r5, #4]",
          "LDR r5, [sp, #4]"
        ],
        "answer": 4,
        "explanation": "The saved value occupies the memory word at sp + 4. LDR reads the word back into r5, whereas ADD would only compute its address.",
        "page": 17,
        "code": "SUB sp, sp, #12\nSTR r5, [sp, #4]"
      },
      {
        "prompt": "A recursive procedure that was entered with BL executes another BL. Why does it save its incoming lr before the second call?",
        "options": [
          "The second BL replaces lr with a new return address.",
          "The second BL increments sp before entering the next call.",
          "The second BL writes its target into r0.",
          "The second BL restores the caller's flags from lr.",
          "The second BL stores the incoming lr to memory automatically."
        ],
        "answer": 0,
        "explanation": "One register cannot retain every active return address. Saving the incoming lr lets each invocation return to its own caller after a nested BL.",
        "page": 19
      },
      {
        "prompt": "In Accum(n), r0 initially holds n. Immediately after BL Accum returns from computing Accum(n−1), why move r0 to r12 before reloading the saved n into r0?",
        "options": [
          "To restore the caller's link register in a temporary register",
          "To keep the returned subtotal available for the final addition",
          "To convert the argument into a byte offset for the stack",
          "To clear the condition flags before loading the original n",
          "To reserve the next recursive call's stack frame"
        ],
        "answer": 1,
        "explanation": "The return value and the original argument both use r0 at different times. Copying the subtotal to r12 makes room to reload n and add the two values.",
        "page": 20
      },
      {
        "prompt": "For the lecture's positive-input recursive sum, Accum(1) returns 1 to Accum(2). What happens next in Accum(2)?",
        "options": [
          "It calls Accum(0) before adding its argument.",
          "It returns its saved argument 2 without performing an addition.",
          "It adds the address of Accum(1) to its saved argument.",
          "It adds its saved argument 2 to the returned 1.",
          "It adds 1 to the stack pointer and uses that value as the sum."
        ],
        "answer": 3,
        "explanation": "Each returning invocation combines its own saved n with the child's subtotal. Accum(2) therefore returns 3 to its caller.",
        "page": 26
      },
      {
        "prompt": "A callee uses r6 as a temporary. What value must it leave in r6 when it returns under the LT4 preservation convention?",
        "options": [
          "The last temporary value computed by the callee",
          "The same value as the result register r0",
          "The value r6 held on entry to the callee",
          "The return address originally supplied in lr",
          "The address of the callee's stack frame"
        ],
        "answer": 2,
        "explanation": "r6 is among the preserved variable registers. A callee that changes it must arrange to restore its incoming value.",
        "page": 29
      },
      {
        "prompt": "A caller needs the value currently in r12 again after calling a procedure. Which action follows the LT4 calling convention?",
        "options": [
          "The caller saves that value before BL and recovers it afterward.",
          "The caller expects r12 to retain its value in every callee.",
          "The caller uses B instead of BL to preserve every register.",
          "The callee always copies the incoming r12 into r0 on return.",
          "The caller reads the old value from the condition flags."
        ],
        "answer": 0,
        "explanation": "r12 is a scratch register. If its value must survive a call, the caller is responsible for keeping a copy.",
        "page": 30
      },
      {
        "prompt": "In a leaf procedure, every saved register has been reloaded, but sp still points to the bottom of its 16-byte frame. What remains to be done on the return path?",
        "options": [
          "Subtract 16 from sp to release the frame.",
          "Zero all 16 bytes, leaving sp where it is.",
          "Copy the value of sp into lr.",
          "Copy the value of lr into sp.",
          "Add 16 to sp to restore its entry value."
        ],
        "answer": 4,
        "explanation": "Reloading registers reads the saved bytes. For the descending stack in the notes, adding back the reserved byte count separately releases the frame.",
        "page": 30
      },
      {
        "prompt": "Which description matches the operand 12 in ADD r4, r5, #12?",
        "options": [
          "The contents of general register r12",
          "The memory word at address 12",
          "A displacement from the program counter",
          "A constant encoded in the instruction",
          "A value fetched from the stack"
        ],
        "answer": 3,
        "explanation": "The # prefix marks an immediate operand. The ALU adds the constant 12 to the contents of r5.",
        "page": 32
      },
      {
        "prompt": "In LT4's translation diagram, assembling x.s has finished, but the program still needs to be linked with another module. Which file has just been produced?",
        "options": [
          "A machine-code object module, x.o",
          "The original high-level source file, x.c",
          "An already linked executable, a.out",
          "A source-level listing of every library routine",
          "An executable image already placed in memory"
        ],
        "answer": 0,
        "explanation": "The assembler writes an object module. It contains machine instructions and can still contain references for the linker to resolve.",
        "page": 35
      },
      {
        "prompt": "Two compiled modules refer to one another's symbols. Which step in the lecture's build process combines the modules and resolves the reference?",
        "options": [
          "Compiling the C source",
          "Assembling the symbolic mnemonics",
          "Loading the executable into memory",
          "Decoding the first instruction",
          "Linking the object modules"
        ],
        "answer": 4,
        "explanation": "The linker combines object modules and resolves symbol references across them, including references to linked library routines.",
        "page": 35
      },
      {
        "prompt": "An executable has already been built. In the lecture's model, which component places its machine code at the proper memory locations so execution can start?",
        "options": [
          "Assembler",
          "Compiler",
          "Loader",
          "Linker",
          "ALU"
        ],
        "answer": 2,
        "explanation": "Once the executable is available, the loader places its code into memory for execution.",
        "page": 34
      },
      {
        "prompt": "A procedure has a loop and a local stack frame, but it calls no procedure, including itself. How is it classified?",
        "options": [
          "A recursive procedure",
          "A leaf procedure",
          "An interrupt handler",
          "A non-leaf procedure",
          "A library routine by definition"
        ],
        "answer": 1,
        "explanation": "A leaf procedure makes no procedure calls. Loop iterations and space for local data do not change that classification.",
        "page": 36
      }
    ]
  },
  {
    "number": 5,
    "title": "Computer arithmetic",
    "items": [
      {
        "prompt": "A fixed-width ALU must compute A − B using an adder with a carry input. Which inputs implement the lecture's two’s-complement subtraction method?",
        "options": [
          "A, unchanged B, and carry-in 1",
          "A, the bitwise inverse of B, and carry-in 1",
          "A, the bitwise inverse of B, and carry-in 0",
          "The bitwise inverse of A, unchanged B, and carry-in 1",
          "The bitwise inverses of A and B, and carry-in 0"
        ],
        "answer": 1,
        "explanation": "Negating B at a fixed width means inverting its bits and adding 1. The adder can therefore form A + (~B) + 1, using its carry input for the final 1.",
        "page": 4
      },
      {
        "prompt": "At four bits, 0100 + 1100 produces 1 0000. Treat the inputs as signed two’s-complement values. What does the leading 1 tell you?",
        "options": [
          "There was signed overflow, and the stored result represents −8.",
          "There was a borrow, and the signed result is negative.",
          "The signed result needs a fifth bit to represent +16.",
          "There was a carry out, and the stored signed result 0 is valid.",
          "The four stored zeros denote negative zero."
        ],
        "answer": 3,
        "explanation": "The inputs are +4 and −4, whose sum is 0. The extra bit is the unsigned carry out beyond the four-bit result.",
        "page": 4
      },
      {
        "prompt": "After the instruction below, which branch specifically tests whether the mathematical signed subtraction lay outside the 32-bit two’s-complement range?",
        "options": [
          "BVC",
          "BNE",
          "BMI",
          "BHS",
          "BVS"
        ],
        "answer": 4,
        "explanation": "SUBS updates the flags. BVS tests V = 1, the signed-overflow condition. The sign, equality and unsigned-comparison conditions test different properties.",
        "page": 5,
        "code": "SUBS r0, r1, r2"
      },
      {
        "prompt": "An unsigned shift-and-add multiplier encounters a 1 at bit position 3 of the multiplier. What contribution does that bit make to the product?",
        "options": [
          "Add the multiplicand shifted left by 1.",
          "Add the multiplier shifted left by 3.",
          "Add the multiplicand shifted left by 3.",
          "Add three unshifted copies of the multiplicand.",
          "Add the multiplicand shifted right by 3."
        ],
        "answer": 2,
        "explanation": "Bit position 3 has weight 2³ = 8. Its partial product is eight times the multiplicand.",
        "page": 6
      },
      {
        "prompt": "The lecture suggests using magnitudes first for a hand calculation of a signed product. For (−6) × (−3), which procedure implements that suggestion?",
        "options": [
          "Multiply 6 by 3 and give the result a negative sign.",
          "Add the two magnitudes and give the result a positive sign.",
          "Multiply 6 by 3 and give the result a positive sign.",
          "Treat both negative bit patterns as unsigned magnitudes.",
          "Shift 6 left by three places and give the result a positive sign."
        ],
        "answer": 2,
        "explanation": "The magnitude product is 18. Two negative inputs give a positive product, and the raw negative encodings are different from their unsigned magnitudes.",
        "page": 6
      },
      {
        "prompt": "A multiplier accepts an unsigned 6-bit value and an unsigned 5-bit value. What is the minimum result width that retains the exact product for every possible input pair?",
        "options": [
          "11 bits",
          "5 bits",
          "6 bits",
          "10 bits",
          "30 bits"
        ],
        "answer": 0,
        "explanation": "An n-bit by m-bit unsigned product fits in n + m bits. Here the maximum is 63 × 31 = 1,953, which exceeds the 10-bit maximum of 1,023.",
        "page": 7
      },
      {
        "prompt": "Two multiplier designs use the same binary partial products and keep enough result bits. What does combining partial products in parallel chiefly change?",
        "options": [
          "Which multiplier bits contribute partial products",
          "The mathematical sign of the product",
          "The number of bits required for the full product",
          "The positional weight of each multiplier bit",
          "How long the multiplication takes"
        ],
        "answer": 4,
        "explanation": "A parallel design overlaps the work of combining partial products. Their values, shifts and resulting full product follow the same arithmetic.",
        "page": 7
      }
    ]
  },
  {
    "number": 6,
    "title": "ARM processors and pipelines",
    "items": [
      {
        "prompt": "On the ARM7 diagram, an arrow from the ALU bus enters the register bank. What does that connection allow?",
        "options": [
          "Reading the second operand from the register bank",
          "Fetching an instruction from external memory",
          "Writing an ALU result into a destination register",
          "Sending a data address to the external address bus",
          "Shifting an operand before it enters the ALU"
        ],
        "answer": 2,
        "explanation": "A register-bank port is named from the bank's perspective. Data entering the bank through this connection can update the selected destination register.",
        "page": 4
      },
      {
        "prompt": "The ARM7 figure shows an address register outside the r0–r15 register bank. Which value can that address register hold?",
        "options": [
          "An address supplied by the PC or calculated by the ALU",
          "The condition flags generated by the most recent ALU operation",
          "The data word most recently returned by memory",
          "All 16 general registers concatenated together",
          "The shift amount for the next arithmetic instruction"
        ],
        "answer": 0,
        "explanation": "Instruction fetch needs a PC-derived address, and a load or store needs a data address. The address register can present either kind of address to memory.",
        "page": 4
      },
      {
        "prompt": "Which component of the ARM7 datapath can rotate the second operand before the ALU uses it?",
        "options": [
          "PC incrementer",
          "Address register",
          "Data-out register",
          "Instruction register",
          "Barrel shifter"
        ],
        "answer": 4,
        "explanation": "The barrel shifter sits on the second-operand path. During a rotate, bits leaving one end re-enter at the other end.",
        "page": 4
      },
      {
        "prompt": "An ARM7 instruction has been fetched. Which unit interprets its bit fields to tell the datapath which operation to perform?",
        "options": [
          "Register-bank write port",
          "Instruction decoder and control unit",
          "Address incrementer",
          "Data-in register",
          "Barrel shifter"
        ],
        "answer": 1,
        "explanation": "The decoder generates the control signals that select datapath actions. The selected datapath units then carry out those actions.",
        "page": 5
      },
      {
        "prompt": "The three combinational pipeline stages take 2 ns, 5 ns and 3 ns. Ignoring pipeline-register overhead, what is the shortest usable fixed clock period?",
        "options": [
          "2 ns",
          "3 ns",
          "10 ns",
          "5 ns",
          "10/3 ns"
        ],
        "answer": 3,
        "explanation": "Every stage must finish before the next active clock edge. The 5 ns stage sets the common period, even during cycles when that stage is empty.",
        "page": 6
      },
      {
        "prompt": "What holds one pipeline stage's intermediate result until the next stage takes it on a subsequent clock edge?",
        "options": [
          "A separate copy of the executable in data memory",
          "The program counter for that instruction",
          "The link register for that instruction",
          "An extra read port on the register bank",
          "A pipeline register at the stage boundary"
        ],
        "answer": 4,
        "explanation": "Pipeline registers hold intermediate values across clock boundaries. Their own timing overhead is one reason idealized stage-time calculations can be optimistic.",
        "page": 6
      },
      {
        "prompt": "In a full, unstalled ARM7 pipeline, instruction I₃ is being fetched. Which pair of activities can be occurring during the same cycle?",
        "options": [
          "I₃ is decoded and I₃ is executed.",
          "I₁ and I₂ are both decoded.",
          "I₂ is decoded and I₁ is executed.",
          "I₁ and I₂ are both executed.",
          "I₂ is fetched and I₁ is decoded."
        ],
        "answer": 2,
        "explanation": "The three stages work on three successive instructions. The oldest occupies execute, the next occupies decode, and the newest occupies fetch.",
        "page": 7
      },
      {
        "prompt": "Trace the second source operand r2 in this ARM7 instruction. Which route carries its value to the addition?",
        "options": [
          "Register bank → A-bus → PC incrementer → ALU",
          "Register bank → B-bus → ALU → barrel shifter",
          "Register bank → ALU bus → address register → ALU",
          "Register bank → B-bus → barrel shifter → ALU",
          "Register bank → A-bus → data-out register → ALU"
        ],
        "answer": 3,
        "explanation": "The B-bus supplies the barrel shifter. Its output is the second input to the ALU, while r1 arrives directly on the A-bus.",
        "page": 9,
        "code": "ADD r0, r1, r2, LSL #2"
      },
      {
        "prompt": "While an ARM7 ADD uses the main ALU, which hardware can advance the sequential instruction-fetch address?",
        "options": [
          "The dedicated PC incrementer",
          "The barrel shifter on the B-bus",
          "The register-bank write port alone",
          "The data-in register",
          "The multiply register"
        ],
        "answer": 0,
        "explanation": "A separate incrementer can advance the fetch address while the ALU processes the ADD operands.",
        "page": 10
      },
      {
        "prompt": "Why can separate instruction and data paths help an ARM9 execute a stream containing loads?",
        "options": [
          "The load's address can be omitted from its encoding.",
          "Fetching a later instruction can overlap reading data for an earlier load.",
          "Every loaded value can be written to both caches at once.",
          "The decode stage can use the data path to skip instruction fetch.",
          "A cache hit lets the processor remove the write-back stage."
        ],
        "answer": 1,
        "explanation": "An instruction fetch and a load's data access can demand memory in the same cycle. Separate paths reduce contention for a single port.",
        "page": 11
      },
      {
        "prompt": "Why provide address-incrementing hardware specifically for ARM9 multiple-register load and store instructions?",
        "options": [
          "To add each transferred word's value to the following word",
          "To increase the instruction's encoded register count",
          "To advance the PC once per transferred register",
          "To generate successive addresses for the transferred words",
          "To sign-extend each address before placing it in r15"
        ],
        "answer": 3,
        "explanation": "A multiple transfer accesses a sequence of memory locations. Dedicated address updates support the repeated stepping through those locations.",
        "page": 11
      },
      {
        "prompt": "Where are the source registers normally read in the five-stage ARM9 model, and where does a load calculate its effective address?",
        "options": [
          "Source registers in fetch, address in decode",
          "Source registers in execute, address in write-back",
          "Source registers in decode, address in execute",
          "Source registers in buffer/data, address in execute",
          "Source registers in decode, address in buffer/data"
        ],
        "answer": 2,
        "explanation": "ARM9's decode stage reads the register operands. The ALU then combines base and offset in execute, leaving the following stage for the memory access.",
        "page": 12
      },
      {
        "prompt": "What happens to an ordinary register-to-register ADD during the ARM9 buffer/data stage?",
        "options": [
          "Its ALU result is held for a cycle on its way to write-back.",
          "Its operands are fetched again through the data cache.",
          "Its ALU sum is recomputed using the memory address inputs.",
          "The sum is stored to the memory address held in the destination register.",
          "The instruction bypasses time in this stage and finishes in four cycles."
        ],
        "answer": 0,
        "explanation": "An ADD needs no data-memory transaction. Its result passes through the buffer/data stage so that it reaches write-back in the expected stage.",
        "page": 12
      },
      {
        "prompt": "An ARM9 LDR has just read its data word in the buffer/data stage. Which action occurs for that load in write-back?",
        "options": [
          "The effective address is sent to the instruction cache.",
          "The loaded data word is copied back into data memory.",
          "The base and offset are first combined by the ALU.",
          "The source-register numbers are decoded.",
          "The fetched data word is written to the destination register."
        ],
        "answer": 4,
        "explanation": "The earlier execute stage produced an address and the data stage obtained the word. Write-back delivers that word to the register named by the load.",
        "page": 12
      },
      {
        "prompt": "An ideal five-stage ARM9 pipeline starts empty. At the end of cycle 5, instruction 1 has just completed. During cycle 6, where is instruction 3?",
        "options": [
          "Buffer/data",
          "Write-back",
          "Execute",
          "Decode",
          "Fetch"
        ],
        "answer": 0,
        "explanation": "Instruction 3 is fetched in cycle 3 and decoded in cycle 4. It executes in cycle 5, uses buffer/data in cycle 6, and reaches write-back in cycle 7.",
        "page": 13
      },
      {
        "prompt": "In the lecture's ARM11 pipeline, which stage reads the register operands and issues the instruction?",
        "options": [
          "Decode (De)",
          "Issue (Iss)",
          "Fetch 2 (Fe2)",
          "Shift (Sh)",
          "Saturation (Sat)"
        ],
        "answer": 1,
        "explanation": "ARM11's diagram splits decode and issue. It places register reading in Iss, following De.",
        "page": 16
      },
      {
        "prompt": "Which activity is associated with Fetch 2 in the ARM11 pipeline described in LT6?",
        "options": [
          "Saturating a computed register result",
          "Writing the final value to the register file",
          "Shifting the second ALU operand",
          "Much of the branch prediction",
          "Issuing an instruction after reading its registers"
        ],
        "answer": 3,
        "explanation": "The lecture places most branch prediction in Fe2. This lets the front end select a likely instruction path early.",
        "page": 16
      },
      {
        "prompt": "Which ARM1176JZF-S component in the lecture is dedicated to accelerating floating-point arithmetic?",
        "options": [
          "The integer ALU",
          "The PC incrementer",
          "The saturation stage",
          "The instruction decoder",
          "The VFP coprocessor"
        ],
        "answer": 4,
        "explanation": "VFP stands for Vector Floating Point. The component provides hardware support for floating-point operations.",
        "page": 16
      },
      {
        "prompt": "An instruction specifies signed 8-bit saturation and produces an intermediate value of +138. What value illustrates the purpose of the ARM11 saturation stage?",
        "options": [
          "−118",
          "+10",
          "+127",
          "−128",
          "0"
        ],
        "answer": 2,
        "explanation": "Signed 8-bit values range from −128 to +127. Saturation clamps an out-of-range result to the nearest bound, so the positive overflow yields +127.",
        "page": 17
      },
      {
        "prompt": "Which term names the 64-bit execution state introduced with ARMv8 in the lecture?",
        "options": [
          "ARM1176JZF-S",
          "Cortex-A72",
          "Thumb",
          "AArch64",
          "VFP"
        ],
        "answer": 3,
        "explanation": "AArch64 names the 64-bit execution state. Cortex-A72 is an example of a processor core that implements it.",
        "page": 18
      },
      {
        "prompt": "The LT6 processor-family example pairs a Cortex CPU with an Immortalis GPU. Which task is a stated hardware capability of that GPU?",
        "options": [
          "Decoding the CPU's ARM instructions",
          "Maintaining the CPU's architectural program counter",
          "Restoring CPU registers after an interrupt",
          "Resolving symbols in an executable during linking",
          "Ray tracing for game graphics"
        ],
        "answer": 4,
        "explanation": "The lecture names graphics ray tracing as a hardware feature of the Immortalis-G715 GPU. The Cortex core in the example is a CPU.",
        "page": 19
      },
      {
        "prompt": "When the ARM7 barrel shifter rotates a 32-bit operand right by one bit, where does the old bit 0 appear in the rotated value?",
        "options": [
          "In bit 0 again",
          "In bit 1",
          "In bit 30",
          "In bit 31",
          "It is discarded and bit 31 becomes zero"
        ],
        "answer": 3,
        "explanation": "A rotation wraps around the ends of the operand. Bits 31 through 1 move down one position, and bit 0 becomes the new bit 31.",
        "page": 4
      },
      {
        "prompt": "An ARM7 store has calculated its destination address. Which register in the diagram supplies the word that leaves the processor on D[31:0]?",
        "options": [
          "The address register",
          "The program counter",
          "The data-out register",
          "The data-in register",
          "The multiply register"
        ],
        "answer": 2,
        "explanation": "The address register drives the address lines A[31:0]. For a store, the data-out register drives the separate data lines D[31:0] with the value to write.",
        "page": 4
      }
    ]
  },
  {
    "number": 7,
    "title": "Memory hierarchy",
    "items": [
      {
        "prompt": "A designer has a fixed area of silicon for memory. How does choosing DRAM instead of SRAM generally affect the number of bits that fit and the time needed to read them?",
        "options": [
          "More bits fit, and a read generally takes less time.",
          "More bits fit, and a read generally takes longer.",
          "Fewer bits fit, and a read generally takes longer.",
          "Fewer bits fit, and a read generally takes less time.",
          "The same number of bits fits, and only read time changes."
        ],
        "answer": 1,
        "explanation": "DRAM has higher storage density than SRAM and usually has longer access latency. The two technologies trade capacity per unit area against access speed.",
        "page": 4
      },
      {
        "prompt": "Why can a small fast cache noticeably improve access time even when a program occupies much more memory than the cache?",
        "options": [
          "Every instruction reserves an equal share of fast memory at startup.",
          "The hierarchy spreads consecutive accesses evenly across all levels.",
          "Adding cache reduces the physical access time of every DRAM cell.",
          "Many accesses concentrate on data and instructions used recently or nearby.",
          "The cache permanently contains one copy of every word in the program."
        ],
        "answer": 3,
        "explanation": "Locality concentrates a large share of accesses on a small working set. That set can fit in fast memory even when the whole program cannot.",
        "page": 12
      },
      {
        "prompt": "A hierarchy has L1, L2 and main memory. In the adjacent-level model, how does a block held only in main memory reach L1?",
        "options": [
          "Main memory supplies L1, and L1 first supplies L2.",
          "L1 copies an empty line to L2, which copies it to main memory.",
          "L2 receives the block only after the CPU has consumed it in L1.",
          "L1 and L2 each request separate copies directly from main memory.",
          "Main memory supplies L2, and L2 supplies L1."
        ],
        "answer": 4,
        "explanation": "In the model on this slide, data is copied between adjacent levels. L2 is the intervening level on a fill from main memory to L1.",
        "page": 5
      },
      {
        "prompt": "L1 fetches a 16-byte cache line to satisfy an 8-byte read wholly inside it. What determines the contents of the other eight bytes in the newly filled line?",
        "options": [
          "Their contents come from neighboring addresses in the same lower-level block.",
          "The cache fills them with zeros until the program asks for them.",
          "They retain whatever bytes occupied the evicted line.",
          "The cache fills them with the next eight bytes the CPU requests, wherever those are.",
          "They contain a second copy of the requested eight bytes."
        ],
        "answer": 0,
        "explanation": "A line fill copies the complete block. Those neighboring addresses might belong to the same array, to other data or to padding.",
        "page": 5
      },
      {
        "prompt": "A cache holds 4 KiB of data. Each line holds eight 4-byte words. How many distinct lines can it hold?",
        "options": [
          "32",
          "64",
          "128",
          "512",
          "1,024"
        ],
        "answer": 2,
        "explanation": "One line holds 8 × 4 = 32 bytes. The cache holds 4,096 ÷ 32 = 128 lines. Capacity counts stored data across all lines.",
        "page": 5
      },
      {
        "prompt": "A CPU supports unaligned loads. It reads four bytes starting at byte address 14 in a cache with aligned 16-byte lines. How many distinct lines contain the requested bytes?",
        "options": [
          "Two",
          "One",
          "Three",
          "Four",
          "Sixteen"
        ],
        "answer": 0,
        "explanation": "Addresses 14 and 15 belong to the line starting at 0. Addresses 16 and 17 belong to the line starting at 16. The four-byte load spans two blocks.",
        "page": 5
      },
      {
        "prompt": "A request misses L1 and finds the block in L2. Which pair of events should the two caches record for this request?",
        "options": [
          "A hit at both levels",
          "A miss at both levels",
          "An L1 hit and an L2 miss",
          "An L1 miss and no L2 access",
          "An L1 miss and an L2 hit"
        ],
        "answer": 4,
        "explanation": "Hit and miss are relative to the level being searched. L1 lacks the block, while L2 has it and supplies it.",
        "page": 6
      },
      {
        "prompt": "L1 receives 1,000 requests and forwards its 80 misses to L2. L2 serves 60 of those 80. What is L2’s hit rate among requests that actually reach L2?",
        "options": [
          "6%",
          "75%",
          "8%",
          "20%",
          "94%"
        ],
        "answer": 1,
        "explanation": "Use L2’s own requests as the denominator. Its local hit rate is 60 ÷ 80 = 75%. The original 1,000 requests were issued to L1.",
        "page": 6
      },
      {
        "prompt": "With separate instruction and data caches, the CPU executes LDR r0, [r1]. Which resources supply the encoded instruction and the word it reads, respectively, on cache hits?",
        "options": [
          "D-cache for the instruction, I-cache for the word",
          "I-cache for both the instruction and the word",
          "I-cache for the instruction, D-cache for the word",
          "D-cache for both the instruction and the word",
          "I-cache for the instruction, the register bank for the memory word"
        ],
        "answer": 2,
        "explanation": "Fetching LDR reads an instruction. Executing it reads data at the address in r1, so the same instruction can cause one lookup in each cache.",
        "page": 7
      },
      {
        "prompt": "An initially empty cache has four-word lines. A loop reads words 0, 1, 2 and 3 in that order. They occupy one aligned line and there are no evictions or prefetches. What does the cache observe?",
        "options": [
          "Four misses because each word is new",
          "Four hits because the addresses are consecutive",
          "Two misses alternating with two hits",
          "One miss followed by three hits",
          "One miss followed by three accesses that bypass the cache"
        ],
        "answer": 3,
        "explanation": "The first miss brings in the block containing all four words. Each subsequent request finds its word in that resident block.",
        "page": 6
      },
      {
        "prompt": "A trace labels some clock cycles as read stalls and others as write stalls. What qualifies a cycle for either category in the LT7 timing model?",
        "options": [
          "The processor is waiting for a memory operation during that cycle.",
          "A load or store instruction is anywhere in the pipeline during that cycle.",
          "A memory address is formed by the ALU during that cycle.",
          "A cache returns data during that cycle without delaying execution.",
          "An instruction includes the name of a memory-address register."
        ],
        "answer": 0,
        "explanation": "Stall cycles measure time the processor spends waiting. A memory operation that completes without slowing execution adds no stall cycles.",
        "page": 9
      },
      {
        "prompt": "A model estimates memory-stall cycles as accesses × miss rate × miss penalty. Which additional cost does LT7 assume is negligible in this simplified expression?",
        "options": [
          "The time lost on each read miss",
          "The number of instruction fetches",
          "Stalls caused by the write buffer",
          "The number of load and store instructions",
          "The cost of fetching a missing line"
        ],
        "answer": 2,
        "explanation": "The simplified calculation ignores extra waiting caused by the write buffer. Misses and their penalties are still included.",
        "page": 9
      },
      {
        "prompt": "A single cache serves ten requests to the same address. The first misses and the next nine hit. What is the cache’s hit rate for that trace?",
        "options": [
          "0/1, because the only distinct address initially missed.",
          "1/1, because the only distinct address was present at the end.",
          "9/9, because only accesses after the first fill count.",
          "9/10, because all ten requests count separately.",
          "1/10, because only one request brought data from the next level."
        ],
        "answer": 3,
        "explanation": "The denominator counts accesses, including repeated accesses to the same address. Nine of the ten accesses were hits.",
        "page": 6
      },
      {
        "prompt": "In LT7’s idealized comparison, a ‘perfect cache’ is substituted for the original cache. Which part of the program’s execution time remains?",
        "options": [
          "Extra time spent waiting for instruction-cache misses.",
          "Time for executing the instructions at the processor’s base CPI.",
          "Extra time spent waiting for data-cache misses.",
          "Only the time spent on loads and stores.",
          "Only the time spent on arithmetic instructions."
        ],
        "answer": 1,
        "explanation": "A perfect cache has no misses in this model. Its CPU time still includes the base cost of fetching and executing the entire instruction stream.",
        "page": 11
      }
    ]
  },
  {
    "number": 8,
    "title": "Multiprocessors and GPUs",
    "items": [
      {
        "prompt": "Which configuration meets LT8’s minimum hardware requirement for a multiprocessor computer?",
        "options": [
          "One processor executing two separate programs",
          "One processor with separate instruction and data caches",
          "Two processor cores in one system",
          "One processor dividing execution into five pipeline stages",
          "One processor reading two register operands per cycle"
        ],
        "answer": 2,
        "explanation": "The definition counts processors. Two cores supply two processors on one chip. Extra jobs, cache ports or pipeline stages do not create another processor.",
        "page": 3
      },
      {
        "prompt": "Eight processors serve independent requests. One fails, and the other seven continue serving users at a lower rate. Which property does continued service demonstrate?",
        "options": [
          "Scalability",
          "Peak throughput",
          "Single-request latency",
          "Vector width",
          "Availability"
        ],
        "answer": 4,
        "explanation": "Availability concerns whether the service is operating when needed. A system designed to tolerate a failed processor can remain available at reduced capacity.",
        "page": 3
      },
      {
        "prompt": "One team runs four independent simulations on four processors. Another splits one simulation’s grid across four processors to produce a single forecast. Which team demonstrates job-level parallelism?",
        "options": [
          "The first team, because each processor runs an independent program.",
          "The second team, because each processor owns a section of one grid.",
          "Both teams, because each uses the same number of processors.",
          "Only the team whose processors share a physical chip.",
          "Only the team whose processors use a common data file."
        ],
        "answer": 0,
        "explanation": "Job-level or process-level parallelism runs independent jobs at the same time. Splitting one calculation among several processors exploits parallelism within that program.",
        "page": 3
      },
      {
        "prompt": "Three computers, each with its own operating system, cooperate over a LAN and act as one large processing resource. Which term describes the collection?",
        "options": [
          "Multicore chip",
          "Cluster",
          "Vector processor",
          "Single-core pipeline",
          "Register bank"
        ],
        "answer": 1,
        "explanation": "A cluster combines separate networked computers into one computing resource. A multicore chip places several processor cores on the same integrated circuit.",
        "page": 4
      },
      {
        "prompt": "A cluster has four computer nodes. Each node contains two quad-core processor chips. If a report lists nodes, physical chips and processor cores separately, what counts should it show, in that order?",
        "options": [
          "4, 32, 8",
          "8, 4, 32",
          "4, 8, 16",
          "4, 4, 32",
          "4, 8, 32"
        ],
        "answer": 4,
        "explanation": "Each computer is one cluster node. Four nodes × two chips gives eight chips, and eight chips × four cores gives 32 cores.",
        "page": 4
      },
      {
        "prompt": "A parallel program has two runnable workers on one core. The operating system alternates between them. What does this example show?",
        "options": [
          "Two workers imply that two instructions execute simultaneously.",
          "Each worker must occupy a separate physical processor.",
          "A parallel program can run on sequential hardware by interleaving work.",
          "Interleaving makes the workers a single SIMD instruction.",
          "A second core is required before either worker can run."
        ],
        "answer": 2,
        "explanation": "Multiple workers can make progress through scheduling on one core. Simultaneous execution on different processors is a separate hardware capability.",
        "page": 4
      },
      {
        "prompt": "A team wants to test whether its parallel solver scales as processors are added. Which experiment directly addresses that question?",
        "options": [
          "Measure the same solver on a fixed problem with 1, 2, 4 and 8 processors.",
          "With one processor, increase the clock frequency and time the solver.",
          "With four processors, vary cache size and measure memory stall time.",
          "With four processors, change compiler settings and compare runtimes.",
          "Measure peak instructions per second of one processor with a benchmark."
        ],
        "answer": 0,
        "explanation": "Scalability describes how program performance changes as more processors take part. A single timing cannot reveal that relationship.",
        "page": 4
      },
      {
        "prompt": "A researcher requests cloud compute capacity for a short analysis and releases it after the run. Which aspect of the lecture’s cloud model is illustrated?",
        "options": [
          "Permanent assignment of a computer to every client",
          "On-demand provision of computing resources",
          "Distribution of instructions across vector lanes",
          "Parallel execution of every phase of an analysis",
          "Replication of every program onto the client device"
        ],
        "answer": 1,
        "explanation": "On-demand access lets the user obtain capacity when the workload requires it. It describes how resources are supplied, independently of how the program executes.",
        "page": 5
      },
      {
        "prompt": "A student submits an analysis to a cloud service. Under LT8’s model, who determines the physical location of the infrastructure that runs it?",
        "options": [
          "The compiler that translates the analysis",
          "The scheduler inside the student’s laptop",
          "The service provider",
          "The author of the analysis algorithm",
          "The network router that receives the first packet"
        ],
        "answer": 2,
        "explanation": "The provider manages the physical infrastructure. A customer may select a service region while the provider handles the machines that host the work.",
        "page": 5
      },
      {
        "prompt": "Which task matches the GrepTheWeb example used to illustrate a large-scale cloud workload?",
        "options": [
          "Track a selected face across a sequence of video frames.",
          "Train an image classifier from a labeled satellite dataset.",
          "Provide local storage for files created by a mobile device.",
          "Find documents matching a specified text pattern across a large collection.",
          "Compute a vector sum inside a single processor register."
        ],
        "answer": 3,
        "explanation": "The example searches a large collection of web documents using specified terms or regular expressions. It illustrates processing across a large dataset.",
        "page": 5
      },
      {
        "prompt": "A cloud application sends machine-learning computations to a GPU cluster in its backend. What is the GPU cluster’s role?",
        "options": [
          "Distribute incoming requests to the appropriate service endpoint.",
          "Retain training records between jobs as persistent storage.",
          "Allocate cloud machines and release them after a job finishes.",
          "Transfer batches of input data from the client to the service.",
          "Perform parallel numerical operations for training or prediction."
        ],
        "answer": 4,
        "explanation": "The backend cluster supplies compute capacity for workloads such as machine learning and analytics. The word ‘graphics’ in GPU does not limit its tasks to displaying images.",
        "page": 6
      },
      {
        "prompt": "A managed ML service first fits a model using labeled satellite images, then applies the fitted model to a new image. What are these two operations called, in order?",
        "options": [
          "Prediction, then training",
          "Training, then prediction",
          "Training, then another round of training",
          "Data acquisition, then model training",
          "Model deployment, then data labeling"
        ],
        "answer": 1,
        "explanation": "Training estimates the model from examples. Prediction uses the fitted model to produce an output for new input.",
        "page": 6
      },
      {
        "prompt": "One app must follow a face across video frames. Another must identify the language of text typed by a user. Which pair of framework roles matches LT8?",
        "options": [
          "Vision for the frames and Natural Language for the text",
          "Natural Language for the frames and Vision for the text",
          "Vision for both the frames and the text analysis",
          "Natural Language for both the frames and the text analysis",
          "A cloud document search for the frames and Vision for the text"
        ],
        "answer": 0,
        "explanation": "LT8 assigns face and object tracking to Vision. It assigns analysis of text and language-specific metadata to Natural Language.",
        "page": 7
      },
      {
        "prompt": "LT8 describes support vector machines and tree ensembles alongside Core ML 2. How do those terms relate?",
        "options": [
          "They are cloud services that provide hosting for the framework.",
          "They are hardware accelerators on which the framework must run.",
          "They are the two stages the framework performs for every prediction.",
          "They are model families that the framework can integrate into apps.",
          "They are programming interfaces for video tracking and text analysis."
        ],
        "answer": 3,
        "explanation": "A support vector machine and a tree ensemble are different kinds of trained model. LT8 lists both to illustrate the framework’s support for several model families.",
        "page": 6
      }
    ]
  },
  {
    "number": 9,
    "title": "AIoT and smart applications",
    "items": [
      {
        "prompt": "Which system most directly illustrates the link between computation and a physical process in LT9’s definition of IoT?",
        "options": [
          "A compiler translates an irrigation program into machine instructions.",
          "A public website displays a drawing of irrigation pipes.",
          "A simulator generates soil moisture values from a mathematical model alone.",
          "Networked soil probes report moisture so a controller can adjust irrigation.",
          "A spreadsheet sorts a list of farms by postal address."
        ],
        "answer": 3,
        "explanation": "The probes sense a physical condition and the controller can change it. The other activities can run entirely on digital representations.",
        "page": 3
      },
      {
        "prompt": "A greenhouse controller reads a temperature, compares it with a set point and opens a vent. Which action is the control step acting on the physical process?",
        "options": [
          "Opening the vent",
          "Sampling the temperature sensor",
          "Comparing the reading with the set point",
          "Recording the measurement time",
          "Transmitting the measurement to a dashboard"
        ],
        "answer": 0,
        "explanation": "Opening the vent changes the greenhouse. Sampling senses a condition, comparison computes a decision, and a log or message communicates information.",
        "page": 3
      },
      {
        "prompt": "A distributed sensor controller must remain usable when measurements are noisy and must also react before a deadline. Which qualities correspond to those requirements, in that order?",
        "options": [
          "Responsiveness, then robustness",
          "Robustness, then responsiveness",
          "Connectivity, then distribution",
          "Distribution, then robustness",
          "Robustness, then connectivity"
        ],
        "answer": 1,
        "explanation": "Robustness concerns how a system copes with disturbances. Responsiveness concerns whether it reacts promptly enough for the physical process.",
        "page": 3
      },
      {
        "prompt": "A connected pump already uploads vibration readings. Which change most clearly adds the AI component in AIoT?",
        "options": [
          "Replace the wired network carrying the readings with Wi-Fi.",
          "Double the number of readings stored per day.",
          "Add a second sensor next to the first one.",
          "Send the same measurements to a larger dashboard.",
          "Run a learned model on the readings to estimate the risk of a bearing fault."
        ],
        "answer": 4,
        "explanation": "The pump already supplies the IoT infrastructure. Inference from a learned model adds AI-based analysis to the physical measurements.",
        "page": 3
      },
      {
        "prompt": "A camera runs a trained model on a nearby Raspberry Pi and uploads a daily summary. Where does inference take place?",
        "options": [
          "In the cloud, where the summary is stored",
          "Inside the network link that transports the summary",
          "At the edge, on the Raspberry Pi",
          "At both ends because transmitting a summary repeats the model",
          "At the location where the model was originally trained"
        ],
        "answer": 2,
        "explanation": "Inference is the computation that produces the prediction. Uploading the result later leaves the location of that computation unchanged.",
        "page": 4
      },
      {
        "prompt": "An engineer describes a controller, sensors and a physical plant as a CPS. In LT9’s terminology, what does CPS stand for?",
        "options": [
          "Centralized processing service",
          "Cyber-physical system",
          "Cloud prediction system",
          "Coordinated processor subsystem",
          "Connected peripheral service"
        ],
        "answer": 1,
        "explanation": "Cyber-physical systems depend on the interaction between computation and physical processes. For example, software can use measured water levels to control a pump.",
        "page": 3
      },
      {
        "prompt": "A developer chooses TensorFlow Lite for a model that will run near a sensor. What requirement does that choice address in the LT9 example?",
        "options": [
          "Increasing the radio bandwidth available between sites",
          "Replacing the physical sensing element with a network connection",
          "Selecting a cloud region for each prediction",
          "Running an optimized model within the edge device’s computing resources",
          "Converting a measured quantity into an electrical signal"
        ],
        "answer": 3,
        "explanation": "The example links optimized models and runtimes to practical inference on small devices. Connectivity and physical measurement are handled by other components.",
        "page": 4
      },
      {
        "prompt": "Which maintenance policy would qualify as predictive maintenance in a connected factory?",
        "options": [
          "Replace bearings every January regardless of their measured condition.",
          "Replace a bearing only after it stops the production line.",
          "Display each bearing’s serial number when an operator scans it.",
          "Archive past repairs in order of the date they were completed.",
          "Use bearing-vibration trends to schedule service before an estimated failure."
        ],
        "answer": 4,
        "explanation": "Predictive maintenance uses evidence about equipment condition to anticipate failures. A fixed calendar schedules work without that prediction.",
        "page": 4
      },
      {
        "prompt": "A smart-health wearable has enough processing power for its model but loses access to a remote monitoring station. Which supporting technology addresses communication between the devices?",
        "options": [
          "A suitable wired or wireless network",
          "A faster arithmetic unit on the wearable",
          "A larger training set at the station",
          "A different prediction threshold in the model",
          "A finer-resolution sensing element"
        ],
        "answer": 0,
        "explanation": "Wi-Fi, 5G and wired links provide the communications path. Compute, model training and sensing can improve other aspects of the system.",
        "page": 5
      },
      {
        "prompt": "A model analyzes readings from a connected patient monitor. Which output illustrates risk prediction as distinct from diagnosing the patient’s current condition?",
        "options": [
          "A classification of the heart rhythm visible in the present recording.",
          "A label identifying which condition explains the patient’s current symptoms.",
          "A recommendation for treating a condition that is already diagnosed.",
          "A quality score indicating whether the sensor is attached correctly.",
          "An estimated probability that the patient will deteriorate in the next 24 hours."
        ],
        "answer": 4,
        "explanation": "Risk prediction estimates a future outcome. Diagnosis characterizes a condition already present, while treatment selection chooses an intervention.",
        "page": 7
      },
      {
        "prompt": "In the ASGARD port project, what makes the port terminal a ‘living lab’?",
        "options": [
          "It is a software replica that models the port without field trials.",
          "It is the operator display that presents forecasts to staff.",
          "It is the name for the forecasting algorithm inside the controller.",
          "It is a real operating setting where smart-grid solutions can be tried and validated.",
          "It is a historical dataset used only for offline model training."
        ],
        "answer": 3,
        "explanation": "A living lab evaluates technology in its real setting. The project uses a port terminal to design, implement and validate grid solutions.",
        "page": 8
      },
      {
        "prompt": "A grid model predicts high demand at 6 p.m. The management system then chooses when to discharge a battery. Which step is optimization?",
        "options": [
          "Selecting the discharge schedule using the demand forecast",
          "Recording demand measurements at five-minute intervals",
          "Transmitting the demand measurements to a server",
          "Estimating how much demand to expect at 6 p.m.",
          "Displaying the last measured demand on a dashboard"
        ],
        "answer": 0,
        "explanation": "The forecast estimates what will happen. Optimization uses the forecast and other information to select a control action.",
        "page": 8
      },
      {
        "prompt": "In the port smart-grid example, the optimizer has selected controls. What separate purpose does the operator interface serve?",
        "options": [
          "Generate the demand forecast consumed by the optimization algorithm.",
          "Compute the optimal schedule from demand forecasts and constraints.",
          "Show conditions and recommendations so operators can respond promptly.",
          "Acquire raw measurements of current and voltage at each sensor.",
          "Execute physical switching operations at substations and chargers."
        ],
        "answer": 2,
        "explanation": "The interface gives operators visibility into grid conditions and decisions. Sensing, communication and power delivery belong to other parts of the installation.",
        "page": 8
      },
      {
        "prompt": "The Thai smart-grid project combines solar generation, storage, charging stations and analytics. When solar output peaks before charging demand does, which component can physically bridge the timing gap?",
        "options": [
          "A forecast of charging demand",
          "An energy storage system",
          "A live display of panel output",
          "A wireless network linking meters",
          "A real-time schedule for the chargers"
        ],
        "answer": 1,
        "explanation": "Storage can retain energy produced earlier and deliver it later. Forecasts and schedules help decide when to charge or discharge, while the storage hardware holds the energy.",
        "page": 8
      },
      {
        "prompt": "LT9 lists the Thai smart-grid project’s strategic objective as ‘zero increase of emission growth rate.’ Suppose emissions grow by 2% one year and by 2% again the next year. Which statement describes those figures?",
        "options": [
          "The growth rate stayed the same even though total emissions continued to rise.",
          "Total emissions stayed at the same level because their growth rate was unchanged.",
          "Total emissions fell because the growth rate stopped accelerating.",
          "The growth rate doubled from 2% to 4% in the second year.",
          "Emissions reached zero in the second year because the growth-rate change was zero."
        ],
        "answer": 0,
        "explanation": "Total emissions and their growth rate are different quantities. Here the growth rate rises by zero percentage points, while the total still grows by 2% in year two.",
        "page": 9
      }
    ]
  }
];
