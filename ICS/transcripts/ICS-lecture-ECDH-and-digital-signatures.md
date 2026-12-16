# ICS Lecture Transcript: ECDH, Deriving a Symmetric Key, Double-and-Add, Digital Signatures, Existential Forgery and Certificates

*Cleaned-up transcript of the lecture recording of 15 December 2026 (Introduction to Cyber Security, Prof. Panchenko). Obvious speech-recognition errors are corrected, filler is removed, and the text is split by topic. Wording follows the lecturer as closely as possible. Editor's notes are in [square brackets].*

*Status: one recording fragment. It starts in the middle of elliptic curve Diffie–Hellman (ECDH) and runs to the end of the lecture ("See you on Thursday"). The beginning of the lecture (announced last time: group cardinality and which curves are used in practice) is not in the recording. There is one gap: the recording jumps from the PKCS standard straight into certificates. Continues `ICS-lecture-EC-point-addition-and-ECDLP.md` (10 December).*

*Speech-recognition fixes used throughout: "cosmic part", "cosmic key" = public part / public key; "DP Kalman", "diffie-Hellman" = Diffie–Hellman; "insert Bob" = in Bob's case; "AS", "ASP", "AS 256" = AES, AES-256; "Node" = no; "Anthropic" = not trivial; "catch-up construction" = Keccak (sponge) construction; "we don't step" = the squeezing step; "cache or expand" = hash or expand; "0.1 million P" = 1 million P; "square and multiply" (for points) = double-and-add; "CDLT" = ECDLP; "Paul" = all; "cache one" = hash function; "with a phone", "on the phone" = [unclear, probably "with RSA" / "on the board"]; "something complex" = something compact; "One minus", "one Wayne's property" = one-wayness (pre-image resistance); "if" (as a person) = Eve; "else" (as a person) = Alice; "is false" = is as follows; "mod M", "mod S" = mod n; "highly paired" = valid pair; "tiers" = pairs; "original protection law" = original protocol; "AI, public infrastructure" = PKI, public key infrastructure; "OTP website" = [probably "BTU website" or "HTTPS website"]; "security tickets" = security certificates.*

**Contents**

1. ECDH: Diffie–Hellman over an elliptic curve
2. Choosing the secrets
3. From a shared point to an AES key
4. Large multiples are not larger points
5. How big may the secret be?
6. Double-and-add
7. Security of ECDLP
8. Recap: MAC vs. digital signature, non-repudiation
9. Deniability in messengers
10. Digital signatures with RSA
11. Is the public key authentic?
12. Existential forgery
13. Defences: structure in the message, or sign the hash
14. Multiplicative forgery
15. PKCS
16. Certificates and the root of trust

---

## 1. ECDH: Diffie–Hellman over an elliptic curve

[The recording starts after the domain parameters, the curve E and the public starting point P, have been introduced.]

What do you do then? You calculate the public part. So let's say you have Alice, and Alice calculates the **public key of Alice**, and this is nothing else than **A = a·P**, where small a is the secret. It is a number: **how many jumps you do**. A has some coordinates (x_A, y_A). This is what is communicated publicly: you send the point A, or more precisely the coordinates of the point.

> **Student:** P is private, right?
>
> **Lecturer:** No, capital **P is public**. It is the starting point. Everybody knows the starting point, and everybody knows the final point, but **nobody knows how many steps I needed to reach it**.

Brute forcing would basically mean calculating the sequence P, 2P, 3P, 4P, and so on; one of them would lead to this point. The advantage of the one who knows the number of steps is that his computation can be extremely more efficient. If you know which value you are targeting, you can, for example, add 1 million·P to 1 million·P and right away get the point 2 million·P. The one who attacks the scheme needs to calculate all the 1 million intermediate results, because you never know which number exactly will lead you to this point.

So that is what is sent from Alice to Bob. Similarly, Bob generates his public key as **B = b·P**, with some coordinates (x_B, y_B), and this is communicated from Bob to Alice.

