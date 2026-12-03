# ICS Lecture Transcript: MAC Review, Asymmetric Encryption Basics and RSA

*Cleaned-up transcript of the lecture recording (Introduction to Cyber Security, Prof. Panchenko). Obvious speech-recognition errors are corrected, filler is removed, and the text is split by topic. Wording follows the lecturer as closely as possible. Editor's notes are in [square brackets].*

*Status: complete for this lecture. A few short gaps in the recording are marked in the text.*

**Contents**

1. Recap: Why naive MAC constructions are not enough
2. HMAC
3. CBC-MAC / CMAC
4. Replay attacks
5. Asymmetric encryption (start)
6. Modular arithmetic
7. The Euclidean algorithm
8. The extended Euclidean algorithm
9. One-way functions
10. RSA

---

## 1. Recap: Why naive MAC constructions are not enough

We saw that the naive constructions (secret prefix and secret suffix: simply putting the key in front of or behind the message and hashing) are not a good idea. That is why we looked at two alternatives that are widely used.

## 2. HMAC

### Rough idea

The first alternative was **HMAC**. The idea is that we embed the key twice:

- The key is placed in front of the message to be protected (similar to secret prefix), and this goes into the **inner hash function**.
- The result is then hashed again together with the key in the **outer hash function**.

This is only the rough idea. In reality we do not use exactly the same key in both places. We do something similar to a key schedule: the inner and the outer key are both derived from the same key, but with a small modification.

### In detail

Let *x* be our message.

1. The key is **XORed with the inner padding (ipad)**.
2. The result is extended by (concatenated with) the message *x*.
3. This data is given to the hash function. That is the inner hash.
4. For the outer hash, we take the **key XORed with the outer padding (opad)**, and append the output of the inner hash.
5. This is again given to the hash function, and the result is our **message authentication code (MAC)**.

[Formula, as on the slides: HMAC_k(x) = h( (k⁺ ⊕ opad) ‖ h( (k⁺ ⊕ ipad) ‖ x ) )]

For the inner and outer padding we use **repeating constants**: one repeating byte for the inner padding and another for the outer padding. [Standard values: ipad = 0x36 repeated, opad = 0x5C repeated. The recording only partly captured these.]

## 3. CBC-MAC / CMAC

The alternative construction we looked at is the **cipher-based MAC**, where we apply **CBC mode**, which we know from encrypting long messages.

The idea is that instead of producing an output at each step of the encryption, we only care about the **final output**, the last block of the encryption. That last block is the MAC.

### Attacks and the fix

We also said that there are attacks on this scheme. Someone who observes message authentication codes is, under certain circumstances, able to derive a **correct MAC for a message that the original sender never created**. However, this message cannot be chosen arbitrarily. It is artificially constructed from pieces of MACs that were observed before.

To protect against this, **CMAC** applies **two different subkeys** to the last block:

- one key if **no padding** was applied to the last block (the message fills the last block completely),
- another key if the last block **was padded**, which is the much more frequent case.

Either of these keys prevents an attacker from constructing a MAC for something the original sender never sent.

## 4. Replay attacks

The last thing we discussed: even if we have a perfect embedding of the secret key into a hash function, there is still one attack that remains possible, the **replay attack**.

A replay attack does not change the message. It simply **re-inserts the same message several times**. This can be bad enough. For example, we looked at a transaction: if you repeat the transaction, a much higher amount of money is transferred than originally planned.

**MACs on their own do not protect against replay at all.** In a replay attack the message is not modified; as the name says, it is just re-sent.

We said that at least three methods can be used to protect against replay.

### In-class Q&A

> **Lecturer:** What are the methods to protect against replay?
>
> **Student:** Include some kind of code at the end of the message that marks it as the end?
>
> **Lecturer:** I don't think so. A code alone would not protect in general. Maybe you are thinking of what we discussed about protecting secret prefix embedding. But a message with a code can simply be replayed.
>
> **Student:** A sequence number?
>
> **Lecturer:** Right, we can have a **counter**.
>
> **Student:** The authentication code?
>
> **Lecturer:** No. Message authentication codes on their own do not protect against replay.
>
> **Student:** Something like a timestamp?
>
> **Lecturer:** Right, a **timestamp**.
>
> **Student:** Random nonces.
>
> **Lecturer:** Right, **nonces**.

### Method 1: Counter (sequence number)

The receiver keeps track of the current, i.e. last seen, counter value and **does not accept a counter value it has seen before**. Each new message must carry an incremented counter.

### Method 2: Timestamp

A timestamp restricts the **time window** in which a message is valid. If the message is sent (replayed) at a later point in time, it is simply ignored.

