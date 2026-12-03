# ICS Lecture Transcript: RSA in Detail, Security of RSA and Fast Exponentiation

*Cleaned-up transcript of the lecture recording of 3 December 2026 (Introduction to Cyber Security, Prof. Panchenko). Obvious speech-recognition errors are corrected, filler is removed, and the text is split by topic. Wording follows the lecturer as closely as possible. Editor's notes are in [square brackets].*

*Status: complete for the two recording fragments provided. The recording starts at the very end of the extended Euclidean algorithm recap, and a short piece is missing between the two fragments (marked in the text). Continues the previous lecture, see `ICS-lecture-MAC-review-and-asymmetric-encryption.md`.*

*Speech-recognition fixes used throughout: "Tn", "Pn", "Pm" = φ(n) (Euler's phi function); "opinion algorithm" = Euclidean algorithm; "Ant" = n; "dinner attack" = Wiener attack; "difficult" = Diffie–Hellman; "Cabras" = Kerberos; "DS" / "AS" = DES / AES; "semantic encryption" = asymmetric encryption; "knife" / "9" = naive method.*

**Contents**

1. Recap: extended Euclid, one-way functions and factorization
2. Recap: RSA key generation, encryption and decryption
3. Why decryption works (outlook)
4. A toy example: p = 3, q = 5
5. RSA in practice: choosing e and d
6. Small e = 3 and the cube-root attack
7. Re-using prime numbers
8. Speed of RSA
9. Security of RSA
10. Perfect forward secrecy
11. Euler's theorem is postponed
12. Computing φ(n) is as hard as factoring
13. Fast exponentiation: square-and-multiply

---

## 1. Recap: extended Euclid, one-way functions and factorization

[The recording starts at the end of the recap of the extended Euclidean algorithm.]

… applied to the smaller number. This is actually the answer you have, because the idea of the extended Euclidean algorithm is to get the **multiplicative inverse of the smaller number**.

That was, so to say, the background knowledge that we need to further discuss **asymmetric encryption**.

The idea is that we need a so-called class of **one-way functions**: if we know the input, we can easily compute the output, but the other way round it should be difficult. An analogy could be **breaking a plate**. You have a plate and you know everything about its structure. Breaking it is easy, but putting all the pieces back together is a difficult task.

[An unrelated sound fragment from the recording is omitted here.]

One of these problems is **factorization**. If you know the numbers you start with, computing their product is easy, it is just a multiplication of two numbers. But if you are only facing the result of this calculation, there is **no efficient algorithm today** that would allow you to find these factors. This is the idea of factorization.

### In-class Q&A: Why prime numbers?

> **Lecturer:** Usually we use prime numbers. Do you remember why it makes sense to take prime numbers and not any number?
>
> **Student:** [partly inaudible] With normal numbers you could figure out the factors.
>
> **Lecturer:** Right. With arbitrary numbers you would first have to try to factorize them yourself, to make sure there are no other factors. And from a security perspective, with primes there are just **two solutions**, not whole classes of solutions. The fewer solutions you have, the better: it simply makes the search for the numbers more difficult.

If you start with prime numbers, computing the product is trivial. For the decryption operation you need **knowledge about the factors**. Since factorization is a difficult problem with no efficient algorithm, it is infeasible to get back to the numbers and produce what we need for decryption.

### Hard problems behind the methods

- **RSA** is based on the **factorization problem**.
- **ElGamal** and **Diffie–Hellman** are based on the **discrete logarithm problem**. We will see later what exactly the problem behind it is.
- **Elliptic curves** also use the discrete logarithm problem, but over another group. The main reason for elliptic curve cryptography is performance: asymmetric encryption is much less performant than symmetric encryption, and **ECC is somewhere in between**. It is not as inefficient as RSA or ElGamal, but of course also not as efficient as AES. We will also see a comparison of the computational power needed.

---

## 2. Recap: RSA key generation, encryption and decryption

**RSA** stands for the names of its three inventors, **Rivest, Shamir and Adleman**. It was invented in **1977 at MIT** and is still the state-of-the-art asymmetric encryption standard.

One remark: we use much longer keys. Nowadays it is secure to use key lengths **starting from about 2000 bits**, which is much larger than what we know from symmetric encryption. This also means we operate with much bigger numbers, which is where the complexity comes from.

Usually we do not use asymmetric encryption for a long time. We use it **within the handshake to negotiate symmetric keys**, and everything else is encrypted symmetrically. Asymmetric encryption can be used not only for encryption and decryption but also for **digital signatures** and for **authentication challenges**; we will see some of them in the upcoming chapter. The idea of a digital signature is: we create a **hash value** of the message (or whatever we want to protect), and then we **encrypt it using the private key**. Everyone who has the public key can perform the decryption and verify that the signature is correct.

### Key generation

That is where we stopped last time. We proceed exactly as said:

1. Choose two big prime numbers **p** and **q** and compute their product **n = p · q**.
2. Look for a number **e** that is **invertible modulo φ(n)** (Euler's phi function). We check this with the **Euclidean algorithm**: if gcd(e, φ(n)) = 1, it is fine. If not, we try another number.
3. If gcd = 1, we can release the **public key (n, e)**.
4. Using the **extended Euclidean algorithm**, we calculate the inverse of e. This **d** is our **private key**.

> **Lecturer:** When we choose e, it is possible that the gcd is not 1. What kind of number can we choose as e so that we know for sure it works?
>
> **Lecturer:** What if we take a prime number? That would be a trick that guarantees it works. We are talking about the general concept here, not about practical implementation; I will say a few words about that in a few slides.

[Editor's note: precisely, a prime e works whenever e does not divide φ(n). Example: p = 7, q = 13 gives φ(n) = 72, and the prime e = 3 divides 72, so it has no inverse. For a large prime like 65537 this practically never happens.]

From a mathematical perspective it does not make a difference whether you release e or d: **e is the inverse of d and d is the inverse of e**, so they are symmetric in this sense. Practically, it is done a bit differently, as you will see.

As a remark: e · d ≡ 1 (mod φ(n)) means that the remainder of e · d divided by φ(n) is 1, so

**e · d = 1 + k · φ(n)** for some k.

This is just a reformulation.

### Encryption and decryption

Our message needs to be an **integer number**. Whatever we want to encrypt, we need to convert it by some scheme to an integer; that is the only thing RSA can work with.

- **Encryption:** our public key was e and n. Take the message m to the power of e and perform modular reduction mod n. The outcome is the ciphertext, which is sent.

  **c = mᵉ mod n**

- **Decryption:** the receiving party gets c. Anybody else can get it as well, but only the one in possession of d can decrypt correctly: put the ciphertext to the power of d and reduce mod n. You get the original number, the plaintext.

  **m = cᵈ mod n**

---

## 3. Why decryption works (outlook)

For any ciphertext, what is cᵈ mod n? c is nothing else than mᵉ, because this is how we encrypt. Taken to the power of d, it is m^(e·d) mod n. We can rewrite e · d as 1 + k · φ(n). Then we apply **Euler's theorem**; you will see more details about it in a moment. In a nutshell, e · d is congruent to 1, so the result is the original message itself. This step is given by Euler's theorem, which comes next.

[Editor's note: Euler's theorem was then postponed to the next lecture, see section 11.]

That is how we generate keys and perform encryption and decryption. It sounds pretty simple.

---

## 4. A toy example: p = 3, q = 5

A very simple example with unrealistically small numbers. Of course you would never use such small numbers in real life.

- p = 3 and q = 5 are both prime, so **n = 15**. We assume 15 cannot be factorized, because otherwise the attacker could easily get the key.
- **φ(n) = (p − 1)(q − 1) = 2 · 4 = 8.**
- We choose **e = 3**. It is indeed relatively prime to φ(n): 8 and 3 have no common factor except 1.
- Applying the extended Euclidean algorithm gives **d = 3**. Just by chance, because we use such small numbers, d equals e. For bigger numbers this never happens in reality. Indeed, e · d = 9 ≡ 1 (mod 8).

### In-class Q&A: How many different messages can we encrypt?

> **Lecturer:** All plaintext letters, or whatever you want to encrypt, must be encoded as integers. What is the message space here? How many different characters can we encrypt with these settings?
>
> **Student:** In this case 14, because at mod 15 it resets.
>
> **Lecturer:** Right, we are limited by n. Very good. Once again, these numbers are unrealistically small.

[Editor's note: the possible messages are the residues 0, 1, …, 14, i.e. 15 values, all smaller than n.]

### Encryption and decryption of m = 7

- Encrypt: 7³ = 343, and 343 mod 15 = **13**. This is the ciphertext you send.
- Decrypt: the receiver puts 13 to the power of d = 3: 13³ = 2197, and 2197 mod 15 = **7**.

Surprise, surprise: as the result of decryption you get exactly what you put in.

### Summary

We choose two primes, calculate their product, find a number that is invertible modulo φ(n), and release this number together with n. We use the extended Euclidean algorithm to find its inverse d, the private key. At this point we can **forget φ(n), p and q**: their only purpose was to calculate d. For encryption we take integers to the power of e mod n; for decryption we take the ciphertext to the power of d mod n. That's it.

---

## 5. RSA in practice: choosing e and d

So far this is theory. Mathematically, you can release either e or d; they are symmetric and the calculations work regardless. However, in practical implementations **e and d are generated differently, for performance reasons**. This also creates a possible security gap: done this way, you need to be careful which one you release.

- The **public key e should be small**. Then encryption and signature verification are fast, because you work with a smaller number.
- Most implementations always use **e = 65537 = 2¹⁶ + 1**. Everyone uses the same e. This gives no knowledge about the p and q you selected; they are completely independent choices.
- **d is then a huge number** that must be kept secret.

### In-class Q&A: Which test must e pass?

> **Lecturer:** Remember, we need to perform a test before we can say whether e is a valid candidate. Which test?
>
> **Student:** GCD … the GCD is one?
>
> **Lecturer:** Right, we check whether the gcd is 1. And if everybody uses this number, it works. Why? What can we say about 65537?
>
> **Student:** It's prime.
>
> **Lecturer:** Right. Logical assumption, and indeed it is a prime number. That is why it works.

### In-class Q&A: Why not release the big number?

> **Lecturer:** If you select one number small and the other big, why would it not be safe to release the big one and keep the small one secret? Can you think of an attack?
>
> **Student:** If you know it is small, you could brute force it.
>
> **Lecturer:** Absolutely, this is exactly the idea. If the secret number is small, you finish brute forcing pretty fast. That is why the number you keep secret is the big one, and the one you release is small. You use the small one because then, at least for one party, the calculation is much more efficient. This is the difference between theory and reality: in theory it does not matter, in reality most implementations do it like this.

### Why exactly 65537?

1. It is a **prime number**, so it is guaranteed to be relatively prime (**co-prime** is simply another name for relatively prime) to φ(n). [Editor's note: as long as 65537 does not divide φ(n); see section 2.]
2. In binary it is `1 0000 0000 0000 0001`: it has **only two 1-bits**. As we will see later in the topic of efficiency, the fewer ones the exponent has, the more efficient the calculation.
3. It is also a **Fermat prime**, of the form 2^(2ᵏ) + 1.

---

## 6. Small e = 3 and the cube-root attack

For your information, earlier systems used an even smaller e, namely **3**, which is `11` in binary. This yields even faster calculation, but attacks were possible if the message is not properly **padded**.

> **Lecturer:** If you use such a small e, what kind of attack could be possible, without finding d and without factorization? Recall how we do encryption: the message to the power of e, and now e is 3.
>
> **Student:** If m to the power of e is smaller than the modulus n …
>
> **Lecturer:** Yes, this is the problem. It is smaller than the modulus, so we do not reduce anything. And what does that imply practically? For example, the ciphertext is 27. What can we say about the message?
>
> **Student:** You just take the cube root of it.
>
> **Lecturer:** Exactly. And the message would be?
>
> **Student:** 9? … 3.
>
> **Lecturer:** Right, 3. We have no clue about the prime factors, no clue about the private key, and we can get the message. You see the problem?

The solution was to **pad the message** so that such trivial cases never happen: you never have such a small number that no reduction takes place. That is why there are extra **padding schemes** for processing any message before you give it to the encryption. e = 3 with correct padding is okay. But in general, taking a much bigger number like 65537 solves this problem completely.

---

## 7. Re-using prime numbers

One of you asked last time whether we need to generate prime numbers each time, or whether we can reuse them. Choosing or generating prime numbers: there are algorithms that choose random prime numbers and test whether a number is prime.

You choose new primes **each time you generate a new key**. Reusing a key itself is fine: usually you use a key for a longer period of time and do not need to change it. But finding suitable primes costs computational power, so suppose you want to reuse one of them: one key uses n = p · q, and another key uses n′ = p · q′.

> **Lecturer:** Is it okay to do it like that, or is there a problem? n is public anyway. Say I generate keys like this, release them, and you know I use this construction. What can you do?
>
> **Student:** [partly inaudible] Since n and n′ are both public, they have a common factor …
>
> **Lecturer:** Right, they have a **common factor**, and this common factor is p. [Editor's note: computing gcd(n, n′) with the Euclidean algorithm gives p immediately, and then both keys are factored.]

So you should **never reuse the numbers used to generate a key**. But you would not change these keys like socks either. A key is generated for some period of time and is then valid for a year, two, or whatever. Whenever you communicate with another entity, you only generate **symmetric session keys**; the RSA keys usually stay constant for that period.

---

## 8. Speed of RSA

Key sizes needed for security nowadays start from about 2000 bits; **2048 up to 4096 bits** are common key lengths.

The key message: **hardware implementations are about 100 times slower than AES, and software implementations about 1000 times slower than AES**. That is a huge factor. Consider the server side: as a client you perform maybe one operation, but a server deals with thousands or millions of clients at the same time, and that is the price the server pays for these calculations. That is why it is a tremendous improvement if the communication afterwards uses **symmetric encryption**: with the same resources you can handle many more clients. From the client's perspective it does not matter much.

### Remark: Wiener attack

One remark about e and d. If you do not follow the scheme with fixed e and computed d, but select them completely at random, there is a dedicated attack called the **Wiener attack**: if the private exponent is too small relative to n, it can be recovered relatively efficiently. So the private key needs to be a huge number, close to n.

---

## 9. Security of RSA

Although proposed in 1977, the approach is still secure. What can be applied?

1. **Brute force.** Brute force always works: you try out all possible keys. The obvious countermeasure is larger keys. Back then one used 512-bit keys; now 2048 or 4096 bits. Remember that we could not easily do that with DES, because all calculations were tailored to its key size; we would have had to redesign the whole method. Here we just increase the size and that's it.

2. **Factorization.** If we can factorize n, we have all the knowledge the key creator needs to efficiently calculate the private key: we know φ(n) and can run the extended Euclidean algorithm. However, there are **no efficient methods** for that today. The factorization problem is older than 1977, and since then at the latest it has been an extensive field of research, because doing it would mean breaking RSA and asymmetric encryption. So far, no efficient methods.

   Actually, if you knew φ(n) you could do everything, you would not even need p and q. But it was shown that deriving φ(n) is **as complex as factorization** (see section 12).

3. **Side-channel attacks.** Side-channel attacks are always on the **implementation**. You perform measurements, for example of power consumption, and based on this information you can perform a much faster brute force or recover the key: you know which combinations to rule out or which are more likely. You usually need **physical access** to read the power consumption, or to perceive emissions, heat, etc. [You can learn more about this in other courses.]

4. **Quantum computers.** Quantum computers use quantum bits, **qubits**, which represent a superposition of states. For quantum computers there exist **efficient factorization algorithms**; the most famous is **Shor's algorithm** (Shor is the author's name). However, this requires stable quantum computers with long sequences of qubits, which are not yet available. The problem is not only the number of qubits but also their stability: the machines are cooled to very low temperatures to realize them. Today it is not possible for realistic scenarios; you can run it on toy examples like the RSA example I showed you.

   There is already a whole new direction called **post-quantum cryptography**, with methods for performing encryption that would resist this. At the moment they are less efficient, and since there is no real attack yet, there is no strong need to change: you would lower performance even further, though you could call it future-safe.

### In-class Q&A: Is RSA already broken?

> **Student:** So in maybe 15 years RSA might be broken with quantum computing, because of factorization?
>
> **Student:** Have you seen the news these past few days? The Cloudflare CEO is saying we need to migrate to other encryption systems because they suspect AI has already broken RSA, but I don't know if it's confirmed.
>
> **Lecturer:** Like last time, when you mentioned a proof about prime numbers [the Riemann hypothesis] that is 10,000 pages long and has not been checked yet. So, possibly. But the message here is also: **do we actually need to factor?** If we can factor, we can break RSA, that is the break. Whether it is needed, nobody knows. Maybe there is some other way. Up to now there is no method acknowledged to work, so these are still rumours. 15 or 20 years ago people said we need to migrate because quantum computers are here, and 20 years later they are still not there, at least not in the quality and quantity of qubits that would allow practical attacks. Possibly in a month we need to revise this. Any new attack is possible, and even if something was found, the question is whether it is about factorization at all, or some other idea.
>
> **Student:** They mapped out how prime numbers are laid out, so factorization would be a natural consequence.
>
> **Lecturer:** You mean from the Riemann hypothesis? They said the human-readable version is 150,000 pages.
>
> **Student:** But as cybersecurity people, we should be on the prevention side and migrate before being sure.
>
> **Lecturer:** Of course. As I said, post-quantum cryptography has existed as a field of research for at least 10 years. But those methods come with **increased overhead**, so you would need to invest even more resources. Whether RSA is broken now or not, we need to see. You can change, with that side effect. And of course one needs to be knowledgeable and know what is happening.

---

## 10. Perfect forward secrecy

> **Student:** If we use RSA to exchange AES keys and the RSA key gets broken at some time in the future, does that mean all AES keys exchanged before are unsafe?
>
> **Lecturer:** That is the question. What do the others think?
>
> **Student:** I think it is called "collect now, decrypt later": all data collected in the past can be decrypted.
>
> **Lecturer:** What you mean is the attack on **perfect forward secrecy**. If you use a protocol that provides perfect forward secrecy and the underlying method is not broken, it is fine. You can use RSA not to generate the key and send it in encrypted form, but, for example, to **sign** parts of a **Diffie–Hellman** key exchange. Then, even if someone derives the RSA key, they still need to break the **discrete logarithm problem** for Diffie–Hellman, because the key is never communicated. That does not mean Diffie–Hellman is safe against quantum computers; it is also affected. But in general, yes: if a method facilitates key exchange, that method is broken, and you stored everything, you can do what you say.
>
> **Student:** Will we have a part of the lecture about how forward secrecy is implemented in practice?
>
> **Lecturer:** It depends on the protocol. In some cases, for example the **Kerberos** protocol that we will see, the key is generated and sent, so it does not provide perfect forward secrecy. But typically, protocols for setting up symmetric communication use Diffie–Hellman and provide perfect forward secrecy. This is important, because the RSA key is used for several years. Without forward secrecy, if you simply generate a key and send it, breaking this long-term key once makes all communication of those two years decryptable right away: each time you decrypt the symmetric key and then the whole session. With perfect forward secrecy, you need to break the discrete logarithm problem **for every connection** within those two years. Maybe you connect to BTU 5 times per day, and each time your machine generates a new symmetric key; that could be some 5000 times. You see how much higher the bar is.

And just because, in this discussion, it sounds like "let's put some more resources in, switch to post-quantum, and we are safe": these methods are being analysed, but nothing was analysed as intensively as RSA, AES or DES, simply because they have been in use for so long.

---

## 11. Euler's theorem is postponed

There is one more thing you will not like, Euler's theorem; you don't want to hear it today. Remember the step in the discussion of why RSA works: we have to show that the ciphertext to the power of d, the secret key, gives the original message, and there we said it works due to Euler's theorem. Euler's theorem shows that this indeed holds. We skip it today and do it **at the beginning of the next lecture**.

---

## 12. Computing φ(n) is as hard as factoring

Security of RSA is based on the assumption that it is **not possible to efficiently factorize big numbers**. The question is: is it easier to factorize n or to derive φ(n)? In the end we need φ(n) to find the key. How are these problems related?

- If n can be efficiently factorized, you have p and q, and computing φ(n) is a straightforward calculation.
- From the other direction, if you have φ(n), it is also trivial to find p and q. You have **two equations**: n = p · q, and φ(n) = (p − 1)(q − 1). Two equations with two unknowns, which you can trivially solve.

So if you know one, you have the other: the two problems are **equivalent**.

On the other hand, there is **no proof that you actually need to factor** to break RSA. Maybe you can decrypt a message otherwise. We had one example with c = 27, where you calculate the input without knowing the key. Maybe there are other methods; maybe, I don't know, generative AI comes up with another solution for breaking RSA.

As for key length, it is recommended to use 2000 bits and more. Before, we even used RSA with 512 bits.

[Editor's note: solving the two equations: φ(n) = n − (p + q) + 1, so p + q = n − φ(n) + 1, and p, q are the roots of x² − (p + q)·x + n = 0. Example: n = 15, φ = 8 gives p + q = 8 and x² − 8x + 15 = 0, so p, q = 3, 5.]

---

## 13. Fast exponentiation: square-and-multiply

Let's spend the remaining time on something more applied: **fast exponentiation**. In practice, encryption and decryption are nothing else than taking a message or a ciphertext to some power, followed by modular reduction. Modular reduction is clear, but exponentiation with huge numbers is a problem. That is why this optimization is important.

### x⁴

Two methods. The **naive** method: x · x = x², x² · x = x³, x³ · x = x⁴. Altogether **3 multiplications**.

> **Lecturer:** Any idea how to do it better?
>
> **Student:** Multiply x² with x².
>
> **Lecturer:** Very good. I have to do the first step anyway, and then I square x² and get x⁴. Only **2 multiplications**. 3 versus 2, not so impressive.

### x⁸

We deliberately start with small examples to see the game, then derive a general formula.

- Naive: x · x = x², x² · x = x³, …, the last step is x⁷ · x = x⁸. **7 multiplications.**
- Better: x², then x² · x² = x⁴, then x⁴ · x⁴ = x⁸. **3 multiplications**, less than half. That is already impressive.

### x^(2¹⁰²⁴)

- Naive: x · x = x², and so on. The last step is x^(2¹⁰²⁴ − 1) · x. That is **2¹⁰²⁴ − 1 multiplications**, an extremely huge number: there would not be enough chalk in the world to write down all the steps, even if we ignore the time. And imagine going post-quantum with even bigger numbers.
- Better: the same principle, x², x⁴, …

[The class discussed for a while what the last step of the better method is; several students proposed x^(2⁵¹²) · x^(2⁵¹²) or x^(2¹⁰²³) · x². Editor's note: the last step is squaring x^(2¹⁰²³), i.e. x^(2¹⁰²³) · x^(2¹⁰²³) = x^(2¹⁰²⁴). The exponent doubles with every squaring, starting from x = x^(2⁰), so 1024 squarings are needed.]

> **Lecturer:** Altogether we have **1024 operations**. Whereas the naive number was comparable to or even bigger than the number of atoms in the universe, this number is really manageable. The key message: with this better way we can significantly reduce the number of operations.

### Square-and-multiply

This works directly only for powers of 2. How do we apply it to a general exponent? The general method is called the **square-and-multiply algorithm**, also the **binary method** or **left-to-right exponentiation**.

Example **x²⁶**. We need to get x¹³, so that we can square it and get x²⁶. Continuing x², x⁴, x⁸, x¹⁶, x³² would miss our number, so we need another way:

| Step | Result | Operation |
|---|---|---|
| x · x | x² | squaring (SQ) |
| x² · x | x³ | multiplication by x (MUL) |
| x³ · x³ | x⁶ | SQ |
| x⁶ · x⁶ | x¹² | SQ |
| x¹² · x | x¹³ | MUL |
| x¹³ · x¹³ | x²⁶ | SQ |

**6 operations.** The naive way needs **25**, so 6 versus 25 even for this small example.

We distinguish **squaring** (the same number multiplied with itself) and **multiplication** (multiplying with x). For a small number it is easy to see the sequence: we need 26, so we need 13, and so on. For big numbers it is a problem: what is the correct sequence?

[Gap between the two recording fragments here.]

The idea: we write the exponent in **binary** form, scan it **from left to right**, and based on the next bit we decide whether we just square, or square and multiply. On the slide there is the example 26 = `11010`₂. We start with `1`, then go from `1` to `11`, from `11` to `110`, from `110` to `1101`, and finally from `1101` to `11010`.

> **Lecturer:** If you look at this sequence, what rule can we come up with? Going from `1` to `11`, what did we do?
>
> **Student:** We did square and multiply.
>
> **Lecturer:** Exactly. So what would be the rule, going left to right?
>
> **Student:** If the next bit is 1, square and multiply.
>
> **Lecturer:** Right. We always look at the next bit. Square-and-multiply happened exactly where we have the occurrences of 1. At the other steps we just square.

So the algorithm for efficient exponentiation is: write the exponent in binary and scan it from left to right. **If the next bit is 1, square and multiply; otherwise, just square.** We will see next time why it works, and discuss once again what happens.

[Editor's note: why it works: if the bits read so far form the number E, then appending a bit b gives 2E + b. Squaring turns x^E into x^(2E), and multiplying by x when b = 1 gives x^(2E+1). So after the last bit the exponent is exactly e. Cost: (number of bits − 1) squarings plus (number of 1-bits − 1) multiplications; for 65537 = `1 0000 0000 0000 0001`₂ that is 16 squarings and 1 multiplication.]

[End of the lecture. The last sentence of the recording is unrelated small talk and is omitted.]