> **Lecturer:** What do you think is the next step? How do we calculate the joint secret? Taking into account what you know from regular Diffie–Hellman, you can maybe already anticipate it.
>
> **Student:** Bob receives aP and multiplies it with his secret.
>
> **Lecturer:** Yes. Bob receives aP, without seeing the value a, and multiplies it with his own secret b. So he gets **b·a·P**. Similarly Alice gets bP from Bob, multiplies it with a and gets **a·b·P**.

What is this at the end of the day? It is **a point on the curve**. The observer knows P and saw the coordinates of A and of B. These are the public values: P, the coordinates of point A, the coordinates of point B. There is **no efficient algorithm** that would allow the observer to calculate the point abP from them. [At least until recently; with the new AI-based methods] we don't know yet. That is always my remark; I hope this question will be answered in the crypto course in the summer.

So this is the definition of **Diffie–Hellman over an elliptic curve**.

## 2. Choosing the secrets

> **Student:** Do you need to choose a and b randomly?
>
> **Lecturer:** Yes, they **must be chosen randomly**. If you do anything different, for example select them according to some scheme, it can be exploited by the attacker. It should of course be a **big number that is unpredictable**. That is the idea.

## 3. From a shared point to an AES key

All we have at the end are the **coordinates of a point**. Now we want to use this value, for example, with AES in the next step. However, the number we get here maybe does not satisfy the conditions for AES. Is the problem clear? First of all, we have **two huge integers**, the x and the y coordinate. But we want to apply, for example, AES-256 and use it as a secret key. Is the value going to be longer or shorter? I don't know. But there is a solution for whatever it is.

> **Lecturer:** Can you think of a solution?
>
> **Student:** Hash it?
>
> **Lecturer:** Yes, you can hash it. If you want an output of a particular length, you need a hash function with that output length. And if the output is longer, you can **cut it off after hashing**. OK, what if it is shorter?
>
> **Student:** Padding.
>
> **Lecturer:** Padding I would not recommend. Why is padding maybe not an optimal idea?
>
> **Student:** Because then the key has a known structure.
>
> **Lecturer:** Yes, absolutely. **Padding always means something predictable**, and you don't want anything predictable in your key. The value of those additional bits is 0 [known]. It is even more than that: it would probably help you to recover other bits as well. I would say that is not trivial, one needs to think about what exactly the impact would be. But at least you **don't benefit from those additional bits**. So let's not pad. What else?
>
> **Student:** Concatenate it with itself.
>
> **Lecturer:** Is that a good idea?
>
> **Student:** Then there is a repeating pattern.
>
> **Lecturer:** Exactly. You give it a structure, and a key should be unpredictable. If, let's say, we use 160 bits but we know that 80 bits are repeated, it is a weak key; you know the structure. Let's think of something different.
>
> **Student:** Repeat it, but apply some operation to the repeated bits?
>
> **Lecturer:** We should not repeat it. But think of what we looked at in the previous chapters. How can we expand it? We even have a construction that we said can be used for that.
>
> **Student:** The key expansion we do for stream ciphers.
>
> **Lecturer:** Exactly.

So one possibility: we use, for example, the **Keccak (sponge) construction**. What do we actually have? We have a **seed**, and from the seed we want to get a random-looking sequence of the length that we need. So we take some [cryptographically secure] random number generator with the seed, or for example the Keccak construction that we use for SHA-3: the **squeezing step** generates output, and we can apply it to get a sequence of the desired length. This is how, regardless of the size of the coordinate we get, we obtain a key of the right length.

> **Lecturer:** And by the way, we get two coordinates here, x and y. How should we deal with that? Any ideas?

Actually, you can take either of them, or both. It just must be **agreed on both sides** that both do the same. For example, it is OK to take just one of them [the slides: the x coordinate] and proceed as we discussed: hash or expand, to get the length that you need.