Problems:

- It requires **time synchronization** between the parties.
- You must define a **tolerance window**. You cannot work with an exact millisecond, because clocks are never perfectly synchronized and the network adds delay.
- Within that window, what if you receive several messages? For example, a timestamp is valid for 1 minute and you get several messages within that minute. You need some way to tell whether one of them is a replay.

### Method 3: Nonces

Insert something **random (a nonce)** into the message. The problem for the receiving party is that it must **keep track of all nonces it has seen before**.

Combining nonces with timestamps solves both problems, including the one just described for timestamps: include a nonce *and* a timestamp. Then the receiver only needs to keep the nonces that were used within the current validity window (e.g. ± 1 minute). Once a message falls outside that window, its nonce no longer matters. Otherwise the list of nonces you have to store would grow without limit.

### Summary

Those are the main methods to protect against replay. Once again: MACs alone do not protect against it, because in a replay the original message is not modified, only re-inserted.

---

## 5. Asymmetric encryption (start)

[The recording has a gap here. The last sentence of the review reads "That concluded our discussion on the …", and the next fragment continues with "… on cryptography, which is about asymmetric encryption." Roughly: the review of symmetric cryptography is finished, and the lecture moves on to the next part of cryptography.]

That concludes our discussion of [symmetric cryptography]. The next part on cryptography is about **asymmetric encryption**.

We said that asymmetric encryption has a beautiful property: each participating party has a **pair of keys**, which we call the **private key** and the **public key**.

However, we also said that this difference between private and public is somehow **virtual**, virtual in the sense that these two keys match each other, …

[Small gap in the recording here.]

### Confidentiality

… and knowledge of the public key is not enough to decrypt the message. If someone encrypts a message with your public key, nobody can read it except you, who has access to the private key. Only with the private key can the message be decrypted and its content seen.

### Digital signatures and non-repudiation

Another positive aspect shows up when we use asymmetric encryption for **digital signatures**. The idea is that you use your **private key to encrypt the hash of a message**. Everyone who has the public key can then decrypt this signature and check whether the message was indeed signed by you. "Signed" here means: the hash value was encrypted with your private key.

Only with this asymmetric principle is it possible to guarantee **non-repudiation**. There is exactly one legitimate user who has access to the private key. This is the opposite of everything we do with symmetric encryption, where at least two parties have access to the key. They have to: if you hold a secret key and you are the only one who has it, you are the only one who can encrypt and decrypt with it, so you need to share it. Therefore, **signatures with non-repudiation are only possible with asymmetric encryption**.

### Trust in public keys

Another important aspect: the public key can be released and published everywhere. But then you need a **source of trust**. You need to know whether a particular key really belongs to a particular entity. Otherwise the whole effort makes little sense, because an attacker could replace the key and say "this is the key of [some person]".

So you need a mechanism to check that a particular key indeed belongs to a particular entity. This is extremely important: if it does not work, it does not matter how sophisticated the encryption algorithm is. The whole effort would be useless.

### Why we still use symmetric encryption: hybrid encryption

We also briefly discussed why we still have symmetric encryption despite these nice properties of asymmetric encryption. The main reason is **performance**: symmetric encryption is much faster than asymmetric encryption.

That is why in practice you would never use asymmetric encryption for a whole, long communication. Usually, at the **beginning** of the communication, asymmetric methods are used to **agree on or exchange a symmetric key**, and all subsequent encryption is simply symmetric.

This happens every time you communicate: with an encrypted Wi-Fi connection, or a TLS/SSL connection to any website. At the beginning, your browser negotiates a symmetric key with the other party, and this symmetric key is then used to encrypt all the following communication.

### In-class Q&A: Are the two keys really interchangeable?

> **Student:** You said the public and the private key can essentially be switched. But if I generate an RSA key pair with ssh-keygen, the private key is longer; they are not the same length. Why is that, why can't they be switched, and does it have any influence on security?
>
> **Lecturer:** Of course it depends on the concrete implementation and its consequences. When we look at concrete methods, you will see that the keys themselves are interchangeable. From an abstract point of view, the two keys simply match each other, and which one you publish and which one you keep is, in general, your choice. A concrete implementation may apply optimizations, for example to be more efficient, and with such optimizations one of the keys may become more sensitive. So it is a matter of implementation. But in general they are interchangeable; that is the message.

