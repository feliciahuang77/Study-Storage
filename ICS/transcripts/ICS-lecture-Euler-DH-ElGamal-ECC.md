# ICS Lecture Transcript: Euler's Theorem, Fast Exponentiation, Diffie–Hellman, ElGamal and Elliptic Curves

*Cleaned-up transcript of the lecture recording of 8 December 2026 (Introduction to Cyber Security, Prof. Panchenko). Obvious speech-recognition errors are corrected, filler is removed, and the text is split by topic. Wording follows the lecturer as closely as possible. Editor's notes are in [square brackets].*

*Status: one recording fragment plus a photo of the blackboard (elliptic curve definition and the geometric addition). The recording starts in the middle of the RSA recap and ends at the start of point doubling on elliptic curves. Continues `ICS-lecture-RSA-security-and-fast-exponentiation.md` (3 December).*

*Speech-recognition fixes used throughout: "Vm", "Pn", "3n" = φ(n); "opinion algorithm" = Euclidean algorithm; "awareness theory", "avoidance theory", "aerospace" = Euler's theorem / RSA; "AS" = AES; "difficult", "DB command", "with Helma" = Diffie–Hellman; "algamon", "L1", "DT-L1" = ElGamal; "liquid curve" = elliptic curve; "set star n" = ℤ*ₙ; "set n" / "set P" = ℤₙ / ℤₚ; "HA", "HB" = g^a mod p, g^b mod p; "DLE" = DLP; "65,137" = 65 537; "170 squared" = 4a³ + 27b²; "Sonnet" = the summer semester.*

**Contents**

1. Recap: choosing e and d in RSA
2. News: a possible "AI break" of RSA and ECC
3. Euler's theorem (coprime case)
4. Recap of square-and-multiply, with modular reduction at every step
5. Diffie–Hellman key exchange
6. Man-in-the-middle attack on Diffie–Hellman
7. DLP, CDH and DDH
8. ElGamal encryption
9. ElGamal with a reused key
10. Elliptic curves: motivation and key sizes
11. From circles to elliptic curves
12. Definition of an elliptic curve over ℤₚ
13. Group elements and point addition

---

## 1. Recap: choosing e and d in RSA

[The recording starts in the middle of the recap.]

… from a mathematical perspective you can release either e or d, it doesn't matter, the mathematics still works. But you get a more efficient encryption operation if e is small: e is the public key, and if you want to make life easy for the encrypting party, you select a small key, which means operations with smaller numbers. Ideally it is a fixed value. Most implementations use **65 537 = 2¹⁶ + 1**. It is not a problem if everybody uses this number, because it contains no information about your prime factors.

A small e means that **d is a pretty big number**. The other way round would be a problem: if the secret number were small, you would succeed much faster with brute force, trying out all possible values.

One should also **never reuse p or q** from another key. Otherwise two moduli share a factor, and you can simply apply the Euclidean algorithm to find the GCD, which is exactly the shared prime.

A further positive point: if e is a **prime**, we can be sure [as long as e does not divide φ(n)] that a multiplicative inverse modulo φ(n) exists, so we do not even need the first run of the algorithm to check it. And 65 537 has **only two ones** in binary, all other bits are 0. With square-and-multiply, scanning the exponent from left to right, a 1 costs one extra operation, so mostly zeros means fewer operations.

## 2. News: a possible "AI break" of RSA and ECC

I have uploaded the current version of the slides; there might still be updates. I included one slide at the end about the current situation, the **possible break of RSA and elliptic curve cryptography**. You will meet the new methods in the cryptography course in the summer semester. At the moment the message is: **potentially broken, but not proven yet**. It is not a quantum break but an "AI break" that is being discussed. Some influential sources reported it, but as far as I know there is no official check or proof yet.

Regardless of that, **RSA is much slower than AES**. One reason is the key size: for a similar level of protection we need a much larger key, so we compute with much bigger numbers. Elliptic curve cryptography is in between: not as efficient as symmetric encryption like AES, but much better than RSA, mainly because its key size is much smaller for the same level of protection.