[Editor's note: in practice this step is called a key derivation function (KDF), e.g. HKDF. On the slides, Alice and Bob agree that the x coordinate of abP is the shared secret.]

## 4. Large multiples are not larger points

I told you that knowing the number of steps, we can do much faster jumps. With the 1 million example, we don't need to add P to 1 million·P to get 1 000 001·P and so on, one at a time.

> **Lecturer:** By the way, is the calculation with the point 1 million·P more complicated than with P itself? Do we get bigger numbers?
>
> **Student:** No.
>
> **Lecturer:** No. These are just some points. They look nice here in the case of real numbers, but over a finite field they are just some weird points; they don't look as nice as this curve anymore. We are jumping between those points, and **the coordinates of 1 million·P are not necessarily bigger than those of P**. They can even be smaller. That is what we can say in general.

## 5. How big may the secret be?

> **Student:** When we choose a or b randomly, there is a chance that a or b is greater than the cardinality [of the group].
>
> **Lecturer:** There is of course a **bound**, and we select values within the bound. So they must be **smaller than the cardinality, but random and big**.
>
> **Student:** But does it matter? If the number goes beyond the cardinality, the points just keep repeating, right?
>
> **Lecturer:** According to the scheme, the number should be selected smaller than the cardinality. I need to think about what the impact of a bigger number would be. But the direct impact is simply that you need to **perform more calculations without gaining any additional security**, because the attacker who brute forces would hit the point before getting that far. So I would assume the answer is: you don't benefit from it being larger.

[Editor's note: since #E·P = 𝒪, the points repeat with period #E (or the order of P), so a and a mod #E give the same public key.]

## 6. Double-and-add

We can do these faster steps to converge quickly to the point we are looking for. Similarly to the idea we had for efficient RSA exponentiation, there is a method for this calculation.

We represent the number, in this case not the exponent but this coefficient, surprise, surprise, in **binary**. Remember, we also had the binary format of the exponent in RSA. And, surprise, surprise, we **scan it from left to right**. The idea is pretty much the same; only the operation we perform is a bit modified.

[The lecturer called it "square and multiply" here by habit; for points the method is **double-and-add**.]

In every iteration, the operation we do is **double**: we double the point.

> **Lecturer:** Which operation did we have in RSA? Do you remember?
>
> **Student:** Square.
>
> **Lecturer:** Exactly, square is the right answer, because it was square-and-multiply. So here we double. And there was a particular situation. What was the condition?
>
> **Student:** If the [next] bit is 1.
>
> **Lecturer:** If the current bit is 1, what did we do?
>
> **Student:** Multiply.
>
> **Lecturer:** Exactly. Here we double. What can you anticipate for the other step?
>
> **Student:** Add.
>
> **Lecturer:** We add, right.

So where we used to have square we now **double**, and where we used to have multiply we now **add**. We always double the point, and if the next bit is 1, we additionally add P. This is the efficient method that lets us skip all those useless steps. Any questions, all? Good.

## 7. Security of ECDLP

Something about security. Until recently, the best known algorithm for brute forcing this was as follows. I give this remark again: we need to double check the outcome of the recent developments with AI. But until then, the best known algorithm for computing the **elliptic curve discrete logarithm problem (ECDLP)** requires … what would you think? As a hint, it is related to our p [the size of the group]. [It requires about √n steps; for a 256-bit curve] the square root is **2¹²⁸**, which is considered to be safe. Once again, we need to double check what the impact of the AI solutions is now.

There are many attempts, approximation methods and so on, and the most efficient of them requires that many steps. So it is, so to say, the **best optimisation of brute force**. Without any optimisation we would need **2²⁵⁶** steps. Some optimisations allow you to exclude some steps, or say which steps are more probable, and so on. This is the best known optimisation, taking into account the state of research.

[Editor's note: the slides name brute force and Pollard's rho; Pollard's rho needs about √n group operations, i.e. 2¹²⁸ for n ≈ 2²⁵⁶. That is why ECC-256 corresponds to 128-bit security.]

So that is the result on elliptic curves.

## 8. Recap: MAC vs. digital signature, non-repudiation

Then I want to address some other points. Let's now talk briefly about signatures.

> **Lecturer:** We used symmetric cryptography to protect integrity. What did we produce?
>
> **Student:** Symmetric keys?
>
> **Lecturer:** No, not a good answer.
>
> **Student:** A digital signature, with public and private key.
>
> **Lecturer:** That is the asymmetric one. With a symmetric key we embedded the key into the hash function. What was it called?
>
> **Student:** MAC.
>
> **Lecturer:** MAC, exactly. Message authentication code.

We said that for a MAC we first need some **channel to communicate the key**. And additionally there was a disadvantage: there is a property that cannot be guaranteed, because with a symmetric key **more than one entity knows it**.

> **Student:** Non-repudiation.
>
> **Lecturer:** **Non-repudiation**, exactly. There is more than one entity able to perform the action, so you cannot claim that it was this entity, because there is always an alternative.

## 9. Deniability in messengers

By the way, some protocols in some messengers deliberately allow **repudiation**, because sometimes you want to be able to deny that you did it.

> **Lecturer:** What do you think they do? Let's assume you construct a messenger and want this property, like in Signal or wherever. You want to be able to repudiate. I can give you a hint: you would release something.
>
> **Student:** Your public key?
>
> **Lecturer:** The public key is not a problem anyway; it is public for everyone. You need to release something different. We would release a key, not the public one: **the secret key that we use to generate signatures**. If you release it, anyone else could have made those signatures as well.
>
> **Student:** Isn't that like shooting yourself in the foot?
>
> **Lecturer:** Why? During the communication I keep it. After I'm done, I don't release the key for encrypting the messages, I only release the **key for signing**. The messages are usually encrypted with a symmetric key anyway. And I throw the signing key away and never use it again.
>
> **Student:** But now anyone can read the messages …
>
> **Lecturer:** No. Which key did I say I would release? The signing key. It is not the key that is used for encryption. And I will not use this signing key anymore; it is a kind of **session signing key**.

During the communication you believe that this key belongs to me; this can be ensured by certificates and so on, we will talk about certificates very soon. After the communication I release it, and from then on **the key should not be trusted anymore, because everybody could have signed with it**. Before it is released, everything is fine. The **secrecy of the messages is still preserved**, because you do not release the encryption key. The encryption key remains secret, and you would actually forget it yourself: you usually generate a symmetric **session key** for the communication, use it, and then forget it.

So this is how you can later deny that it was you: the symmetric key you forgot, the communication is over, you don't have it; the signature key is released, so anyone could have signed. The whole process is a bit more complicated, but in a nutshell this is how messengers provide **plausible deniability**: deniability that you were the one who wrote a particular message, **after the communication, not during it**. That is why it is not shooting yourself in the foot: you do it when your communication is over and you will not use that key for signing again.

[Editor's note: the classic example is OTR (Off-the-Record Messaging), which publishes its per-session **MAC** keys after use; Signal gets deniability by authenticating messages with shared symmetric keys instead of signatures.]

## 10. Digital signatures with RSA

Whenever we talk about digital signatures, we said we want to use asymmetric cryptography. For that you **"encrypt" what you want to protect with the private key, not with the public key**. For encryption, someone uses your public key to encrypt a message for you, and you use your private key to decrypt. For signatures, you use your **private key** to encrypt, and everybody who has the **public key** uses the decryption operation to see what is inside and to make sure that it was indeed generated by you.

If you consider methods like RSA, the values e and d that we use are, in a way, **symmetric**: mathematically it doesn't matter which one we use as public and which as private, in which order you apply them. We also had the remark that the secret one should not be a small number, otherwise it is easy to brute force. That's why practically it is done this way: there is a **standard small public value e**; the verifier applies it to the signature and checks whether the result matches the message. And this indeed works. You don't need to look at the details, because, as I said, e and d are symmetric.

## 11. Is the public key authentic?

Here, similarly to our discussion about Diffie–Hellman, it is **extremely important that the public key comes from the entity you expect**. If you want to make sure that a message comes from Alice, but you do not have the right public key of Alice and instead somehow got a public key of Eve, then Eve can send any message to you and you would believe it is an original message. So you must be sure that the public part indeed belongs to a concrete entity. How to deal with that we will discuss in the follow-up chapter on **certificates and public key infrastructure**.

## 12. Existential forgery

There are some particularities that can happen when you use signatures. One of them is called **existential forgery**.

> **Lecturer:** Who knows it? Heard of it? Existential forgery? No one? OK, then let's look at it in more detail.

It is an artificial construction, as we know from previous examples: sometimes it is possible to construct something that an attacker does not necessarily benefit from right away, but here, **a valid pair of message and signature that the original sender has never produced**. And this should never be possible. Existential forgery is one such example.

What happens? An attacker **chooses some value s randomly** and claims that this is a signature generated by Alice on the message **m := sᵉ mod n**. A big difference from the regular process: you choose a signature and then **calculate a message that matches this signature**.

> **Lecturer:** What is the implication? Can you freely choose your message?
>
> **Student:** No.
>
> **Lecturer:** Absolutely not. You can freely select your signature, and then you see what message you get. Usually this message is going to be **nonsense**. But still this situation is undesired. Why? Because this pair was never produced by the original sender, an attacker can present it, and **the verification works**.

Let me draw it a bit more, with our RSA example. Public values: **n and e**. **d is private.**

- **Regular signing.** Select m. The signature is **s = mᵈ mod n**. You release m and s.
- **Regular verification.** You take s, raise it to the power of the public key, reduce mod n, and check whether it corresponds to m: **sᵉ mod n = m?**

> **Student:** For signatures, don't we use private keys?
>
> **Lecturer:** Yes, usually we would. [For signing.] Verification only needs the public key.

- **Existential forgery.** The procedure is as follows. What do we select? Not a message: we **select the signature s**. That is the freedom of the attacker. Then calculate **m = sᵉ mod n**. Can we calculate it? Yes, because we only use the public key. So the approach is kind of weird: we select the signature and calculate the message. We release m and s.
- **Verification.** Does it work? We check whether sᵉ mod n = m. Of course it works, because that was our construction.

Hopefully it becomes clearer after some time for digestion. Once again: the regular approach takes a message and generates a signature by raising the message to the private key. You have full control over the message, you can sign any message you want. Existential forgery also has a limitation: you **cannot arbitrarily select the message**. You start with a signature and then calculate a correct message that matches it, by raising the signature to the public e mod the public n. You release message and signature, and the verification works.

To what extent the attacker benefits depends on the situation, because he cannot freely select the message; he can simply generate correct pairs of message and signature. However, from the perspective of security and of the original protocol, this should never happen: **nobody else should be able to generate a valid pair of message and signature**. I agree, you don't have control over the message, but you generate a valid pair, and this should never happen.

> **Student:** Does that mean there are multiple pairs, multiple valid s for a single message?
>
> **Lecturer:** For a particular m there is **exactly one s**, because there is just one number **mᵈ mod n**.

So this attack is called existential forgery, once again: it allows you to create valid pairs that withstand the verification of the signature.

## 13. Defences: structure in the message, or sign the hash

> **Lecturer:** Now the question to you: how can we protect against this? There are some easy methods. Does anybody have a clue? A hint: if the attacker has no control over the message, why not impose something on the message that must be valid in this scheme?
>
> **Student:** [inaudible] … a MAC?
>
> **Lecturer:** You mean MAC address or message authentication code?
>
> **Student:** You could show that the message has a key embedded, using HMAC or so.
>
> **Lecturer:** First of all, that makes it a bit problematic, because so far we use asymmetric cryptography. When you start talking about MACs, we need a symmetric key, and the next question I would ask is: where does this key come from? We could end up there, but maybe you can think of a much simpler thing where we don't need MACs and symmetric keys. What can we impose on the message so that this simple generation becomes infeasible with extremely high probability?
>
> **Student:** A timestamp. Or some special structure.
>
> **Lecturer:** Where do we put it?
>
> **Student:** In the message itself.
>
> **Lecturer:** Right. We say the message is **not allowed to be random anymore; we require a special structure**. Exactly.

This can be anything, for example a specific **prefix and ending**. Then the chances that you end up exactly there are extremely small, because you have no control over m. For the legitimate signer it is very simple: you start from the message, put in the structure, and sign. An obvious protection. If you want, you can put a **timestamp** as well, say at the beginning, and it must be a valid one. That would be a simple method.

> **Lecturer:** We also know a more sophisticated method that we were dealing with all the time. We had almost a whole chapter about it. What is it?
>
> **Student:** What if we do not sign the message, but its hash value?
>
> **Lecturer:** Yes. Do not encrypt the message, but **calculate the hash and sign the hash**.

Then you only have to compute the signature over a **small piece of data**. The message is potentially long; maybe it is a file, and it is huge. Why should we encrypt it all with RSA? We calculate the hash value, which is something compact.

> **Lecturer:** Would this work? Can the attacker still generate a correct pair?
>
> **Student:** Then there is a hash value, and he has to find a message that hashes to it.
>
> **Lecturer:** Right. Which additional property of the hash function does he need to break now?
>
> **Student:** One-wayness.
>
> **Lecturer:** Yes.

So if by convention **we do not sign the message, but the hash of the message**, this not only increases efficiency (let's assume you have a 1 GB file: you would need to process the whole 1 GB with the scheme we had on the board; better use a hash, then the digest is, let's say, a few hundred bits [the recording says "112 bits"]), but it also **protects against existential forgery**. Even if the attacker is able to generate a hash value [by choosing s and computing sᵉ], he needs to **break the one-way property** to come up with a message that matches this hash value.

## 14. Multiplicative forgery

Another problem in the same category as existential forgery. If we have two messages m₁ and m₂ and the corresponding signatures s₁ and s₂, then we can calculate a valid signature for their **product**: **s₁·s₂ is a valid signature on m₁·m₂**. It is similar to existential forgery: you cannot arbitrarily select this message. But you end up once again in a situation where you can construct a valid signature for a message that the original sender never sent, and from a security perspective this is bad enough. This should not happen.

> **Lecturer:** The methods we discussed, giving the message a structure or taking a hash value: would they also protect against this second attack? Both methods?
>
> **Student:** The hash should be good, but I don't think the structure would protect against it.
>
> **Lecturer:** Eventually **both would work**. If you multiply the messages, this **destroys the structure**. If you multiply hash values, you don't know which message the product corresponds to. So both methods protect against it.

[Editor's note: with hashing, the attacker would need a message m with h(m) = h(m₁)·h(m₂) mod n, which again means inverting the hash. With structure, the product of two well-formed messages is almost never well-formed.]

## 15. PKCS

So practically, to get rid of such attacks, we of course always use a hash. But additionally there are specific schemes for **encoding the message to give it a structure**. There is a dedicated standard for that, called **PKCS** [Public Key Cryptography Standards; on the slides PKCS#1 v2.2 with RSAES-OAEP for encryption and RSASSA-PSS for signatures] …

[Gap in the recording: it continues in the middle of the introduction to certificates.]

## 16. Certificates and the root of trust

… [a problem] that is very important and still unsolved [so far in this lecture]: how do we make sure that a particular key indeed belongs to a particular entity? Practically, when we talk about this, we deal with the topic called **certificates**; maybe you have heard the term **PKI, public key infrastructure**. This topic defines how to tackle the problem and how to address it in real-world settings.

Whenever you use your computer, you communicate with all possible websites, and you somehow trust the websites you visit. How come? **What is the root of trust?**

> **Student:** Security certificates, the HTTPS thing.
>
> **Lecturer:** Yes, but how does your browser know that in those packets there is the right key of Alice, let's say Alice is BTU, that the key indeed belongs to BTU?
>
> **Student:** CA certificates.
>
> **Lecturer:** What is CA?
>
> **Student:** Certification authority.
>
> **Lecturer:** Let's first start: what is a certificate, in a very simple form?
>
> **Student:** A certificate is a data structure that **ties a public key to an identity**.
>
> **Lecturer:** Exactly. In its minimal configuration it is exactly that. In reality a certificate has many additional fields, but the main thing is the **identity and the public key**. That is exactly what it is about: you need to make sure that this is indeed the public key of Alice. When you visit a website, what is the identity?
>
> **Student:** The URL?
>
> **Lecturer:** The **domain name**. And the public key is the public key. This structure needs to be protected. How?
>
> **Student:** By a signature.
>
> **Lecturer:** Exactly, it needs to be **signed**. Taking into account what we just discussed, what would you do to create the signature?
>
> **Student:** Generate the hash of the certificate and sign it.
>
> **Lecturer:** Exactly. You **sign the hash of the content of the certificate**, and for that you apply your secret key. Private key; secret and private are synonyms. Now the next question: **who should sign?**
>
> **Student:** The person whose identity it is.
>
> **Lecturer:** Bad idea. Then everybody would sign for himself, and I could sign whatever I want.
>
> **Student:** A central authority, a certification authority.
>
> **Student:** The DNS server?
>
> **Lecturer:** No, we are not talking about DNS. Forget this word.
>
> **Student:** A third party that we trust.
>
> **Lecturer:** Yes, a trusted third party; in general we call it **TTP**. The certificate is **signed by a TTP**. How is this problem solved in real life?
>
> **Student:** The internet provider?
>
> **Student:** The root CA, like Let's Encrypt.
>
> **Lecturer:** What I mean by real life: let's forget we have anything digital. You go to the exam, and Fabian decides to check whether you are Alice or Bob. How does he do it?
>
> **Student:** ID card? Identity card or student ID.
>
> **Lecturer:** Right. When you travel, you show your ID or passport. Who is the TTP in that case?
>
> **Student:** The office that issues the passport.
>
> **Lecturer:** The country, the authority, the **government**, right.

In this case Fabian knows what the student card looks like, and he **trusts the issuer** of the student card: that the issuer checked that the photo indeed corresponds to your identity, in this case your name.

Now the digital case. You visit some website, and your computer does not issue any warning. The connection is usually encrypted by default, and you trust it. How come? Because you trust your computer, and your computer trusts whom? Who signed the certificate of the site? The TTP. **Who is the TTP and where is it stored on your computer?**

> **Student:** The operating system?

It could be the operating system, but when we deal with web browsing you usually use a web browser, and the **web browser has a list of certification authorities it trusts**. And all of us are **blindly trusting what the vendor of the web browser put on that list**. In most browsers you can go to the settings and see the certification authorities your browser trusts. You can exclude or add some; it is up to you. But by default you take everything your vendor says is good for you, use it, and don't care.

The certificate must be signed by one of the certification authorities your browser trusts. That is why the certificate also has to **name the CA**: there are hundreds of certification authorities in general, your browser usually has dozens, and it needs to know which signature key to use for checking. As a certificate owner, to get a certificate issued for your public key, you go to one of those certification authorities and get such a certificate. Usually it also contains at least the **validity period**, how long it is valid; there are good reasons for that, which we will discuss in detail.

> **Lecturer:** Has anybody ever checked or changed that list?

Theoretically, the vendor of the browser you use can, with the next update, change the list, add for example a **malicious certification authority**, and you would use it and be happy. Who would check it after every update? So this is a **potential source of insecurity**. Another question is **how those authorities actually check that a particular public key really belongs to this identity**. We will handle that in the last lecture.

Thank you. See you on Thursday.

[End of recording.]