[Editor's note: the private-key file from ssh-keygen is longer because it stores more than the private exponent, e.g. the primes p and q and precomputed values for faster (CRT-based) decryption. This is the kind of implementation optimization the lecturer refers to.]

---

## 6. Modular arithmetic

Within the chapter on asymmetric encryption, we started looking at **modular arithmetic**, more precisely **modular addition** and **modular multiplication**.

### Multiplicative inverse

Most interesting for us was multiplication, especially the case where a **multiplicative inverse** exists. A multiplicative inverse of a number is another number which, multiplied with the original number, gives **1 mod n**.

Our examples showed that sometimes the inverse exists and sometimes not:

- **Modulo 6:** for 1 and 5 an inverse exists (we hit 1 in the multiplication table). For 2, 3 and 4 it does not.
- **Modulo 5:** every number (other than 0) has a multiplicative inverse.

The question was: what does this depend on? The answer is the theorem that says:

> **A multiplicative inverse of a mod n exists if and only if a and n are relatively prime**, i.e. gcd(a, n) = 1.

Relatively prime means that the two numbers share **no common divisor except 1**. We do not yet know in detail how to calculate the inverse; we only know that the **extended Euclidean algorithm** is applied for this. But it will exist.

### Euler's phi function

The number of integers (smaller than n) that are relatively prime to n is called **φ(n)**, **Euler's phi function**.

- **n prime:** all numbers smaller than n share no common divisor with n, so **φ(n) = n − 1**.
- **n = p · q, a product of two different primes p and q:** this is the case we are particularly interested in for RSA. The number of integers relatively prime to n is **φ(n) = (p − 1)(q − 1)**.

Why is that? That is what we discuss now. What we want to show is: if n is the product of two primes p and q, then φ(n) = (p − 1)(q − 1).

### Proof that φ(pq) = (p − 1)(q − 1)

**The set we look at.** Consider the set of positive integers smaller than n, since we work modulo n:

{1, 2, 3, …, n − 1} = {1, 2, 3, …, pq − 1}

because n is the product p · q. So pq − 1 is the last element of this set, and the set has **pq − 1 elements**.

**Integers that are not relatively prime to n.** Now we look at the integers in this set that are *not* relatively prime to n. I will divide them into two sets.

> **Lecturer:** Can you name at least one number that is not relatively prime to n? First of all, what does relatively prime mean?
>
> **Student:** The greatest common divisor is 1.
>
> **Lecturer:** Exactly. So we are looking for numbers whose GCD with n is not 1. What is n divisible by?
>
> **Student:** p and q.
>
> **Lecturer:** So name one such number.
>
> **Student:** p.
>
> **Lecturer:** Yes. Another one?
>
> **Student:** q.
>
> **Lecturer:** Are these the only two numbers, or are there more? p and q are of course factors of n, but they are not the only numbers we are looking for. What about 2p?
>
> **Student:** That one too. Same for 3p, and so on.
>
> **Lecturer:** Up to where?
>
> **Student:** As long as it stays below n.

So we get two sets:

- **Multiples of p:** p, 2p, 3p, …, (q − 1)p. The last one is (q − 1)p, because q · p = n is no longer in the set.
- **Multiples of q:** q, 2q, 3q, …, (p − 1)q. Exactly the same reasoning.

These are the integers in our set that are not relatively prime to n.

As additional info: any integer that shares a factor (other than 1) with n must contain p or q as a factor. Conversely, **any integer that contains neither p nor q as a factor is relatively prime to n**. So we take the whole set and subtract all numbers in these two sets.

The two sets **do not overlap**, because p and q are (different) primes: a number below pq cannot be a multiple of both p and q.

**Counting.**

> **Lecturer:** How many unique integers are in the first set?
>
> **Student:** q − 1.
>
> **Lecturer:** Very good. And in the second set? A very difficult question…
>
> **Student:** p − 1.

Since the sets do not overlap, together they contain **(q − 1) + (p − 1)** unique integers.

**Computing φ(n).** φ(n) is the number of integers relatively prime to n. We take the total number of elements, pq − 1, and remove those that are not relatively prime to n, i.e. the numbers in the two sets:

φ(n) = (pq − 1) − [(q − 1) + (p − 1)]

Opening the brackets:

φ(n) = pq − 1 − q + 1 − p + 1 = pq − p − q + 1 = **(p − 1)(q − 1)**

If you multiply out (p − 1)(q − 1), this is exactly what you get. So we have shown that the formula holds. That was the proof.

[The fragments overlap here slightly: one ends at "pq minus p plus q plus …", the next starts at "… presented as (p − 1)(q − 1)".]

**Summary of the proof.**

1. We started with the definition: n is the product of two primes p and q, and we wanted to show φ(n) = (p − 1)(q − 1).
2. We considered all numbers we work with modulo n: the positive integers 1 to n − 1, i.e. 1 to pq − 1.
3. We looked at the integers that are not relatively prime to n: the multiples of p (p, 2p, 3p, …, (q − 1)p) and the multiples of q (q, 2q, …, (p − 1)q).
4. We counted them: the first set has q − 1 elements (index 1, 2, …, q − 1), the second p − 1. So (q − 1) + (p − 1) integers are not relatively prime to n.
5. φ(n) counts the integers that are relatively prime to n. If we take all elements and subtract those that are not relatively prime, the ones that remain are exactly those that are relatively prime. This calculation gives (p − 1)(q − 1), which proves the equation.

> **Lecturer:** Any questions? … All right.

So this was **Euler's phi function** (also called **Euler's totient function**) for the product of two primes. And once again, for a prime number it is simply the number of integers smaller than that prime, because none of them divides the prime.

