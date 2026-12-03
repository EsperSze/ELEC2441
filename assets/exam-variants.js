// Each question matches the numbered item in the same year's past paper.
window.elecExamVariants = {
  '2022-1': {
    prompt: 'A four-bit subtraction produces 1110 − 0011 = 1011. Which pair gives the unsigned value and the two’s-complement value of the result, in that order?',
    options: ['11 and −4', '−5 and 11', '11 and −5', '13 and −3', '11 and −11'],
    answer: 2,
    explanation: 'Unsigned, 1011 is 8 + 2 + 1 = 11. For four-bit two’s complement, the top bit has weight −8, so the same pattern is −8 + 2 + 1 = −5.'
  },
  '2022-2': {
    prompt: 'A filled single-issue core averages 1 CPI. Which redesign could sustain an average CPI of 0.5 on a long stream of independent instructions?',
    options: ['Double the clock frequency.', 'Add a second decode stage while keeping single issue.', 'Double the number of registers.', 'Allow two instructions to issue and complete per cycle.', 'Double the instruction count.'],
    answer: 3,
    explanation: 'CPI = cycles ÷ instructions completed. Sustaining two completions per cycle gives 1 ÷ 2 = 0.5 CPI. A shorter clock period changes the elapsed time per cycle.'
  },
  '2022-3': {
    prompt: 'Only bits 15 and 2 of a 16-bit two’s-complement integer are set. Bit 0 is the least significant bit. What is the decimal value?',
    options: ['−32,764', '32,772', '−32,766', '−32,772', '−16,380'],
    answer: 0,
    explanation: 'Bit 15 contributes −2¹⁵ = −32,768. Bit 2 contributes +4. Their sum is −32,764.'
  },
  '2022-4': {
    prompt: 'A signed 32-bit index in r4 addresses an array of length 8. Which branch completes the check so that every invalid index goes to BadIndex?',
    code: 'CMP r4, #8\n___ BadIndex',
    options: ['BHI', 'BGT', 'BLO', 'BEQ', 'BHS'],
    answer: 4,
    explanation: 'BHS branches when r4 is unsigned higher than or equal to 8. Index 8 is already invalid. Negative signed indices have a large unsigned representation, so the same branch catches them.'
  },
  '2022-5': {
    prompt: 'An A32 BEQ at byte address 0x100 is taken. Its signed 24-bit displacement field holds +5. At which address does execution continue?',
    options: ['0x105', '0x11C', '0x114', '0x10D', '0x108'],
    answer: 1,
    explanation: 'Start with the address of the branch plus 8, which is 0x108. Five words span 20 bytes (0x14), so the target is 0x108 + 0x14 = 0x11C.'
  },
  '2022-6': {
    prompt: 'A byte-addressed 2 GiB video memory is divided into four equal blocks. The first block starts at $0000 0000. What is the last byte address of the second block?',
    options: ['$1FFF FFFF', '$2000 0000', '$3FFF FFFF', '$4000 0000', '$7FFF FFFF'],
    answer: 2,
    explanation: 'Each block has 512 MiB = $2000 0000 bytes. Block two begins at $2000 0000 and block three begins at $4000 0000. The last byte of block two is one less, $3FFF FFFF.'
  },
  '2022-7': {
    prompt: 'A 4-to-1 multiplexer uses a 2-to-4 active-high decoder, four AND gates and one OR gate. Select bits 10 enable decoder output 2. Which expression reaches the multiplexer output?',
    options: ['D0 OR D1 OR D2 OR D3', 'D1', 'D0 AND D2', 'D2', 'The complement of D2'],
    answer: 3,
    explanation: 'Only decoder output 2 is high. Its AND gate passes D2, while each other AND gate supplies 0. The OR gate therefore outputs D2.'
  },
  '2022-8': {
    prompt: 'Memory[$90] = $19 and Memory[$91] = $27. Use four sequential one-cycle steps per instruction (fetch, decode, operand fetch, execute). Which pair gives total cycles and final ACC-A?',
    code: 'LDAA $90\nLDAA $91\nADDA $90',
    options: ['12 cycles, $40', '9 cycles, $40', '12 cycles, $32', '10 cycles, $46', '12 cycles, $59'],
    answer: 0,
    explanation: 'The second load replaces $19 with $27. The add gives $27 + $19 = $40 in hexadecimal. Three instructions at four cycles each take 12 cycles.'
  },
  '2022-9': {
    prompt: 'For a 200-instruction run, X records 35 ns of user CPU time and 15 ns of system CPU time. Y has CPI 2 and a 250 ps clock period. Z has CPI 1.5 and a 500 ps period. Which comparison identifies the fastest and slowest?',
    options: ['X is twice as fast as Y.', 'Z is three times as fast as X.', 'Y is 1.5 times as fast as Z.', 'X is six times as fast as Z.', 'X is three times as fast as Z.'],
    answer: 4,
    explanation: 'X takes 35 + 15 = 50 ns. Y takes 200 × 2 × 0.25 = 100 ns. Z takes 200 × 1.5 × 0.5 = 150 ns. The slowest-to-fastest time ratio is 150 ÷ 50 = 3.'
  },
  '2022-10': {
    prompt: 'A four-bit two’s-complement ALU subtracts +5 from −6. Which stored result and signed overflow flag V does it produce?',
    options: ['1011 (−5), V = 0', '0101 (+5), V = 1', '0101 (+5), V = 0', '1011 (−5), V = 1', '0001 (+1), V = 1'],
    answer: 1,
    explanation: 'The exact difference is −11, outside the four-bit range −8 to +7. Keeping its low four bits gives −11 + 16 = 5, or 0101. Signed overflow sets V.'
  },
  '2023-1': {
    prompt: 'A balanced five-stage pipeline starts empty. Each stage takes one cycle, and there are no stalls. For 16 instructions, what is the speedup over a sequential machine taking five of the same cycles per instruction?',
    options: ['1.25×', '3.2×', '4×', '5×', '16×'],
    answer: 2,
    explanation: 'Sequential execution takes 16 × 5 = 80 cycles. The first pipelined instruction completes in cycle 5 and the other 15 follow one per cycle, giving 20 cycles. Speedup = 80 ÷ 20 = 4.'
  },
  '2023-2': {
    prompt: 'Use the Cortex-X3 performance target quoted in LT6 for the 2022 announcement. If the comparison processor scores 160 on a higher-is-better benchmark, which score corresponds to that target?',
    options: ['175', '180', '185', '200', '208'],
    answer: 3,
    explanation: 'LT6 quotes a target of 25% higher performance. On the stated benchmark, the target score is 160 × 1.25 = 200.'
  },
  '2023-3': {
    prompt: 'Before this instruction, r5 holds 0x200 and r3 holds 6. From which byte address does the processor read the word?',
    code: 'LDR r7, [r5, r3, LSL #2]',
    options: ['0x218', '0x206', '0x20C', '0x818', '0x224'],
    answer: 0,
    explanation: 'The shifted index is 6 × 4 = 24 bytes, or 0x18. The effective address is 0x200 + 0x18 = 0x218. The word read there is copied to r7.'
  },
  '2023-4': {
    prompt: 'An eight-bit signed integer uses one’s complement and contains 1000 0101. What is the decimal value?',
    options: ['−123', '−5', '+133', '−122', '−117'],
    answer: 3,
    explanation: 'The leading 1 marks a negative value. Invert all eight bits to obtain the magnitude 0111 1010 = 122. The stored integer is −122.'
  },
  '2023-5': {
    prompt: 'Which instruction copies bits 0 through 4 of r6 into the same positions of r0 and clears every higher bit of r0, for any starting value in r6?',
    options: ['ORR r0, r6, #31', 'AND r0, r6, #31', 'AND r0, r6, #32', 'MOV r0, r6, LSR #5', 'EOR r0, r6, #31'],
    answer: 1,
    explanation: 'The five-bit mask is 2⁵ − 1 = 31, binary 11111. AND copies the source bits at these five positions and clears the positions where the mask contains zero.'
  },
  '2023-6': {
    prompt: 'A byte-addressed memory is split into 4 MiB blocks. One block starts at $0080 0000. Which address is its final byte?',
    options: ['$00C0 0000', '$0083 FFFF', '$003F FFFF', '$00FF FFFF', '$00BF FFFF'],
    answer: 4,
    explanation: '4 MiB is $0040 0000 bytes. Adding the size to $0080 0000 gives $00C0 0000, the start of the next block. Subtract one to obtain $00BF FFFF.'
  },
  '2023-7': {
    prompt: 'One vector ADD adds corresponding 8-bit lanes of two 64-bit registers. Which description fits this instruction?',
    options: ['SIMD with eight lanes', 'SIMD with four lanes', 'MIMD with eight independent instructions', 'Scalar addition with one 64-bit carry chain', 'Eight instruction fetches for the eight lanes'],
    answer: 0,
    explanation: '64 ÷ 8 = 8 lanes. One instruction applies the same addition to each pair of lanes, which is single instruction, multiple data (SIMD).'
  },
  '2023-8': {
    prompt: 'An ARM9 store uses r0 as data, r1 as the base and r2 as an offset. Which feature of the LT6 register bank lets decode obtain all three values in one cycle?',
    options: ['Two write ports', 'A separate instruction cache', 'Five pipeline stages', 'The PC incrementer', 'Three source read ports'],
    answer: 4,
    explanation: 'Three independently selected read ports can supply r0, r1 and r2 together. The two write ports serve results going back into the bank.'
  },
  '2023-9': {
    prompt: 'A DMA controller and the CPU request control of the same shared bus at the same time. What does the bus arbiter decide?',
    options: ['Which device stores the interrupt vector', 'Which cache line to evict', 'Which requester gets bus ownership for the transfer', 'Which memory address the CPU will access', 'Which instruction the DMA controller decodes next'],
    answer: 2,
    explanation: 'A shared bus needs a single master for a transfer. Arbitration selects a requester and grants it the right to initiate that transfer.'
  },
  '2023-10': {
    prompt: 'The code should leave the smaller signed value from r4 and r5 in r0. Which instruction completes it correctly for all inputs?',
    code: 'CMP r4, r5\nMOV r0, r4\n___',
    options: ['MOVLT r0, r5', 'MOVEQ r0, r5', 'MOVHI r0, r5', 'MOVGT r0, r5', 'MOVGT r5, r0'],
    answer: 3,
    explanation: 'Start with r4 in r0. The plain MOV preserves the CMP flags. When r4 is signed greater than r5, MOVGT copies the smaller r5 into r0. Equality already gives the right value.'
  },
  '2023-11': {
    prompt: 'A program executes 1,000 instructions. Each instruction is fetched once, and 30% also access data memory once. The instruction miss rate is 2%, the data miss rate is 10%, and each miss costs 40 stall cycles. How many stall cycles are incurred?',
    options: ['800', '2,000', '1,200', '4,800', '3,000'],
    answer: 1,
    explanation: 'Instruction fetches incur 1,000 × 0.02 = 20 misses. The 300 data accesses incur 300 × 0.10 = 30 misses. The total penalty is (20 + 30) × 40 = 2,000 cycles.'
  },
  '2024-1': {
    prompt: 'For an array of nine elements, this code runs once for each candidate 32-bit index r1. Which pair of indices both take the branch?',
    code: 'CMP r1, #9\nBHS Outside',
    options: ['0 and 8', '−1 and 0', '8 and 9', '1 and 10', '−2 and 9'],
    answer: 4,
    explanation: 'BHS tests unsigned higher or same. Nine equals the excluded upper bound. The bit pattern for −2 is 0xFFFFFFFE and is also at least nine when read as unsigned. Indices 0 through 8 fall through.'
  },
  '2024-2': {
    prompt: 'A six-bit subtraction yields 110010 − 000110 = 101100. Which statement about that result is correct?',
    options: ['It is 44 unsigned or −20 in two’s complement.', 'It is 44 unsigned or −19 in two’s complement.', 'Both interpretations give −20.', 'Signed overflow occurred.', 'An unsigned borrow occurred.'],
    answer: 0,
    explanation: 'Unsigned, 50 − 6 = 44. In six-bit two’s complement, 110010 is −14 and −14 − 6 = −20, within −32 to +31. Both readings produce the low six bits 101100.'
  },
  '2024-3': {
    prompt: 'A taken A32 BGT is at byte address 0x240 and branches to 0x230. What signed word displacement is encoded in its 24-bit field?',
    options: ['−24', '−4', '−6', '+6', '−16'],
    answer: 2,
    explanation: 'The branch base is 0x240 + 8 = 0x248. The target is 24 bytes below that base. The encoded field counts four-byte words, so the displacement is −24 ÷ 4 = −6.'
  },
  '2024-4': {
    prompt: 'A GPU maps a byte-addressed 512 MiB bank starting at $4000 0000. What is the inclusive ending address?',
    options: ['$1FFF FFFF', '$5FFF FFFF', '$6000 0000', '$4FFF FFFF', '$7FFF FFFF'],
    answer: 1,
    explanation: '512 MiB = 2²⁹ bytes = $2000 0000 bytes. Start + size − 1 gives $4000 0000 + $2000 0000 − 1 = $5FFF FFFF.'
  },
  '2024-5': {
    prompt: 'A signed 32-bit register holds 0xFFFFFFC0. What value would a signed decimal register view show?',
    options: ['−63', '−192', '+192', '−64', '−65'],
    answer: 3,
    explanation: 'The high bit is 1. Inverting all 32 bits gives 0x0000003F and adding 1 gives 0x40 = 64. The register represents −64.'
  },
  '2024-6': {
    prompt: 'An eight-bit ALU evaluates (+100) − (−45) in two’s complement. Which stored byte and overflow flag V are correct?',
    options: ['0x37, V = 0', '0x91, V = 0', '0x6F, V = 1', '0x37, V = 1', '0x91, V = 1'],
    answer: 4,
    explanation: 'The exact result is 145, above +127. The low eight bits are 0x91, which represent −111 as a signed byte. This change of sign for an out-of-range result sets V.'
  },
  '2024-7': {
    prompt: 'Memory[$60] = $31 and Memory[$61] = $A2. Each instruction takes four sequential one-cycle steps in the LT2 model. Which pair gives total cycles and final ACC-A?',
    code: 'LDAA $60\nLDAA $61\nSUBA $60\nADDA $60',
    options: ['16 cycles, $A2', '12 cycles, $A2', '16 cycles, $71', '16 cycles, $D3', '12 cycles, $71'],
    answer: 0,
    explanation: 'The loads leave $A2 in A. Subtracting $31 gives $71, and adding $31 restores $A2. Four instructions × four cycles = 16 cycles.'
  },
  '2024-8': {
    prompt: 'In the LT2 interrupt model, a device’s IVR contains 0x12 and each vector-table entry occupies four bytes. Which pair gives the number supplied by the device and the byte offset used by the CPU?',
    options: ['0x48 and 0x12', '0x12 and 0x16', '0x12 and 0x48', '0x48 and 0x48', '0x12 and 0x12'],
    answer: 2,
    explanation: 'The IVR supplies the vector number 0x12. Multiplying by four bytes per entry gives table offset 0x48. The handler address is obtained from the table entry.'
  },
  '2024-9': {
    prompt: 'Compared with processor X, Y has 80% of its switched capacitance, 90% of its supply voltage and 75% of its clock frequency. Assuming the same switching activity, what is the ratio of Y’s dynamic power to X’s?',
    options: ['0.540', '0.486', '0.600', '0.675', '0.810'],
    answer: 1,
    explanation: 'Dynamic power scales with capacitance × voltage² × frequency. The ratio is 0.80 × 0.90² × 0.75 = 0.486.'
  },
  '2024-10': {
    prompt: 'A chip integrates 20 million transistors. Which term does the LT1 classification use for integration beyond millions of transistors per chip?',
    options: ['SSI', 'MSI', 'LSI', 'VLSI', 'ULSI'],
    answer: 4,
    explanation: 'LT1 uses ultra large-scale integration (ULSI) for transistor counts beyond millions. The lecture describes VLSI as ranging from hundreds to millions.'
  },
  '2024-11': {
    prompt: 'A filled single-issue pipeline completes one instruction every cycle at 1 GHz. Its clock rises to 2 GHz and its completions per cycle stay the same. What are the new steady-state CPI and throughput?',
    options: ['0.5 CPI and 2 billion instructions/s', '2 CPI and 1 billion instructions/s', '1 CPI and 1 billion instructions/s', '1 CPI and 2 billion instructions/s', '0.5 CPI and 4 billion instructions/s'],
    answer: 3,
    explanation: 'One completion each cycle still gives CPI = 1. Two billion cycles per second × one instruction per cycle gives two billion instructions per second.'
  }
};
