window.elecExamPapers = [
  {
    "year": 2022,
    "section": "Q1",
    "items": [
      {
        "n": 1,
        "prompt": "An ARM subtraction of the four-bit patterns 1011 − 0010 produces 1001. How should the result be interpreted?",
        "options": [
          "+9, because ARM processors interpret integers as positive by default.",
          "−6, because the MSB is 1 in one’s complement.",
          "−7, because the MSB is 1 in two’s complement.",
          "Either signed or unsigned, according to the programmer’s interpretation.",
          "Invalid because the subtraction overflowed."
        ],
        "answer": 3,
        "explanation": "Unsigned, 11 − 2 = 9 fits the range 0 to 15 and requires no borrow. In four-bit two’s complement, −5 − 2 = −7 fits −8 to +7. Both interpretations produce 1001. The stored sign agrees with the negative first operand, so there is no signed overflow. The question gives no signedness requirement.",
        "slide": [
          5,
          3
        ]
      },
      {
        "n": 2,
        "prompt": "An ARM pipeline delivers one instruction per cycle after filling. Which change would reduce its steady-state CPI below 1?",
        "options": [
          "Send more instructions into the pipeline.",
          "Increase the number of registers.",
          "Increase the largest difference between stage latencies.",
          "Increase the number of pipeline stages.",
          "None of the above."
        ],
        "answer": 4,
        "explanation": "A single-issue pipeline can start at most one instruction each cycle. More instructions spread out its initial fill cost; more stages may shorten the clock period. Neither increases the number completed per cycle beyond one. Achieving CPI below 1 requires sustaining multiple completions per cycle.",
        "slide": [
          6,
          7
        ]
      },
      {
        "n": 3,
        "prompt": "A 32-bit two’s-complement integer has a 1 in both its most significant and least significant positions. Every other bit is 0. What is its value?",
        "options": [
          "−2³² + 1",
          "−2³¹ + 1",
          "−2^(32/2) + 2",
          "−2³¹ − 1",
          "−2³² − 1"
        ],
        "answer": 1,
        "explanation": "Number the bits from 0 to 31. Bit 31 of a signed two’s-complement number has weight −2³¹, and bit 0 has weight +1. Their sum is −2,147,483,647.",
        "slide": [
          3,
          24
        ]
      },
      {
        "n": 4,
        "prompt": "Register r1 holds the signed index −1 and r2 holds the upper bound +20. Which edit makes this code branch for out-of-bounds indices?",
        "code": "CMP r1, r2\nBGE IndexOutOfBounds",
        "options": [
          "Change the comparison to CMP r2, r1.",
          "Change the branch to BLE IndexOutOfBounds.",
          "Change the branch to BVS IndexOutOfBounds.",
          "Change the branch to BHS IndexOutOfBounds.",
          "None of the above."
        ],
        "answer": 3,
        "explanation": "Valid indices are 0 through 19. After CMP r1, r2, BHS branches for unsigned r1 ≥ r2. The 32-bit representation of −1 is 0xFFFFFFFF, which is 4,294,967,295 unsigned. This single comparison catches negative indices and indices at or above 20.",
        "slide": [
          4,
          8
        ]
      },
      {
        "n": 5,
        "prompt": "Using the lecture’s notation, [PC] is the address of the current A32 branch instruction. How does a PC-relative branch such as BEQ calculate its target?",
        "options": [
          "[PC] + 8",
          "[PC] + the encoded 32-bit address + 8",
          "[PC] + the encoded 24-bit displacement × 4 + 8",
          "[PC] + the encoded 16-bit displacement × 4 + 8",
          "None of the above."
        ],
        "answer": 2,
        "explanation": "The encoded 24-bit displacement is a signed count of words. Multiply by 4 for a byte offset and add it to the A32 branch base, which is the address of this instruction plus 8. If a calculation already supplies the architectural PC value, the +8 is already included.",
        "slide": [
          4,
          10
        ]
      },
      {
        "n": 6,
        "prompt": "A GPU’s 4 GB of byte-addressed VRAM is divided into four equal 1 GB blocks. The first block begins at $0000 0000. What is its last address?",
        "options": [
          "$01FF FFFF",
          "$02FF FFFF",
          "$04FF FFFF",
          "$3FFF FFFF",
          "$5FFF FFFF"
        ],
        "answer": 3,
        "explanation": "One block has 2³⁰ bytes. Its offsets start at zero, so the last is 2³⁰ − 1. In hexadecimal, $4000 0000 − 1 = $3FFF FFFF.",
        "slide": [
          1,
          13
        ]
      },
      {
        "n": 7,
        "prompt": "Which implementation of a multiplexer is described in LT2?",
        "options": [
          "A decoder with AND and OR gates.",
          "An encoder and a decoder with XOR gates.",
          "An encoder with AND and NOR gates.",
          "A decoder with NOR gates.",
          "None of the above."
        ],
        "answer": 0,
        "explanation": "The decoder activates one select line. AND gates pass the data input on the selected line and suppress the others. The OR gate combines the gated inputs into a single output.",
        "slide": [
          2,
          22
        ]
      },
      {
        "n": 8,
        "prompt": "Each of LT2’s basic execution steps takes one clock cycle. Memory addresses $80 and $81 contain $2B and $3A respectively. Which pair gives the total cycles and final ACC-A?",
        "code": "LDAA $80\nLDAA $81\nADDA $80",
        "options": [
          "9 cycles, ACC-A = $56.",
          "10 cycles, ACC-A = $65.",
          "11 cycles, ACC-A = $65.",
          "12 cycles, ACC-A = $74.",
          "None of the above."
        ],
        "answer": 4,
        "explanation": "The two loads set ACC-A first to $2B and then to $3A. The add gives $3A + $2B = $65. Each of the three instructions uses instruction fetch, decode, operand fetch and execution, for 12 cycles in total. Reading the operand already stored in memory is the operand-fetch step. The pair (12, $65) is absent.",
        "slide": [
          2,
          38
        ]
      },
      {
        "n": 9,
        "prompt": "A 570-instruction Python program takes 3.25 ns of user CPU time and 1.28 ns of system CPU time on X. On Y, the same program has CPI 2.3 and a 265 ps clock period. On Z, it has CPI 1.2 and a 552 ps clock period. Which comparison identifies the fastest and slowest computers and their speed ratio?",
        "options": [
          "X is 76.6 times as fast as Y.",
          "Y is 53.3 times as fast as Z.",
          "X is 83.3 times as fast as Z.",
          "Z is 63.6 times as fast as X.",
          "None of the above."
        ],
        "answer": 2,
        "explanation": "X takes 3.25 + 1.28 = 4.53 ns. Using CPU time = instruction count × CPI × clock period, Y takes 570 × 2.3 × 0.265 = 347.415 ns and Z takes 570 × 1.2 × 0.552 = 377.568 ns. X is fastest and Z is slowest, with a speedup of 377.568 / 4.53 ≈ 83.3. Option A compares X with Y, which finishes second.",
        "slide": [
          1,
          28
        ]
      },
      {
        "n": 10,
        "prompt": "For fixed-width signed two’s-complement operands A < 0 and B ≥ 0, which condition on the stored result of A − B signals signed overflow?",
        "options": [
          "A − B > 0",
          "A − B < 0",
          "A − B = 0",
          "A − B ≤ 0",
          "A − B ≥ 0"
        ],
        "answer": null,
        "accepted": [
          0,
          4
        ],
        "explanation": "The usual sign-bit test gives E: the exact difference must be negative, so a nonnegative stored result signals overflow. A is also valid here. For n bits the most negative possible exact difference is −(2ⁿ − 1), so it cannot wrap all the way to zero. For example, with four bits −8 − 7 wraps to +1. Both A and E therefore detect exactly the same cases.",
        "slide": [
          5,
          5
        ]
      }
    ],
    "marks": 3
  },
  {
    "year": 2023,
    "section": "Q3",
    "items": [
      {
        "n": 1,
        "prompt": "Which statement describes the relative speedup of a pipelined computer system?",
        "options": [
          "It increases as more instructions are executed in the pipeline.",
          "It decreases as the number of pipeline stages increases.",
          "It is the performance of a sequential computer relative to a pipelined computer solving the same problem.",
          "It increases as the number of pipeline stages increases.",
          "It decreases as more instructions are executed in the pipeline."
        ],
        "answer": null,
        "accepted": [
          0,
          3
        ],
        "explanation": "LT6 pp. 13–14 emphasizes D for an ideal balanced pipeline. A also follows from the same model. For n instructions and k stages, speedup over sequential execution is nk/(n+k−1). With n and k both greater than 1, increasing either quantity while holding the other fixed increases speedup. Real pipeline stalls or stage overhead can change that trend.",
        "slide": [
          6,
          13
        ]
      },
      {
        "n": 2,
        "prompt": "Which target does LT6 give for the flagship Cortex-X3 CPU in Arm's 2022 announcement of its second-generation Armv9 CPUs?",
        "options": [
          "90% higher performance",
          "20% lower power consumption",
          "30% less heat dissipation",
          "35% more cache memory",
          "25% higher performance"
        ],
        "answer": 4,
        "explanation": "LT6 p. 19 gives the target as a 25% performance gain over the previous Cortex-X2. A performance target compares how much work a processor can do under the stated comparison.",
        "slide": [
          6,
          19
        ]
      },
      {
        "n": 3,
        "prompt": "What memory address does this instruction read? In the choices, square brackets denote the contents of a register.",
        "code": "LDR r3, [r2, r1, LSL #2]",
        "options": [
          "[PC] + ([r2] + ([r1] << 2))",
          "[PC] + ([r2] + ([r1] << 2)) + 8",
          "([r2] + [r1]) << 2",
          "[r2] + ([r1] << 2)",
          "[r3] + ([r2] + [r1]) × 4"
        ],
        "answer": 3,
        "explanation": "The base address is in r2. Shifting the index in r1 left by two produces the byte offset 4 × r1. LDR reads the word at base + offset and writes it into r3.",
        "slide": [
          4,
          31
        ]
      },
      {
        "n": 4,
        "prompt": "A 12-bit signed integer uses one's complement. Its most and least significant bits are 1 and every bit between them is 0. What is its value?",
        "options": [
          "−(2¹²) − 1",
          "−(2¹¹) − 1",
          "−(2^(12/2)) − 2",
          "−(2¹¹) − 2",
          "−(2¹²) − 2"
        ],
        "answer": null,
        "explanation": "The printed choices omit the result. In one's complement, invert 1000 0000 0001 to find the magnitude: 0111 1111 1110 = 2046. The signed value is −2046, or −2¹¹ + 2. Choice D has a minus sign before the final 2.",
        "slide": [
          3,
          24
        ]
      },
      {
        "n": 5,
        "prompt": "Which instruction copies the low seven bits of r1 to the low seven bits of r2 and clears the rest of r2?",
        "options": [
          "MOV r2, r1, LSR #7",
          "LSL r2, r1, #7",
          "ORR r2, r1, #127",
          "LSR r2, r1, #7",
          "AND r2, r1, #127"
        ],
        "answer": 4,
        "explanation": "127 = 2⁷ − 1, so its seven low bits are all 1 and all higher bits are 0. Bitwise AND preserves each source bit where the mask is 1 and clears each bit where it is 0.",
        "slide": [
          3,
          27
        ]
      },
      {
        "n": 6,
        "prompt": "An 8 MB main memory is split evenly into four 2 MB blocks. If the first block begins at $0000 0000, what is its final byte address?",
        "options": [
          "$001F FFFF",
          "$002F FFFF",
          "$003F FFFF",
          "$004F FFFF",
          "$007F FFFF"
        ],
        "answer": 0,
        "explanation": "2 MB = 2²¹ bytes in the paper's memory-size convention. Starting at zero, the next block begins at $0020 0000. Subtract one for the inclusive last byte: $001F FFFF.",
        "slide": [
          1,
          13
        ]
      },
      {
        "n": 7,
        "prompt": "An ARM extension performs the same arithmetic operation in parallel on four 16-bit operands packed into a 64-bit vector. What is this called?",
        "options": [
          "Split operations",
          "Overflow operations",
          "SIMD operations",
          "Overclocking operations",
          "MIMD operations"
        ],
        "answer": 2,
        "explanation": "SIMD stands for single instruction, multiple data. One instruction applies the operation to four 16-bit lanes at once.",
        "slide": [
          5,
          5
        ]
      },
      {
        "n": 8,
        "prompt": "In the ARM9 register-bank design in LT6, which set of ports helps relieve the memory bottleneck?",
        "options": [
          "2 read ports and 2 write ports",
          "3 read ports and 2 write ports",
          "3 read ports and 1 write port",
          "5 read ports and 2 write ports",
          "5 read ports, 3 multiplexers and 2 write ports"
        ],
        "answer": 1,
        "explanation": "LT6 §6.4 lists three read ports for source operands and two write ports. Multiple ports allow several register accesses in the same clock cycle.",
        "slide": [
          6,
          11
        ]
      },
      {
        "n": 9,
        "prompt": "What is bus arbitration?",
        "options": [
          "Several devices send data over the data bus at the same time.",
          "Several devices receive data over the data bus at the same time.",
          "A scheme selects the device that may act as bus master.",
          "A scheme selects the device that acts as the slave.",
          "Conflicting devices on the bus cause hardware damage."
        ],
        "answer": 2,
        "explanation": "When devices compete to initiate a transfer, arbitration grants bus ownership to one requester. That device becomes the bus master for the transfer.",
        "slide": [
          2,
          14
        ]
      },
      {
        "n": 10,
        "prompt": "This code should put the larger signed value from r1 and r2 in r3. Which single change fixes it?",
        "code": "      CMP r1, r2\n      BGT found\n      MOV r3, r2\nfound MOV r3, r1\nExit  END",
        "options": [
          "Change BGT found to BLT found.",
          "Change MOV r3, r2 to MOVLT r3, r2.",
          "Change MOV r3, r2 to MOVGT r3, r2.",
          "Change found MOV r3, r1 to found MOVLT r3, r1.",
          "Change found MOV r3, r1 to found MOVGT r3, r1."
        ],
        "answer": 4,
        "explanation": "As printed, both paths reach the final MOV and r1 always wins. With MOVGT at found, r1 > r2 copies r1 into r3. When r1 ≤ r2, execution copies r2 into r3, then skips MOVGT because the comparison still holds.",
        "slide": [
          4,
          12
        ]
      },
      {
        "n": 11,
        "prompt": "A program executes I instructions. Loads and stores account for 38% of them. The instruction-cache miss rate is 4%, the data-cache miss rate is 5%, every miss costs 96 cycles, and the CPI without stalls is 2.5. How many memory-stall cycles does the program incur, to two decimal places?",
        "options": [
          "3.84 × I",
          "4.66 × I",
          "5.66 × I",
          "6.36 × I",
          "9.60 × I"
        ],
        "answer": 2,
        "explanation": "Instruction fetches cost I × 0.04 × 96 = 3.84I stall cycles. Data accesses cost I × 0.38 × 0.05 × 96 = 1.824I. Their sum is 5.664I, which rounds to 5.66I. The base CPI is needed only for total execution cycles.",
        "slide": [
          7,
          9
        ]
      }
    ],
    "marks": 4
  },
  {
    "year": 2024,
    "section": "Q1",
    "items": [
      {
        "n": 1,
        "prompt": "r1 holds the two's-complement index −3 and r2 holds the exclusive upper bound +24. Which correction makes the bounds check catch both negative indices and indices at or above the bound?",
        "code": "CMP r1, r2\nBGE IndexOutOfBounds",
        "options": [
          "Replace CMP r1, r2 with CMP r2, r1.",
          "Replace BGE with BLE.",
          "Replace BGE with BVS.",
          "Replace BGE with BLS.",
          "Replace BGE with BHS."
        ],
        "answer": 4,
        "explanation": "After CMP r1, r2, BHS branches when unsigned r1 ≥ unsigned r2. In 32 bits, −3 has unsigned value 4,294,967,293, so it branches. For nonnegative indices, 0 through 23 pass and 24 or above branches.",
        "slide": [
          4,
          8
        ]
      },
      {
        "n": 2,
        "prompt": "A six-bit ARM arithmetic example produces 100100 from 101101 − 001001. How should the output bits be interpreted?",
        "options": [
          "+36 because ARM defaults to positive integers",
          "Signed or unsigned, according to the programmer's interpretation",
          "−27 because the MSB is 1 in one's complement",
          "An invalid result because overflow occurred",
          "−28 because the MSB is 1 in two's complement"
        ],
        "answer": 1,
        "explanation": "Unsigned, the calculation is 45 − 9 = 36. In six-bit two's complement it is −19 − 9 = −28, which fits the signed range −32 to +31. Both interpretations produce 100100. The question specifies no signedness.",
        "slide": [
          5,
          3
        ]
      },
      {
        "n": 3,
        "prompt": "Which formula gives the A32 PC-relative target of a branch such as BGT? Read [PC] here as the address of the branch instruction, following the paper's notation.",
        "options": [
          "[PC] + 8",
          "[PC] × 4 + 8",
          "[PC] + 32-bit field + 8",
          "[PC] + (24-bit field × 4) + 8",
          "[PC] + (16-bit field × 4) + 8"
        ],
        "answer": 3,
        "explanation": "The branch's 24-bit displacement is signed and measured in four-byte instruction words. Add four times that displacement to the branch instruction's address plus 8. An architectural PC value that already includes the +8 uses it only once.",
        "slide": [
          4,
          10
        ]
      },
      {
        "n": 4,
        "prompt": "An 8 GB GPU VRAM is split equally into four blocks, 2 GB per block. The first block starts at $0000 0000. Where does it end?",
        "options": [
          "$0EFF FFFF",
          "$13FF FFFF",
          "$3FFF FFFF",
          "$5FFF FFFF",
          "$7FFF FFFF"
        ],
        "answer": 4,
        "explanation": "A 2 GB block holds 2³¹ bytes in the paper's convention. Starting at zero, the next block begins at $8000 0000. Its preceding address, $7FFF FFFF, is the last byte of the first block.",
        "slide": [
          1,
          13
        ]
      },
      {
        "n": 5,
        "prompt": "In a signed 32-bit ARM integer, bits 0–3 are zero and the other 28 bits are one. What value does it represent?",
        "options": [
          "−(2³²) + 15",
          "−(2³¹) + 15",
          "−15",
          "−16",
          "−17"
        ],
        "answer": 3,
        "explanation": "The word is 0xFFFFFFF0. Inverting every bit gives 0x0000000F and adding 1 gives 0x10 = 16. The original two's-complement word represents −16.",
        "slide": [
          3,
          24
        ]
      },
      {
        "n": 6,
        "prompt": "Suppose A ≥ 0 and B < 0 in fixed-width two's complement. Which condition on the stored signed result of A − B detects overflow?",
        "options": [
          "The result is > 0.",
          "The result is < 0.",
          "The result is = 0.",
          "The result is ≤ 0.",
          "The result is ≥ 0."
        ],
        "answer": null,
        "accepted": [
          1,
          3
        ],
        "explanation": "B states the usual sign test. The exact difference is positive, so a negative stored result signals overflow. D also agrees for every permitted input: with n bits, the exact difference runs from 1 to 2ⁿ − 1, so it cannot wrap to zero. The two printed conditions therefore cannot be distinguished by an example satisfying the question.",
        "slide": [
          5,
          5
        ]
      },
      {
        "n": 7,
        "prompt": "Memory[$80] = $4C and Memory[$81] = $FB. Each basic step takes one clock cycle. Which pair gives the total cycles and final ACC-A after these instructions?",
        "code": "LDAA $81\nLDAA $80\nLDAA $81\nSUBA $80",
        "options": [
          "10 cycles, $AE",
          "11 cycles, $BE",
          "12 cycles, $AE",
          "13 cycles, $AF",
          "14 cycles, $AF"
        ],
        "answer": null,
        "explanation": "Using LT2 pp. 38–39, four instructions × four sequential steps gives 16 cycles. The loads set A to $FB, $4C, then $FB. SUBA subtracts the memory operand from A: $FB − $4C = $AF. The printed options omit (16, $AF). The comment beside SUBA in the paper reverses its operands.",
        "slide": [
          2,
          38
        ]
      },
      {
        "n": 8,
        "prompt": "In LT2, what does the Interrupt Vector Register (IVR) contain?",
        "options": [
          "The interrupt vector",
          "The interrupt vector number",
          "The interrupt's priority number",
          "The interrupt vector × 4",
          "The interrupt vector number × 4"
        ],
        "answer": 1,
        "explanation": "The device supplies its vector number from the IVR. In the lecture model, the CPU uses four times that number as an offset into the vector table, whose entry supplies the handler address.",
        "slide": [
          2,
          46
        ]
      },
      {
        "n": 9,
        "prompt": "Processor Y has 84% of processor X's capacitive load. Its supply voltage and clock frequency are each 12% lower than X's. Which comparison of dynamic power is correct?",
        "options": [
          "X uses 0.552 times Y's dynamic power.",
          "Y uses 0.552 times X's dynamic power.",
          "Y uses 0.572 times X's dynamic power.",
          "Y uses 0.592 times X's dynamic power.",
          "Y uses 0.621 times X's dynamic power."
        ],
        "answer": 2,
        "explanation": "Dynamic power is proportional to capacitance × voltage² × frequency. Both reduced quantities have a factor of 0.88, giving power(Y)/power(X) = 0.84 × 0.88² × 0.88 = 0.57243648.",
        "slide": [
          1,
          36
        ]
      },
      {
        "n": 10,
        "prompt": "In LT1's classification of integrated circuits, what transistor count per chip characterizes ultra large-scale integration (ULSI)?",
        "options": [
          "Hundreds to millions",
          "Beyond millions",
          "Beyond billions",
          "Beyond trillions",
          "Hundreds to hundreds of thousands"
        ],
        "answer": 1,
        "explanation": "LT1 p. 24 describes ULSI as integrating more than millions of transistors per chip. The hundreds-to-millions range is the lecture's description of VLSI.",
        "slide": [
          1,
          24
        ]
      },
      {
        "n": 11,
        "prompt": "A filled ARM pipeline completes one instruction per cycle (CPI = 1). Which change listed here would by itself lower its steady-state CPI further?",
        "options": [
          "Increase the processor's clock rate.",
          "Increase the number of instructions available in the processor.",
          "Increase the largest difference between stage latencies.",
          "Increase the number of pipeline stages.",
          "None of the above."
        ],
        "answer": 4,
        "explanation": "A single-issue pipeline can ideally complete one instruction per cycle. A higher clock frequency changes the duration of a cycle. More stages or more available instructions alone cannot increase the completion rate above one instruction per cycle. Sustaining CPI below one requires completing multiple instructions per cycle on average.",
        "slide": [
          6,
          7
        ]
      }
    ],
    "marks": 3
  }
];