---

## 7. The Euclidean algorithm

Next, we started looking at the **Euclidean algorithm**, so let's get back to it.

The Euclidean algorithm computes the **GCD (greatest common divisor)** of two integers. If we find that the GCD is 1, then according to the theorem we learned, a **multiplicative inverse exists**, and we can then compute it with the **extended Euclidean algorithm**.

### Idea: repeated reduction

We take two integers as input and **reduce the bigger one by the smaller one**, and repeat.

**Example: gcd(595, 408)** [different from the example on the blackboard last time]

| Step | Reduction | Quotient | Remainder |
|---|---|---|---|
| 1 | 595 = 1 · 408 + 187 | 1 | 187 |
| 2 | 408 = 2 · 187 + 34 | 2 | 34 |
| 3 | 187 = 5 · 34 + 17 | 5 | 17 |
| 4 | 34 = 2 · 17 + 0 | 2 | 0 |

So **gcd(595, 408) = 17**.

> **Lecturer:** So does a multiplicative inverse exist here? Yes or no?
>
> **Students:** Yes? … No?
>
> **Lecturer:** No, of course not. It would only exist if the outcome were 1.

### Why does it work?

Why does this algorithm give us the GCD? The reduction we perform is equivalent to **modular reduction**, and modular reduction is nothing else than subtracting the smaller number several times from the bigger number.

So the question is: is **gcd(k, n)** the same as **gcd(k − n, n)**? That is the idea of the reduction. To show it, we show that every common divisor of k and n is also a common divisor of k − n and n, and vice versa.

**Direction 1: if d divides k and n, then d divides k − n and n.**
If d is a common divisor of k and n, then each of them is some coefficient times d:

- k = j · d
- n = l · d

We do not know the values of j and l, but we can subtract the second equation from the first:

k − n = j·d − l·d = (j − l) · d

So the reduced value k − n is still d multiplied by some number, i.e. d divides k − n.

**Direction 2: if d divides n and k − n, then d divides k and n.**
In the same way, write:

- n = y · d
- k − n = x · d

Adding the two equations: on the left, n + (k − n) = k; on the right, y·d + x·d = (x + y) · d. So d divides k.

Therefore k, n and k − n, n have exactly the same common divisors, and in particular **gcd(k, n) = gcd(k − n, n)**. Repeating the reduction never changes the GCD, which is why the algorithm works.