I find it amazing that RSA, which exists since 1977/78, has not been broken. Speed-ups in brute-forcing were eliminated by increasing the key size.

Key points from last time: if we can factorize n, we can efficiently derive the private key. But there is **no proof that factorization is even needed**, so a break without factorization may be possible. Until very recently there was no efficient factorization algorithm except on quantum computers, which are not available with enough qubits of sufficient quality. By quality I mean the stability of the superposition states, which is very hard to guarantee for long sequences of qubits.

## 3. Euler's theorem (coprime case)

One point we left out last time was **Euler's theorem**. I propose to split it into two parts. Today we look at the **simple case**, numbers that are relatively prime to n. The **generalized case** you look at at home first, and we do it together at the beginning of the next lecture.

Euler's theorem is what we applied to show that RSA works, that decryption gives back the plaintext you put into the encryption.

**Statement:** if gcd(a, n) = 1, then **a^φ(n) ≡ 1 (mod n)**.

It can be reformulated: applying it k times still gives 1, a^(k·φ(n)) ≡ 1, and multiplying both sides by a gives **a^(k·φ(n)+1) ≡ a (mod n)**. This is just a reformulation, and it is exactly the form used for RSA.

**Proof (coprime case).**

- ℤ*ₙ is the **multiplicative group of integers modulo n**, the numbers that are relatively prime to n. It has **φ(n)** elements x₁, …, x_φ(n).
- By the definition of a group (recall the definitions from the AES part), if a and b are in the group, their product mod n is also in the group.
- **Key message:** if we take all elements of ℤ*ₙ and multiply each by the same a, we get **the same elements, just reordered**. We stay within the group, and it can never happen that a·xᵢ = a·xⱼ for two different elements xᵢ ≠ xⱼ; that would contradict the definition of a group [a has an inverse, so we could cancel it].
- So the product of all a·xᵢ equals the product of all xᵢ. On one side this product is **a^φ(n) · x**, because there are exactly φ(n) factors a, where x = x₁·x₂·…·x_φ(n). On the other side it is just **x**.
- Multiplying both sides by x⁻¹ gives **a^φ(n) ≡ 1 (mod n)**. ∎

The key thing to understand: multiplying all the elements by a number gives the original elements, just reordered. Try to digest this until the next lecture; then we do the generalized case, where we consider not only the elements relatively prime to n, so not ℤ*ₙ but ℤₙ. "Food for thought, or thought for food." The slides are online.

## 4. Recap of square-and-multiply, with modular reduction at every step

For encryption we raise the message m to the power e and reduce modulo n. The naive approach has **linear** complexity in the exponent; the improved approach has **logarithmic** complexity, which is much more efficient.

For small examples like x²⁶ it is easy to reconstruct the steps: the step before must be x¹³, and so on. For huge exponents we use the **square-and-multiply algorithm**: write the exponent in binary and scan it from left to right. **In every iteration we square. If the next bit is 1, we additionally multiply by x.**

For e = 65 537 the first bit is the leading 1, then only zeros, and only the final bit is 1. So almost every step is just a squaring, which is even more efficient. You have no freedom in how a number is represented in binary, there is only one representation, but you do have freedom in which exponent you select, and more zeros make the exponentiation faster.

This is not the only method. There are others that yield exactly the same result; Fabian will present another one in the exercise. Which one you apply is up to you.

**Reduce at every step.** You could apply the modulo only at the end, but that is extremely inefficient: you would raise everything to the full power, get a gigantic number, and only then reduce. You are much better off **reducing modulo n after every square and every multiply**. You get many more modular operations, but each one keeps the numbers small. [The lecturer read the values from the slide "Efficiency of RSA (2)": 123⁴ = 213 · 213 ≡ 621 and 123⁸ = 621 · 621 = 385 641 ≡ 537 (mod 678), which illustrate doubling the exponent. The slide prints 213 · 213 as 54 369; the correct product is 45 369, which is still ≡ 621.]