[Editor's note: the lecturer closed by restating direction 1; the second calculation actually proves direction 2, as written above.]

[Gap in the recording here.]

### What we actually care about: gcd = 1

… [then there exists a] **multiplicative inverse**. This is the case we are interested in. We are not interested in finding the GCD in general; we are interested in the case where the **GCD is 1**, because then a multiplicative inverse exists.

The Euclidean algorithm on its own is pretty straightforward, but it only tells us **whether** the inverse exists. If it does not exist, the number is not interesting for us in crypto: we skip it and try another number until we find one that yields GCD 1. Once we have found such a number, the next step is **finding the inverse**.

---

## 8. The extended Euclidean algorithm

To find the inverse we run the so-called **extended Euclidean algorithm**. It is simply another representation of the Euclidean algorithm, and it yields the multiplicative inverse.

We return to the example from last time that we did not finish: **a = 15, n = 26**. We found that gcd(26, 15) = 1, so a multiplicative inverse exists.

### Step 1: Write each line of the Euclidean algorithm as an equation

For each line we write what the bigger number is equal to:

| Line | Equation | Remainder |
|---|---|---|
| 1 | 26 = 1 · 15 + 11 | 11 |
| 2 | 15 = 1 · 11 + 4 | 4 |
| 3 | 11 = 2 · 4 + 3 | 3 |
| 4 | 4 = 1 · 3 + 1 | 1 |
| 5 | 3 = 3 · 1 + 0 | 0 |

> **Lecturer:** Up to this point, everything clear? … Okay. We just rewrote what each number equals in terms of this operation.

### Step 2: Express every remainder in terms of the original inputs 26 and 15

The idea is to always write the remainder as a combination of our **two original inputs**, 26 and 15, keeping the coefficients explicit.

- **Remainder 11:** 11 = 26 − 1 · 15. (Just line 1 rewritten for the remainder.)

- **Remainder 4:** 4 = 15 − 1 · 11.
  But I always want to see my original numbers, so I am unhappy with the 11.

  > **Lecturer:** What do I do with the 11?
  >
  > **Student:** Replace it using the first equation.
  >
  > **Lecturer:** Right. I already know 11 in the form I like.

  4 = 15 − 1 · (26 − 1 · 15) = **2 · 15 − 1 · 26**

- **Remainder 3:** 3 = 11 − 2 · 4. Here I do not like 11 and 4, but I know how to replace both, because I did it before:

  3 = (26 − 1 · 15) − 2 · (2 · 15 − 1 · 26) = **3 · 26 − 5 · 15**

  [Editor's note: the lecturer was unsure whether the coefficient was 2 or 3 ("you need to double check"). It is 3: 3 · 26 − 5 · 15 = 78 − 75 = 3.]

- **Remainder 1:** 1 = 4 − 1 · 3 = (2 · 15 − 1 · 26) − (3 · 26 − 5 · 15) = **7 · 15 − 4 · 26**

  [Check: 7 · 15 − 4 · 26 = 105 − 104 = 1. ✓]

In every step I keep the input numbers and only calculate the coefficients. This is a pretty straightforward process; it is once again the Euclidean algorithm, just written differently.

### Step 3: From the last line to the inverse

Now we come to the special situation we are interested in, which only works if **gcd = 1**. In the last line we have 1 equal to something. In general:

1 = i · a + j · n

where a and n are the original numbers. Now we apply the **modulo n** operation to both sides. What is 1 mod n? It is still 1. …

[Editor's note, anticipating the next part: since j · n ≡ 0 (mod n), we get 1 ≡ i · a (mod n), so i is the inverse of a. In the example, 1 = 7 · 15 − 4 · 26, so **15⁻¹ ≡ 7 (mod 26)**. Check: 7 · 15 = 105 = 4 · 26 + 1.]

[Small gap in the recording here.]

### Summary: what we did

So, by this calculation, what did we get?

1. We used the **regular Euclidean algorithm** to find the GCD, and we were interested in the particular case where the GCD is 1.
2. Having found that the GCD is 1, we applied the **extended Euclidean algorithm**. It is a kind of rewriting of the original one: we always represent the remainder as a sum of coefficients multiplied by our original numbers.
3. We go down to the line where the remainder is **1**. That is our condition and why it works: we are interested in the case where the remainder we consider is 1.
4. Then **the coefficient next to the smaller number is the multiplicative inverse of the smaller number modulo the bigger number.** Here: 1 = **7** · 15 − 4 · 26, so 15⁻¹ ≡ 7 (mod 26).

### In-class Q&A: Does it work the other way around?

> **Student:** If we work modulo 15, would 4 then be the multiplicative inverse of 26?
>
> **Lecturer:** That would not happen, because 26 is greater than 15. This works for the smaller number: we find the multiplicative inverse of the smaller number modulo the bigger number. Otherwise it would not make sense; the bigger number is not a valid number modulo the smaller number. By definition it would be wrong. So in this case it is not symmetric. Good remark.

[Editor's note: the lecturer's answer is not quite precise. Modulo 15, the number 26 is simply 26 mod 15 = 11, and since gcd(11, 15) = 1 it does have an inverse. The same equation gives it: reducing 1 = 7 · 15 − 4 · 26 modulo 15 yields 1 ≡ −4 · 26 ≡ −4 · 11 (mod 15). So the inverse is **−4 ≡ 11 (mod 15)**, not 4 (the sign matters). Check: 11 · 11 = 121 = 8 · 15 + 1. What is true is that the procedure as taught is meant to give the inverse of the smaller number modulo the bigger one.]

### Human-friendly vs. machine-friendly version

What we did is, I would say, the **human-friendly version**. If you need to program it, you do it a bit differently: the "boring" way shown on the next slide, where you initialize some values and simply follow the steps. Once you have thought about it and know how it works, you can reproduce it. In both cases you get exactly the same result.

Which one you learn by heart is up to you. As a human I would of course prefer the human-friendly version. But if you need to write code, you would use this method.

**The machine-friendly method.** You keep track of an index i, a quotient **Qᵢ**, the remainders **Rᵢ**, and two coefficients **Uᵢ** and **Vᵢ**.

- **Step 0:** initialize the remainder with 26 (the bigger number); U and V are 1 and 0.
- **Step 1:** take the smaller number, 15; U and V are 0 and 1. Divide 26 by 15: the quotient 1 is your coefficient Q₁.
- Then follow the regular operation: divide 15 by 11, and so on. It is all similar to the steps we did by hand, just arranged so that it can be programmed more easily.

At the end, the result is already there at **step 5**: the V value is **7**, and this is your a⁻¹.

[Editor's reconstruction of the table, using Rᵢ₊₁ = Rᵢ₋₁ − Qᵢ · Rᵢ and the same rule for U and V. It matches the lecturer's result.]

| i | Qᵢ | Rᵢ | Uᵢ | Vᵢ |
|---|---|---|---|---|
| 0 | – | 26 | 1 | 0 |
| 1 | 1 | 15 | 0 | 1 |
| 2 | 1 | 11 | 1 | −1 |
| 3 | 2 | 4 | −1 | 2 |
| 4 | 1 | 3 | 3 | −5 |
| 5 | 3 | **1** | −4 | **7** |
| 6 | – | 0 | | |

In every row, Rᵢ = Uᵢ · 26 + Vᵢ · 15. At step 5, 1 = −4 · 26 + 7 · 15, the same equation as before, so 15⁻¹ ≡ 7 (mod 26).

I am not going to execute it step by step here; it yields exactly the same number we derived, in my view, in an easier way. If you prefer this one, use it, no problem. If you need to program it, you would have to think a bit more about how to formalize the human-friendly version, which is why the version on the slide is straightforward to implement.

> **Student:** There is also an easier way, using the remainder function …
>
> **Lecturer:** There are certainly several methods for calculating it, and it is up to you which one you use. These are not the only possible methods. I simply use these two; I call one human-friendly and the other machine-friendly. There are others you might prefer. The main thing is that you get the same result. That is what matters.

The slides also contain another example of the standard Euclidean algorithm for your reference.

### Wrap-up of the preliminaries

That was our preliminary introduction. Once again:

- A **multiplicative inverse exists only in some cases**: when the two numbers are **relatively prime**, i.e. they share no common divisor except 1.
- To check whether this is the case, apply the **regular Euclidean algorithm**. If the GCD is 1, the numbers are relatively prime.
- Then apply **any version of the extended Euclidean algorithm** you like to get the multiplicative inverse.

---

## 9. One-way functions

Now we are ready to discuss the next steps towards encryption.

The main problem, or challenge, in developing asymmetric encryption methods is to find methods or functions that allow **generating a pair of private and public keys** such that **the private key cannot easily be computed from the public key**.

For this, one uses so-called **one-way functions**. The idea is: **with some additional knowledge**, you can **efficiently** compute one key from the other. **Without this additional information**, it would be very difficult in a mathematical sense. And …

[Editor's note: this additional knowledge is usually called a **trapdoor**, and such functions are called trapdoor one-way functions.]

[Gap in the recording here.]

### Example: multiplication vs. factorization

… what you would practically do. Why is one direction easier? Because you can generate **big numbers and simply multiply them**. This operation is easy.

However, if you release the product, then, according to the statement I am communicating to you, **there is no efficient mathematical algorithm that finds the factors of a big number**. That is why one direction is easy and the other is difficult. If you have the two original numbers, you just multiply them, that's it. In simple words, and I am being a bit careless when I say this, the product is going to be your public [key]. Somebody who does not know your factors will have a hard time finding them, because they more or less have to do a **brute force** and try out all possible numbers.

Of course I am talking about **huge numbers**, not the small examples we did our calculations on. In practice you use huge numbers, and you also start with **prime numbers** for this multiplication.

### In-class Q&A: Why start with prime numbers?

> **Lecturer:** Why does it make sense to start with prime numbers? What would that protect against, especially given the factorization challenge I just mentioned?
>
> **Student:** So that the GCD is 1?
>
> **Lecturer:** Yes, but that is not the main thing. Think of the analogy of making it difficult. Say I don't use prime numbers, just any number. What kind of problem could I have?
>
> **Student:** For a prime number there is only one way to get the product: only those two numbers, only that prime can be a factor.
>
> **Lecturer:** Exactly. If I take an arbitrary number, I have to solve this problem myself first: I need to know whether there are other factors that are maybe easy to compute. Maybe it is divisible by 3, or by 5, which is easy to check, but I would have to check very many numbers. If I have a big prime number, there is nothing to find except the one divisor. And it also means that whoever tries to solve the problem will have a hard time, because they do not know which prime I used, and they have to try out a lot of different numbers. That is a very rough idea of why it makes sense.

### Hard problems behind the methods

The first encryption method we look at is based on this **difficulty of factorization**: given a huge number, there is no efficient way to compute its factors. For the creator of the keys, it is a piece of cake: you select two numbers yourself and multiply them. The forward operation is straightforward for you; the backward operation, going from the product to the factors, is not.

Methods such as the **Diffie–Hellman key exchange** (which, although it is used to agree on a symmetric key, is itself an asymmetric method) are based on another problem, the **discrete logarithm problem**. We will talk about it later.

Overview of what we will look at:

| Method | What it is | Underlying hard problem |
|---|---|---|
| **RSA** | Asymmetric encryption | Factorization |
| **Diffie–Hellman** | Not an encryption method itself, but an asymmetric method for **agreeing on a symmetric key** | Discrete logarithm |
| **ElGamal** | Asymmetric encryption that makes use of the idea of Diffie–Hellman | Discrete logarithm |
| **Elliptic curves (ECC)** | Asymmetric methods on elliptic curves | Discrete logarithm, defined in a different way |

### In-class Q&A: Why elliptic curves?

> **Lecturer:** By the way, does anybody know why we use elliptic curves in cryptography? What was the main reason to have methods based on elliptic curves?
>
> **Student:** Compared to something like RSA, we can use smaller numbers, so it is easier to compute.
>
> **Lecturer:** Right, indeed. The main advantage of elliptic curve cryptography is that the **calculation is more efficient** than, for instance, standard RSA. It is not as efficient as symmetric encryption, but way better than RSA or Diffie–Hellman. That was the driving force behind **ECC (elliptic curve cryptography)**. We will discuss the exact gain of ECC compared to RSA later, when we discuss elliptic curves.
>
> **Student:** ECC is also much younger.
>
> **Lecturer:** Yes, it is younger. First we had RSA, and much later we got elliptic curves.

---

## 10. RSA

### History

But first, RSA. It is amazing how old this method is: it was proposed in **1977 at MIT** in the US, and for a long period of time it was **patented**. It is the **first public-key cryptosystem** that was proposed. The idea goes back to **Diffie and Hellman**, but they did not work it out completely as an encryption method.

**RSA** is the abbreviation of the inventors' names: **Rivest, Shamir and Adleman**.

The first picture [on the slide] was taken at the time they proposed it; the other one is much later, and nowadays they are even older.

### Facts about RSA

- RSA is an **asymmetric encryption and decryption scheme**.
- It works with **different key lengths**. Nowadays we should use **at least 2048 bits**.

> **Lecturer:** Compared to symmetric encryption, what comes to mind directly when you hear this?
>
> **Student:** The size is several times larger.
>
> **Lecturer:** Right, the **key is much longer**. For symmetric encryption we said that something over 100 bits is fine; here it is secure only starting from roughly 2000 bits. And if the key is much longer, what does that imply?
>
> **Student:** You pay for it with computation.
>
> **Lecturer:** Yes, you calculate with much bigger numbers. That is the problem: the **calculations are less efficient**. As we will see, elliptic curves allow **smaller key sizes for similar security**.

[Editor's note: the student said roughly "4 to 5 times" larger. 2048 bits vs. 128 bits is in fact a factor of 16.]

- RSA allows a **variable block size**, but the block must be **smaller than or equal to the key size**.
- The **cipher blocks are always as long as the key**.
- As I already told you, we rarely use asymmetric encryption for a longer time. We just use it to **get a symmetric key**, and then do everything else symmetrically.

[Gap in the recording; the start of the next fragment is unclear ("… become. So put guarantee perfect quality …").]

### What RSA can be used for

- [Encryption, as above, mainly to exchange a symmetric key.]
- **Encrypting authentication challenges.** We will see some examples of that later.
- **Constructing digital signatures.** For digital signatures we already have the idea: we compute the **hash value** and then **encrypt the hash value with the private key**.

### RSA key generation

Let's start looking at RSA. It goes as follows.

1. **Select two prime numbers p and q.** In reality these are huge primes.
2. **Compute n = p · q.** This is straightforward.
3. **Compute φ(n) = (p − 1)(q − 1).** Also straightforward.
4. **Pick a candidate e** and run the **Euclidean algorithm**: is it invertible, i.e. gcd(e, φ(n)) = 1? Surprise, surprise, this is what we just learned. If it is not invertible, we forget it and take another candidate until we succeed. If yes, we are happy and **release n and e**: **(e, n) is the public key**.
5. **Compute the private key d**: run the **extended Euclidean algorithm** to find d, the **inverse of e modulo φ(n)**. You can also compute it before releasing the public key; it does not matter. **d is the private key.**

[The recording jumps from step 1 straight to checking invertibility; steps 2–3 are filled in from the lecturer's recap a moment later.]

### In-class Q&A: How do we know such large numbers are prime?

> **Student:** Once you choose two prime numbers, how do you make sure they are prime, since they are very large?
>
> **Lecturer:** There are particular **tests for primality** in practice. And, by the way, there was recent news in this regard. Has anybody heard?
>
> **Student:** [unclear in the recording] … hypothesis?
>
> **Lecturer:** Right, thank you. It is about how prime numbers are distributed. In general this is not known, or was not known. There was just this hypothesis from, I think, the 1950s or so. Now, with the help of AI, there apparently is a proof; the news was roughly two weeks ago. However, if I remember correctly, this proof is something like 10,000 pages long, and I don't know whether somebody has checked it already. I hope it can be split into parts so it can be checked in parallel. So, since a few weeks, there possibly exists a proof about the distribution of prime numbers.
>
> In general, though, there are tests for primality. You can imagine that this is a mathematical field of its own: analysis of prime numbers, their distribution, and so on. In practice you take a candidate, maybe with some hints about the distribution, and then you test whether the number is prime or not.

[Editor's note: the name of the hypothesis is not intelligible in the recording, and the lecturer was unsure about the details of the news item. They are kept as said and have not been verified.]

### In-class Q&A: Do we have to do this every time?

> **Student:** Does RSA have to do this every single time when choosing p?
>
> **Lecturer:** First of all, you do not change the key that frequently. We are not talking about symmetric keys. Symmetric keys are needed very frequently: these are so-called **session keys**, and each time you communicate you generate a completely new key for symmetric encryption. For asymmetric encryption you do not need that, because you usually **keep the key for a longer period of time**, and you also do not use it to encrypt a lot of data.
>
> The key property here is that **p and q must stay secret**. If you generated a new key using the same p and q, there is a chance that someone could get these numbers, and then the method is broken. You rely on the secrecy of p and q. There are of course methods for generating related keys; remember, we discussed related keys when we talked about AES. With related keys you possibly reuse something from before. But in general, the quality of protection depends on the secrecy of p and q, and **reusing them is a potential risk**.
>
> The good news is that you do not need to generate keys very often. But let's first look at the general idea of how it works, and then we will discuss the implementation.

### Recap of key generation, and why e and d are interchangeable

So: you select two primes, compute the product, compute φ(n) = (p − 1)(q − 1), get a candidate for e, run the Euclidean algorithm to check that it is invertible, and if so release n and e. Then you compute the private key d with the extended Euclidean algorithm.

Earlier I told you it does not matter which key you release. As you can see here, **e and d are in a way equivalent**: you can release one and keep the other secret. For example, you could just as well have selected d first, checked that it has a multiplicative inverse (the answer is yes, of course), and computed its inverse with the extended Euclidean algorithm. They are interchangeable as we use them in the calculation, **because each is the multiplicative inverse of the other**.

And clearly, if

e · d ≡ 1 (mod φ(n)),

then their product is some factor times φ(n) plus 1:

e · d = k · φ(n) + 1.

This is just another way of writing it.

### Encryption and decryption

The last thing for today; we continue next time.

We take two primes, compute the product, and find a number that is the multiplicative inverse modulo φ(n). If you release n but nobody knows the factors, **there is no efficient way to compute φ(n)**.

You need to **encode your message as numbers smaller than n**. Then it is as simple as this:

- **Encryption:** take the message m to the power of e, modulo n. Both e and n are parts of the public key.

  **c = mᵉ mod n**

- **Decryption:** take the ciphertext c to the power of d, also modulo n.

  **m = cᵈ mod n**

I will not go into details now; we will do it without stress at the beginning of the next lecture. But as you can already imagine: you raise the message to the power of e and then to the power of d, and e times d "yields 1", so you get m to the power of 1, which means the original message.

[Editor's note: more precisely, e · d is not 1 but k · φ(n) + 1, so (mᵉ)ᵈ = m^(k·φ(n)+1) ≡ m (mod n). Why the m^(k·φ(n)) part disappears is what the next lecture covers.]

### Outlook

In the next lecture we will look at RSA more closely and in more detail. We will also discuss how to **perform the calculation efficiently**, because with big numbers you will quickly reach numbers that are no longer manageable. We will look at more efficient methods for that, and then we will start looking into … [the recording ends here].