**Slide example: 123⁵⁴ mod 678.** 54 = 110110₂. Scanning left to right, the prefixes are 1 → 11 → 110 → 1101 → 11011 → 110110. Next bit 1: square and multiply; next bit 0: only square; reduce modulo 678 after each operation. The result is **87**, and only **8 multiplications** (each followed by a division for the modular reduction) are necessary.

[Editor's check of the steps: 123² = 15 129 ≡ 213, ·123 ≡ 435; 435² ≡ 63; 63² ≡ 579, ·123 ≡ 27; 27² ≡ 51, ·123 ≡ 171; 171² ≡ 87. That is 5 squarings + 3 multiplications = 8.]

The human-friendly method: write the exponent in binary, scan from left to right, if the next bit is 0 just square, if it is 1 square and multiply, and reduce modulo n in each step. That's it for RSA up to now; the generalization of Euler's theorem comes at the beginning of the next lecture.

## 5. Diffie–Hellman key exchange

Now a method that is already known to some extent; we looked at it briefly in the symmetric encryption chapter, because it is one of the common methods used today to **agree on a symmetric key**. The protocol itself is asymmetric, but it is used to establish a symmetric key.

A big advantage is that it provides **perfect forward secrecy**. Recall: if a long-term secret is leaked in the future and the protocol does not provide PFS, all session keys used up to then can easily be derived. If you simply generate a key, encrypt it with someone's public key and send it, an attacker who stores this and later obtains the private key just decrypts the initial message. With Diffie–Hellman, the exchanged values are public; even if they are revealed, there is no efficient way to derive the session key. [Analogy from earlier: mixing paint colours. Watching the exchange of mixed colours does not reveal the secret colours.]

RSA is based on the **factorization problem**. Diffie–Hellman is based on the **discrete logarithm problem**, which is a rough statement: cryptographers would say this is not precise, because there are related sub-problems (section 7).

**Protocol.**

- Public: a prime **p** and a **generator g**. Roughly, a generator means that by raising g to some power you can reach every number of ℤ*ₚ.
- Alice picks a secret **a** and computes **A = g^a mod p** (with fast exponentiation). Bob picks a secret **b** and computes **B = g^b mod p**. A and B are released.
- Joint key: you take the part you received from the other party and raise it to the power of your own secret, modulo p.

> **Lecturer:** If we exchange A and B, how do we calculate the joint key?
>
> **Student:** Alice sends A to Bob, and Bob raises it to the power of b. Alice does the same with her power.
>
> **Lecturer:** Exactly. The common secret is **g^(ab) mod p**.

**Discrete logarithm.** Knowing g^a mod p, g and p, there is **no efficient algorithm to find a**; you would have to brute force all possible values. Illustration with the exponentiation example: knowing 123, 678 and 87, there is no efficient way to derive 54. [678 is of course not a prime; this is only an illustration of the idea.] An observer knows g, p, A and B but cannot compute the joint key. If you found a or b, computing the key would be easy.

**Toy example.** p = 17, g = 3.

- Alice chooses a = 7: A = 3⁷ mod 17 = **11**.
- Bob chooses b = 4: B = 3⁴ mod 17 = **13**.
- Publicly exchanged: 11 and 13. Secrets: 7 and 4.
- Alice: 13⁷ mod 17 = **4**. Bob: 11⁴ mod 17 = **4**. Both get the same key.

## 6. Man-in-the-middle attack on Diffie–Hellman

Diffie–Hellman is secure against a **passive** observer, but on its own it is **vulnerable to a man-in-the-middle attack**, because the exchanged values are **not integrity protected**: you never know who they actually come from.

Eve picks her own random a* and b*, runs one exchange with Alice and another with Bob, and so agrees on a **different symmetric key with each**. Both connections are encrypted, but Eve sees all messages in plaintext and can modify them. Plain Diffie–Hellman in no way protects against this active attack.

> **Lecturer:** With the knowledge we already have, how can Bob make sure that A really comes from Alice and not from Eve?
>
> **Student:** A signature.
>
> **Lecturer:** Right. If Alice signs A, Eve cannot insert her own value and have Bob plausibly accept it.

## 7. DLP, CDH and DDH

- **Discrete logarithm problem (DLP):** given g^a mod p, find a. If you can solve it, you can break Diffie–Hellman: get a, compute (g^b)^a = g^(ab).
- **Computational Diffie–Hellman problem (CDH):** given g^a and g^b, it should be infeasible to compute **g^(ab)**, the secret key and our real goal; we don't care about a and b themselves. CDH is **easier** than (at most as hard as) DLP: solving DLP solves CDH.
- **Decisional Diffie–Hellman problem (DDH):** given g^a, g^b and a candidate value, it is infeasible to **decide whether it equals g^(ab)**, i.e. whether the key was produced from g^a and g^b. Precisely, this is the assumption underlying Diffie–Hellman.

Looked at abstractly you can just say "discrete logarithm", but precisely it is the decisional Diffie–Hellman problem. You will make these statements precise in the cryptography course.

## 8. ElGamal encryption

Diffie–Hellman is used in practice to agree on a symmetric key. It uses asymmetric parts but is **not an encryption method** on its own. From it, however, one can derive one: **ElGamal**, named after its author. It is **slower than RSA**, is based on the discrete logarithm / DDH problem, and is essentially Diffie–Hellman with encryption plugged in.

**Key generation.** Select a prime p and generator g, choose a secret x and compute **y = g^x mod p** [one Diffie–Hellman half]. Public key: (p, g, y). Private key: the exponent x.

**Encryption.**

1. Choose a random r [1 ≤ r ≤ p − 2], like Bob's secret in Diffie–Hellman.
2. Compute **a = g^r mod p**, the second Diffie–Hellman half.
3. Compute the one-time key **K = y^r mod p** (= g^(xr), exactly the joint Diffie–Hellman key).
4. Ciphertext **c = m · K mod p** (the message must be encoded as an integer).
5. Transmit **(a, c)**.

**Decryption.** The receiver computes **K = a^x mod p** and then **m = c · K⁻¹ mod p**.

> **Lecturer:** How would we calculate K⁻¹?
>
> **Student:** Extended Euclid?
>
> **Lecturer:** Of course. All numbers here are integers; K⁻¹ is not 1/K, which would be a real number, and real numbers are not part of this group. You run the extended Euclidean algorithm and get an integer to multiply with.

Difference from classic Diffie–Hellman: there is **no interaction**. I can encrypt right away by generating the second half myself and send it "offline" with the ciphertext; the other party decrypts later. And instead of encrypting with AES under the joint key, we **multiply the message by the key**.

## 9. ElGamal with a reused key

From the symmetric chapter we know that long messages bring pitfalls. It is **not safe to reuse the same key K for more than one block**. Suppose you know one block, for example a standard header or a message that always starts with "hello". State-of-the-art schemes must not let you decrypt another block from that.

With the same key K = y^(r₀):

- c₁ = m₁ · K mod p, c₂ = m₂ · K mod p.
- c₁ / c₂ = m₁ / m₂, because K cancels [in the group: c₁ · c₂⁻¹ = m₁ · m₂⁻¹].
- If you know m₁: **m₂ = c₁⁻¹ · c₂ · m₁ mod p**. You know c₁, c₂ and p; c₁⁻¹ is trivial with the extended Euclidean algorithm.

This relies on the strong assumption that you know the plaintext of one block, but the attack is considered bad enough: knowing one block must never help to decrypt another. Therefore **use a unique key (a fresh r) for each block**.

## 10. Elliptic curves: motivation and key sizes

[Blackboard part.] The main motivation for elliptic curves is a **more efficient asymmetric scheme than RSA**. Key sizes for comparable security:

| Symmetric (e.g. AES) | RSA | ECC |
|---|---|---|
| 80 (insecure today) | 1024 | 160 |
| 128 (fine) | 3072 | 256 |
| 256 | 15 360 | 512 |

[The recording mentions "160, 256 and … 112". The Chapter 4 slide "Comparable Key Sizes for Equivalent Security" gives the full table: symmetric 56 / 80 / 112 / 128 / 192 / 256 ↔ RSA and DH 512 / 1024 / 2048 / 3072 / 7680 / 15 360 ↔ ECC 112 / 160 / 224 / 256 / 384 / 512. The "112" is the ECC size in the first row.]

Computation with smaller numbers is more efficient; that is the main reason to prefer ECC. The idea: base the scheme on the **discrete logarithm problem**, but in a group where it is **more difficult** than in the cyclic group of integers ℤ*ₚ used for Diffie–Hellman. For that we consider polynomials.

## 11. From circles to elliptic curves

> **Lecturer:** What kind of polynomial is x² + y² = r²? Have you seen it somewhere, maybe at school?
>
> **Student:** A circle.
>
> **Lecturer:** Of course, the equation of a circle; r is the radius.

There are two kinds of points: those **on the curve**, which satisfy the equation, and those not on it. Adding coefficients, a·x² + b·y² = r², stretches the circle into an **ellipse**.

So far we consider the equations over the **real numbers**. In crypto we will not use real numbers. We look at the real case to understand what is happening and then project it onto numbers usable in crypto. As for Diffie–Hellman, we will consider the polynomials over ℤₚ.

## 12. Definition of an elliptic curve over ℤₚ

[Blackboard, as photographed:]

> **Def.** The elliptic curve over ℤₚ, p > 3, is the set of all pairs (x, y) ∈ ℤₚ with
>
> y² ≡ x³ + a·x + b mod p
>
> together with an imaginary **point at infinity 𝒪**, where a, b ∈ ℤₚ and **4a³ + 27b² ≢ 0 mod p**.

- Whenever we define a group we need a **neutral element**, 0 for addition, 1 for multiplication. Here something is artificially constructed to fulfil the group properties: the **imaginary point at infinity**, written as a calligraphic 𝒪.
- The condition 4a³ + 27b² ≢ 0 **excludes certain curves that are not suitable** for cryptography.

**Graphical representation over ℝ.**

> **Lecturer:** What can we say about every such curve in terms of symmetry?
>
> **Student:** Symmetric with respect to the x-axis.
>
> **Lecturer:** Exactly, because of the y²: y = ±√(x³ + a·x + b), there are always two answers.

## 13. Group elements and point addition

For the discrete logarithm problem we need a **cyclic group**, and for a group we first need **elements**. Before, the elements were the integers smaller than n. Now the elements are **the points on the curve**. A point outside the curve is not an element.

Next we need **operations**, and the basic one is **addition**.

> **Lecturer:** Here are two points P and Q. How do we add them? If we simply add the coordinates …
>
> **Student:** There is a formula with λ: compute λ, then the coordinates of the third point.
>
> **Lecturer:** That formula comes from the definition. If you just add the coordinates, you get a point that is not on the curve, and our elements are only points on the curve.

Important: **this addition is an artificial operation.** There is no particular logic behind it; one simply agrees to define it as follows:

- **P ≠ Q:** draw the **line through P and Q**. It crosses the curve in a third point. **Mirror that point at the x-axis**; the mirrored point is **R = P + Q**.
- **P = Q (point doubling, 2P):** draw the **tangent** at P. It also crosses the curve somewhere; mirror that point to get **2P**.

> **Lecturer:** How would we calculate the doubled point?
>
> **Student:** Write the equation of the tangent line and plug it into the curve equation.
>
> **Lecturer:** Very good. How many solutions will there be?
>
> **Student:** Two.
>
> **Lecturer:** Very good, two solutions. One of them we know; we calculate the second, change the sign of y, and get the coordinates of 2P.

Next time we look at the generalization [of Euler's theorem] and continue with elliptic curves.

[End of recording.]
