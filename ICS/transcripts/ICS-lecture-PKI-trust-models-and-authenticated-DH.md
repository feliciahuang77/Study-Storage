# ICS Lecture Transcript: Recap of Signatures, Certificates, PKI, Trust Models, Revocation, X.509 and Authenticated Diffie–Hellman

*Cleaned-up transcript of the lecture recording of 17 December 2026 (Introduction to Cyber Security, Prof. Panchenko), the last lecture before the winter break. Obvious speech-recognition errors are corrected, filler is removed, and the text is split by topic. Wording follows the lecturer as closely as possible. Editor's notes are in [square brackets].*

*Status: one recording fragment. It starts a few sentences into the recap of the last lecture (multiplicative forgery) and runs to the end ("Merry Christmas, Happy New Year"). The slides for this part (certificates, PKI) are not in the uploaded Chapter 4 PDF, so nothing here was checked against slides. Continues `ICS-lecture-ECDH-and-digital-signatures.md` (15 December).*

*Speech-recognition fixes used throughout: "multiplicative owners" = multiplicative forgery; "fashion", "cashing", "cash" = hashing, hash; "fion" = hashing; "bombing private here" = using the private key; "massacre", "literaby size" = huge message, a gigabyte in size; "one wainless property or a hashtag" = one-wayness property of the hash; "existential pleasure intact", "existential project" = existential forgery attack; "is home" = [anyone]; "hearsay", "our safe" = RSA; "E and E" = e and d; "55,000 something" = 65,537; "PKCS car" = PKCS; "security" (as a document) = certificate; "South of Education Authority", "dedication of art", "specification authority" = certification authority (CA); "student training", "student planning part" = student ID card; "water police" = border police; "public in massage" = public key infrastructure (PKI); "change of certificates" = chains of certificates; "thats", "met that is called" = Let's Encrypt; "HDPs", "HGDPS", "HCPS", "Asian ideas" = HTTPS; "HGPS everywhere" = HSTS; "certificate image", "pink certificate" = certificate pinning; "process education", "crush" = cross-certification, trust; "fire case" = hierarchy; "Ific", "gizawat", "loser three" = [the figure], user 1, user 3; "CAUP" = CA2's public key; "pretty good price" = Pretty Good Privacy (PGP); "chapter of Hima" = chapter on e-mail [security]; "revolve", "relevations" = revoke, revocations; "expatment line", "X-on time" = X.509; "Nutrico, reviewing, elliptic carbon economy" = elliptic curve Diffie–Hellman ephemeral (ECDHE); "Sia", "alamol", "Jesus, God" = [Galois], GCM; "Sexy goal unit" = [probably Sectigo Limited]; "Monica" = [the padlock / more information]; "VTU", "BVU", "feudaline" = BTU, the b-tu.de domain; "supplements", "subcommains", "settlements" = subdomains; "Name constructs" = name constraints; "CSP" = OCSP; "DPA", "DP" = Diffie–Hellman; "cementia" = signature; "clouds are in good formals" = [whether the values come from the right person]; "malice", "Alyssa", "else" (as a person) = Alice; "Paul", "ball", "both" (as a person) = Bob; "If", "he", "E" (as a person) = Eve / attacker E; "HK", "HA", "AT" = g^a; "HD", "HE" = g^b, g^e; "mons", "nonsense" (as a value) = nonce, nonces; "the street loader" = the discrete logarithm; "ACS", "ICS is the worst sector" = ICS.*

**Contents**

1. Recap: why hash-then-sign
2. Recap: structure in the message instead of a hash
3. Recap: encoding the message for RSA (PKCS) and the small exponent
4. Recap: what a certificate minimally contains
5. Course evaluation
6. Why certificates are essential
7. Trust in real life: student ID and passport
8. The minimal fields of a certificate
9. Public key infrastructure (PKI): issuing, revoking, chains
10. Registration vs. certification, and Let's Encrypt
11. Trust models: oligarchy
12. Aside: HSTS, certificate pinning, certificate transparency
13. Cross-certification
14. CA hierarchy
15. Anarchy: PGP and the web of trust
16. Why certificates expire
17. Revocation lists and X.509
18. A real certificate in the browser
19. X.509 fields: subject alternative names, name constraints
20. Certificate revocation lists and OCSP
21. Authenticated Diffie–Hellman, first attempt
22. The replay problem and the improved protocol
23. Other ways to stop replay: nonce, timestamp, counter
24. The remaining problem: Alice talks to Bob but thinks it is Eve

---

## 1. Recap: why hash-then-sign

[The recording starts in the recap of the last lecture: existential forgery and the forgery that uses the multiplicative property of RSA.]

… the one that makes use of the **multiplicative** property in the construction. And the solution was to use one of these observations: indeed, **hashing** was one of the solutions.

Hashing does not only have the nice property that, when you calculate the signature, you reduce the work with the private key, which is a computation like that [modular exponentiation]. One advantage of hashing is that you don't do it over a huge message. For example, you could have a file that is one gigabyte in size. You don't need to perform this complicated operation over a gigabyte of data; you use just a **small fingerprint of your file** and perform the operation on that.

The other thing is that hashing also **protects against these attacks**. Why? As we said, in existential forgery you start from a signature and from the signature you generate a message. If you sign the hash, then what you get in this procedure is the **hash output**. To be able to present a valid pair, message and signature, you also need to **break the one-wayness property of the hash**. So there is no easy way to perform this existential forgery attack on the signature.

## 2. Recap: structure in the message instead of a hash

> **Lecturer:** Does anybody remember what we said could be used as an alternative? If we are not allowed to use a hash, what could we do to protect against this existential forgery attack?
>
> **Student:** Impose a special structure on the message.
>
> **Lecturer:** Exactly. We impose some **special message structure**, and since the attacker does not control the message, he would usually not get this special structure.

Of course you can brute force it: try new signatures and see whether you eventually, just by chance, get a message with this structure. But by forcing **more structure**, for example requiring more bits to have some particular pattern, you can make this as hard as you like.

And it is **not a problem for legitimate signatures**, because the one who creates a legitimate signature **starts with the message**. So it is no problem to impose this structure and then calculate the corresponding signature. It is only a big problem if you go in the other direction.

## 3. Recap: encoding the message for RSA (PKCS) and the small exponent

We also said that usually, before you do any encryption or signature, you need to **encode** your message. Especially for RSA you deal with integer numbers, so you need to convert your message to an integer, and there are special standards, the **PKCS standards from RSA**, that define how to convert your message into something usable by RSA and also how to impose a special structure, so that these kinds of attacks become impossible.

Remember also, when we discussed RSA, the difference between the exponents **e and d**: one is usually **small, e, the public one**, so that the encryption operation is efficient. The other exponent, **d, is usually a big number**.

We said that if you perform the encryption with a small exponent, then for some messages you can possibly calculate the plaintext without much effort, **without knowing the factorization**. We had the example where the exponent was **3**; that was really used some time ago. Now this number is **65,537**. And the special structure of **PKCS** defines how the message is constructed so that you will not have these cases where you can easily find out the plaintext, or some other trivial case.

[Editor's note: with e = 3 and a short message, m³ can be smaller than n; then the "modular" cube root is the ordinary cube root and anyone can compute it. Padding/encoding makes the encoded message about as long as n.]

## 4. Recap: what a certificate minimally contains

Finally, what we discussed last time was how to make sure that the particular key of the website you are communicating with indeed belongs to the one it is supposed to be, and not to some attacker. In that case we make use of so-called **certificates**, and a certificate has at least some minimum information.

> **Lecturer:** What would be at least the content of a certificate? If you are asked in the exam what the two main things in it are, what do you say?

The **identity** to which the certificate binds a **public key**. So you need to have the identity and the public key: these two things are the **core**. And then this structure needs to be **signed by a certification authority** that is trusted.

That is the minimum: public key and identity. The identity can be an **email address**, it can be a **domain name**. Every certificate must have identity and public key, and it needs to be signed by some certification authority, what we call a **trusted third party**, that is trusted by the group of participants in this particular setting.

We also said that typically these certificates of certificate authorities are **provided by the vendor of your browser**. In the settings you can see those certification authorities; there are dozens of them. If the URL you are visiting is signed by any of the certification authorities listed in your browser, your browser is fine: it will not raise any alarm.

## 5. Course evaluation

[Announcement.] It is possible to **evaluate the lecture**; there is a link for you. I would appreciate it if many people use it. You can write constructive feedback, or, if you think it is okay, you can write that too; I would be happy to hear it. There are also special fields for free text. Results are only returned if at least some number of people participate; if fewer people participate, we get no feedback at all. So please participate. This evaluation is only about the lecture; for the exercise there is another one.

## 6. Why certificates are essential

Having certificates is **essential**, because otherwise we have no way of trusting any public key we are using. Even if you had a perfect crypto scheme, symmetric or asymmetric, at the end of the day it would all be useless if an attacker can do a **man-in-the-middle attack**, that is, provide you a **wrong key**, and you use that key for encryption.

That is why it is essential that your mobile phone, your laptop, your workstation uses the right key. This is a **turning point** of the chapter. Usually there is an exchange of keys whenever you communicate: for example, you visit some website, you get a **copy of the public key of that website**, you use it to **negotiate a symmetric key**, and then all communication is **symmetrically encrypted**. And it is essential that your laptop can check that this public key really belongs to that website.

## 7. Trust in real life: student ID and passport

This is realised by making use of so-called **trusted third parties**. We discussed an analogy in real life: your **student ID card**. If you come to the exam, you use your student ID card to prove who you are. The trusted party is the **university**. The one who organises the exam trusts that the university checked your identity before issuing the card, and that the photo on the card matches you. The student ID card provides the matching, not of public key and identity, but of **your photo to your name and your matriculation number**. That is what the card is supposed to say, certified by the university.

We also said that whenever you use your **passport**, the trusted third party is the **government of the country** that issued your passport. Whenever you cross a border, the border police, in the best case (it is not always the case), should know what a passport of every particular country looks like, or have some methods to check it. And it relies on the fact that the government provides a correct mapping between the **name and the photo** and other information.

So in real life we have been dealing with **trust for a long time**; it is not something that just appeared in the digital world. What we call a student ID or a passport is, in the digital world, called a **digital certificate**. And the party that issues the certificate is not the government or the university but a **certification authority (CA)**.

And clearly it would **not scale** if there were just one certification authority, in the same way as it would not scale if one university issued cards for every student around the world. So we have to deal with **many certification authorities**. It is important to know that, because it also gives some follow-up problems.

## 8. The minimal fields of a certificate

You can see on the slide that a certificate must include the fields: the **public key**, the **identity of the principal**, the **issuer**, and the **signature**.

The **issuer** is necessary. It is also included in a passport: if you open your passport, you see which government agency issued the document. Here, since it is unrealistic that there is just one certification authority, we have to deal with many, and we need to know **which key is to be used for checking**. That is why the **issuer is a compulsory part** of a certificate.

And we need the **signature** because we need to guarantee that what is inside the certificate is **unchanged**, its **integrity**. Any possible attack on the signature or on the CA would pose a **huge problem**: if you are able to replace the key, you are able to become a man in the middle, and then it does not play any role what kind of encryption method we use, whether it is very secure, quantum-safe or whatever. If something goes wrong at this stage, anything else does not play any role anymore. It is like letting the attacker into your facility and then discussing how to protect the bread from the burglar who is already inside. [Editor's note: wording of the image unclear in the recording.]

## 9. Public key infrastructure (PKI): issuing, revoking, chains

If we have to deal with certification authorities, we need a possibility to **issue** certificates, and also what we know from real life: if you **lose your passport**, you inform the government agency, and they **block** your passport. Somewhere in a database it is marked as blocked, and they issue you another one. Usually when a passport is scanned, depending on the kind of control, there is a **comparison with blocked passports** or identities that are under investigation, for example someone suspected of committing a crime who should be taken for further investigation.

Similarly in the digital world: imagine your **key is leaked**, or your machine is compromised and an attacker gets access to your private key. Of course you want that this certificate is **no longer valid**. So there must be some method of what we call **revoking**. For that we need some kind of infrastructure and some kind of protocol.

This is what we call **public key infrastructure (PKI)**: the possibility to get certificates **issued**, to **verify** certificates, to **revoke** certificates, and very often also to verify so-called **chains of certificates**. It is not realistic that there are just a handful of certification authorities and everybody in the world goes to them. It is like a country: there is not only one office that issues passports. It is distributed: local municipalities issue them. So this process needs to be **distributed**, we need the possibility to **delegate** these rights, and we need the possibility to check whether this **chain of delegation** is correct. This is what public key infrastructure is about.

There is also the question of relationships: if **Alice trusts Bob** and **Bob trusts Eve**, should Alice also trust Eve? In the digital world these decisions need to be **automatic**, so you are not bothered. For example, you don't get a pop-up saying: "this certificate is signed by some CA, your browser only trusts CA X, X trusts provider Y, Y trusts the signer; should you trust it?" You don't know. These decisions should be **evaluated automatically**.

## 10. Registration vs. certification, and Let's Encrypt

> **Lecturer:** What is the difference between registration and certification?

**Registration** in general means checking your identity. For example, you want a certificate that states you are the correct owner of something [a domain]. Besides issuing it technically, there must be a process that verifies: are you the right owner? How do you prove it? And the problem is that we have many certification authorities located in different countries. You cannot tell them all to do it the same way; any of them can do it its own way.

Usually there are companies that do this certification. You **pay money**, they do some checks (what they ask you to do is up to them; one agency may ask you to send a copy of your passport, whatever), and then they say: okay, we are ready to issue, and of course you pay the fee. What kind of proofs they require is open. So **registration means checking the identity**, and **certification itself means technically issuing the certificate**. These are two different things; the first is not even that technical.

> **Student:** And the certification authority should verify that before issuing?
>
> **Lecturer:** Correct. And usually a certification company will not start doing anything before the fee is paid.

We will also see an alternative method, mentioned by one of you last lecture, where the check is different: it is **technical**. I am talking about **Let's Encrypt**. Who of you has heard of it? It is a very cool method, and it **drastically improved the usage of certificates worldwide**; it revolutionised the use of HTTPS. One of the main hindrances before was that you **needed to pay money**.

## 11. Trust models: oligarchy

Back to the original discussion. We are dealing with many certification authorities, and we would not have all of them in our browser or other software. We need to deal with that somehow, and we differentiate between the following methods: **oligarchy**, **cross-certification**, **CA hierarchy**, and **anarchy**. They are all used, depending on the scenario.

What you have in your browser is called **oligarchy**. The main point is that you need to **store all possible certification authorities** [that you trust], and the certificate of the website you are visiting must be **signed by one of them**. It can be signed by several, but one is enough.

## 12. Aside: HSTS, certificate pinning, certificate transparency

By the way, since we are at this point, a few more aspects.

If you want to impersonate some website, one possibility is to make the connection **not happen over HTTPS at all**: you could have a **transparent proxy** that redirects it to plain HTTP. However, browsers have protection against it, at least for common websites visited by many people. For a website that is known to support HTTPS, the browser will **not allow a plain connection**: even if you enter `http://` in the URL field, the browser will not connect via HTTP, only via HTTPS. [Editor's note: this is **HSTS**, HTTP Strict Transport Security, with the browser's built-in preload list.]

It is also possible that, due to some attack, the certificate is changed. For some websites, browsers **store the fingerprint of the certificate** and react if there is a change of certificate that was not expected. This is called **certificate pinning**: they pin the certificate for these sites, and if the certificate changes, for example tomorrow, although it is still valid for a long period of time, that is suspicious.

Moreover, there is so-called **certificate transparency (CT)**. Has anybody heard of it? No. These are public data structures [logs] that record, for all websites that have certificates, the key parameters of the certificates and **when they were issued**. With access to certificate transparency it is possible to check whether a certificate is something fresh, just generated, or one that has already been in use for quite a while. So certificate transparency allows, **on a global scale, to detect anomalies**, for example frequent changes or any behaviour that is somehow suspicious.

So: **HSTS** enforces connections via HTTPS and not plain connections; **pinning** makes sure there is no change of certificate when one is not expected; and **certificate transparency** is a data structure that monitors all existing certificates around the world and analyses their evolution.

## 13. Cross-certification

So in your browser you have the system called oligarchy: one certification authority signs the certificate of the website, and that is enough. For that you need to keep a record of all possible certification authorities in your browser.

Another approach is **cross-certification**. You have some certification authorities, and they **certify each other**. For example, with just two certification authorities: authority 1 certifies authority 2, and authority 2 certifies authority 1. Then it is enough that your browser knows just one of them. Everything issued by CA2 can be checked by first checking CA1's certificate on CA2, and then going further from CA2 to the user certificates. So you don't need to keep them all in the memory of your program; it is enough to have one.

Look at the example in the figure: two certification authorities, each with two users. CA1 issues a certificate for CA2, and CA2 issues a certificate for CA1. That is what is meant by cross-certification.

> **Lecturer:** How would user 1 verify a certificate of user 3?

User 1 knows the key of **CA1**, because user 1 is under its jurisdiction according to the picture. User 1 **verifies the signature of CA1 on CA2's certificate**, to make sure that CA2 is a legitimate certification authority. After this verification, user 1 extracts the **public key of CA2** from that certificate, and then, using the public key of CA2, **verifies CA2's certificate for user 3**. This is how cross-certification works.

The advantage is once again that users **do not need to store all possible certification authorities**; it is enough to store one. The price is that you need to perform **one more verification**.

## 14. CA hierarchy

Certification authorities can also be organised in a **hierarchy**. Here we differentiate between a **top-down** and a **bottom-up** approach.

In the **top-down** approach we start from the **root certification authority** and go down, for example to a country level. In general there can of course be many more levels. Then it is enough to keep only the **root** and go down the tree to check all the underlying certificates.

In the **bottom-up** approach there is **additionally cross-certification**, as you know from the previous approach: CA1 also signs the root certification authority, and similarly CA2. In this case there is **no need to always start from the root**. It is enough to know the key of **your own certification authority**. In most cases this is better in terms of **performance**, because in most cases you deal with the segment that is close to your own certification authority. Think of countries: a world certification authority, then a regional one, for example Europe or Asia, then the CA of your country or region. You deal directly only with your regional authority, and **only if your destination is somewhere else** do you go via your certification authority up to the root and then down to the certification authority you need to check.

## 15. Anarchy: PGP and the web of trust

The last approach is called **anarchy**. It sounds weird, because there is **no rule who signs whom**: if you like, you sign somebody; he or she signs somebody else. It sounds completely weird, but it is practically useful. It is applied in **PGP**.

> **Lecturer:** Do you remember what PGP stands for?
>
> **Student:** Pretty Good Privacy.
>
> **Lecturer:** Exactly.

It is a really old approach, but it is still used, and it is one of the standard methods to **encrypt and sign your e-mails**. For e-mails with PGP there is no hierarchy of certification authorities, also for the reason I gave before: most users would not go somewhere and pay, I don't know, 500 euros for a certificate.

So here the idea is: you generate your key pair, secret and public, you **publish your public key**, and then, using your private key, you can **sign any other public key you like**. "You like" means you are free to do it, but in general you should do it **only if you know the person**, ideally after checking the identity of the person, because by signing you acknowledge that indeed this public key belongs to this identity. As identity you would usually use an **email address and a name**.

Why does it make sense at all, if everybody can do whatever he or she wants? Because you can build on top of it: I know somebody whose key I signed, because I checked it; this person also checked someone else's key. By doing so you get **trust chains**: there is a claim that a public key belongs to some person, and this public key is signed by people I know, or by people I know via some chain. It is an additional level of trust. [Editor's note: this is the **web of trust**.] We will talk about PGP in the chapter on e-mail [security].

So we have **anarchy, hierarchy, cross-certification and oligarchy**. Any questions?

## 16. Why certificates expire

Certificates may need to be **revoked**. One example: your private key is compromised. Then it makes no sense to keep the certificate valid. It is like losing your passport and not reporting it: not a good thing. So there must be a possibility to revoke.

There is also the question why it is absolutely necessary to have certificate **expiration**.

> **Lecturer:** Let's argue: why, why not without expiration? For a passport you can say it makes sense, because in ten years you look different and you need a new picture. But here your email stays the same. Why renew it? With commercial certification it means paying another 500 euros.
>
> **Student:** [Something about checking whether the person is still a good person.]
>
> **Lecturer:** But it is about binding an identity to a public key. It doesn't matter what kind of person it is. Why would we need to renew this binding?
>
> **Student:** In this time the key could be compromised.
>
> **Lecturer:** Okay, good. In this time the key could be compromised; with renewal you would generate a new key. I agree. What else?
>
> **Student:** [Using the same email for a new key.]
>
> **Lecturer:** In this case you are the originator of the process. But the expiration date is usually **enforced by the certification authority**. You could say "I have a new key, reissue it for me", but the CA says: your certificate is valid only one year; it's up to you.
>
> **Student:** Trust: if the certificate authority just let it last forever …
>
> **Lecturer:** Right, but they can handle that by revoking. Practically the problem would be to follow up on this: you would potentially need to keep a **huge list of revoked certificates**. If you have an expiration date, you only list revoked certificates **until they expire**. After they expire, I don't need to list them, because by definition they are not valid anymore. So I get rid of a potentially endless list. That is one point: it helps **efficient revocation**.
>
> **Student:** Maybe the certificate is already compromised and nobody knows.
>
> **Lecturer:** If there is an indication of compromise, the certificate should be **revoked immediately**; you would not wait until it expires.

So expiration, first of all, **forces you to renew the key**, so a brute-force attack has to restart. Then it helps for **efficient revocation**, because we don't need to keep revoked certificates endlessly. And the third one, a very hot topic now: maybe the **method is not considered secure anymore**, and we should not use RSA but some other method; or it is no longer safe to use a key length of **2048 bits**, we need at least **4096**. So there are **new requirements**, and expiration is an opportunity to **impose new requirements**: the certification authority can say, sorry, I don't accept keys with these parameters anymore because they are insecure; generate a new key that corresponds to the state of the art.

These are the main reasons for expiration. Of course, originally, certification authorities also wanted to earn money: every time it expires, you pay. But there are also good technical reasons, as we discussed.

## 17. Revocation lists and X.509

So certification authorities also issue **revocation lists**, but the list only contains revoked certificates that are **still within their validity**. After the expiry date the certificate is not valid anyway.

The certificates we are using, in browsers and so on, are **X.509** certificates. They are used in **HTTPS**, and X.509 is the standard for certificates and **certificate revocations**.

## 18. A real certificate in the browser

Here are several examples. This was a screenshot I made from a web browser, a while ago. What is important is the part with the **technical details**. This is **TLS, transport layer security**.

> **Lecturer:** What is this, **ECDHE**?
>
> **Student:** Elliptic curve Diffie–Hellman.
>
> **Lecturer:** Yes, something we have heard of [E for ephemeral]. What is this [RSA]? We have heard of it as well. What is this [128]? The key length. What is **GCM**? Have you heard of Galois? Remember, for encrypting a long message we had several schemes [modes of operation]; one of them was **counter mode**. GCM is actually counter mode with some modifications [Galois/Counter Mode]. And the final thing [SHA-256]? It is a **hash function**.

So actually, what we discussed is all present here. This was last year, 2025. What has changed now? I prepared it now: again **elliptic curve** Diffie–Hellman, **AES**, **counter mode** [GCM], **SHA-256**. So, at least optimistically, all these things are still in use. [Editor's note: the exact cipher-suite strings were read out too fast for the recording; components as listed.]

You can also see the **identity** of the website, and that it is validated by **Sectigo Limited** [probably; recording unclear]. I assume this is the certification authority stored in my browser that was used to verify it. Usually you have a **padlock** next to the URL when you have a secure connection, and when you click on it you see more information.

## 19. X.509 fields: subject alternative names, name constraints

The certificates used are X.509 certificates, and they have a lot of **additional information**. In reality it is much more than these few fields, which is not a surprise because the world is complicated.

- **Version**: certificate structures change, and during parsing you need to know which version it is.
- **Serial number**: for revocation and so on, it is much more efficient to use some efficient structure to check it.
- **Signature algorithm**: you need to know which algorithm was used, for example RSA with SHA-256, to verify it. Different issuers can use different hash functions and different signatures; this can all be specified.
- **Issuer**, **validity**.
- **Subject**: the thing that is being secured or protected. It could be a person's email, or a website, a domain name.
- **Subject alternative names**: what is protected may also be reachable under different names, for example several email addresses or several domains. For example Google: google.com, google.co.uk, google.fr. It is the same entity, and the alternative names are specified as well.

It is also possible that a certificate gives the **right to issue other certificates**. A practical example: assume some agency in Germany is responsible for issuing certificates [Editor's note: presumably the DFN-PKI for German universities]. It issues a certificate for BTU, but BTU has a lot of **subdomains**, and it would be overkill if for every subdomain, say `students.b-tu.de`, you had to send a request to this main certification authority (in Germany there is more than one; it's just an example). Practically, it is possible that the **BTU network operation centre** gets the right to issue certificates for **all subdomains**: everything under `b-tu.de`, but nothing else.

This can be specified in the certificate: this certificate authorises its owner, meaning the owner of the private key, to issue certificates for subdomains, in my example everything of the form `*.b-tu.de`. Then we don't need to bother the main certification authority any more. But this **constraint must be explicitly specified**: these are the **name constraints**, constraints on the names for which the holder may act as a certification authority.

## 20. Certificate revocation lists and OCSP

Similarly for a **certificate revocation list (CRL)**: you specify the **version**, because the format changed and new versions have additional fields you need to know to parse it; the **issuer**, which certification authority; the **date when the list was issued** [this update], so you know how current it is; and **next update**, the information when you need to get an update, so that you don't ask for it without knowing whether there is anything new. And the list of revoked certificates, usually by serial number.

And of course the revocation list **needs to be signed**. Otherwise there would be a very simple **denial-of-service attack**: you say that the certificates of those you don't like are revoked. So the revocation list also needs **integrity protection**.

There is also a dedicated protocol for checking, because this needs to happen **online**. This protocol is called **OCSP**, which stands for **Online Certificate Status Protocol**. You ask about a particular **certificate ID**, and you get a response that tells you whether it is **good**, **revoked**, or **unknown**. These protocols for certificate status requests can also run **on top of existing protocols**. [Editor's note: e.g. the TLS "status_request" extension, known as OCSP stapling.] In general they are there to deliver the **status of a certificate**.

## 21. Authenticated Diffie–Hellman, first attempt

Now look back at our example. Do you remember that **Diffie–Hellman is vulnerable to man-in-the-middle**? Let's try to change the protocol so that we make it **robust against man-in-the-middle**, and the idea is to use **signatures and certificates**.

Assume Alice has a **private key**, a **public key**, and a **certificate**: some trusted third party certifies that this public key belongs to Alice. That is the minimal thing we need. Similarly, Bob has his private key, public key and certificate.

How do we proceed? First we follow the regular protocol: Alice picks a random **a** and calculates **g^a** (simplified version, the mod p is left out). The problem was that we never know whether these values come from the right person. So what do we do? We generate a **signature with the private key over this part of the Diffie–Hellman exchange, g^a**. The value itself is what we used before; now additionally comes the **signature**, and additionally the **certificate**, because the certificate is needed to prove that this public key indeed belongs to that person.

Alice sends **g^a, Sig_A(g^a), Cert_A**; Bob sends **g^b, Sig_B(g^b), Cert_B**. Before they use the values, both **verify the certificate** using the public key of the certification authority (we assume we know it: the trusted party in your browser). Then, using the public key of Alice extracted from the certificate, Bob **verifies the signature**. Then he knows the value indeed comes from Alice. Alice checks Bob's part the same way.

> **Lecturer:** Any questions? Is there a problem? Is there some flaw in this protocol you would see?
>
> **Student:** We still need a trusted third party.
>
> **Lecturer:** Absolutely, we still need it: the CA. Let's assume there is no problem with the certification. Is there a flaw in the protocol design?
>
> **Student:** If we send a certificate in plain, someone might fake it.
>
> **Lecturer:** Good point to discuss: "the certificate is sent in plain, so it is possibly insecure." Would you agree with this statement? … Certificates are public. When you communicate with a website, the website sends you its certificate in plain. If that were a problem, the whole of HTTPS would be insecure. A certificate contains at least the public key of Alice and the identity "this is Alice", and it is signed by the certification authority. If you cannot break the signature, it is fine; otherwise certificates make no sense at all. Everything here is public **except the secret values a and b**. So that is not the problem.
>
> **Student:** We exchange messages with people we don't necessarily know. If an attacker sends us his certificate, how do we know it is the one we expect?
>
> **Lecturer:** So you say Alice starts without knowing at the first step whom she is talking to. That is not the main flaw. There is a particular problem we discussed before, when we were dealing with **integrity protection**: at the end we discussed methods to protect against a particular attack …
>
> **Student:** Replay.
>
> **Lecturer:** Exactly. Thank you.

## 22. The replay problem and the improved protocol

These messages are **not protected against replay**. You can take any old message and send it again. The **signature is not bound to this particular run of the protocol**; an attacker could record Alice's messages and replay them.

So let's improve it. In the first step Alice does not send everything; she just sends her part of the Diffie–Hellman exchange, **g^a**, which is **not integrity protected**. Bob generates his part, **g^b**, and signs **not only his part but the combination of both: Sig_B(g^a, g^b)**. So Bob ensures that this is a **fresh protocol run**, because he generates his part and adds it to what he just received. He sends **g^b, Sig_B(g^a, g^b), Cert_B**. Alice verifies this, then generates her own signature, also over the binding **g^a concatenated with g^b**, and sends back **Sig_A(g^a, g^b), Cert_A**.

Why is the replay problem solved? Because both sign **both values**, you cannot simply store something old. Assume I, the attacker, store g^a and replay it. Bob generates a **new g^b** and sends his message. But as an attacker I will **not be able to finish the handshake**, because I cannot generate Alice's signature over g^a together with the new g^b: g^b is fresh, so I cannot impersonate Alice. Similarly, if I want to replay something from Bob: Alice always selects a random a and generates a fresh g^a, so I have no chance to replay anything from Bob, because the chance that Alice presents the same g^a again is close to zero.

So this protocol protects against replay.

## 23. Other ways to stop replay: nonce, timestamp, counter

> **Lecturer:** That was one solution, but not the only one. What else could you have used to protect against replay?
>
> **Student:** Send an additional value [a nonce] with the message?
>
> **Lecturer:** It needs to be **inside the signature**; it must be protected too, otherwise the attacker can simply change it. But you also need to send it **in plain**, because in signature generation we use a hash function: the verifier only sees the output of the hash and needs to know **exactly the input**. So we send it in plain and additionally put it inside the signature.
>
> **Lecturer:** What else? You must come up with ideas like this in the exam. We mentioned several methods.
>
> **Student:** A counter.
>
> **Lecturer:** Exactly, we could include a **counter**. The precondition: the parties need to keep a record of the **last value of the counter**. We could use a **timestamp**, a counter, anything else?
>
> **Student:** A nonce.
>
> **Lecturer:** Yes, a **nonce**. The disadvantage: the parties need to keep records of **all the nonces**. How can we limit that record? What can we use additionally?
>
> **Student:** Include some time.
>
> **Lecturer:** Yes, some rough time, or simply a **time to live**, like the expiration of a certificate. Then we don't need to keep the nonces forever; otherwise we potentially need to keep all nonces that were ever used. We could say, for example, we reset the nonces every Sunday, and each nonce is only accepted until then.

But in this protocol run, as you can see, we did it **without nonces, without timestamps and without counters**: freshness comes from requiring that **both parties participate** in the communication, because each one has to act on the information it gets from the other party.

## 24. The remaining problem: Alice talks to Bob but thinks it is Eve

Unfortunately, there is still a problem. The slide says: **attacker E can make Alice believe that she is exchanging the key with E and not with Bob.** Let's try to understand what is meant.

> **Lecturer:** What is so bad about that? Say there are two students, and you make a handshake and think you are talking to your fellow student. In reality the connection is made with me. And then you say something, for example: "This ICS is the worst course I have ever heard in my life." Maybe you would say that to your fellow student, but you would never say it directly to me. That could be the idea. You would think you are talking to your fellow student, and in reality you would be giving the information to me, and I see it.

So this is not the kind of attack where someone simply impersonates someone else. How can it be done? Alice makes a handshake with E, the attacker. What E can do:

- E simply takes **g^a** and forwards it to **Bob**. Bob does exactly what the protocol says: he sends **g^b, Sig_B(g^a, g^b), Cert_B**.
- What does E need to forward to Alice? Not g^e: if E sent its own value, Bob and Alice would not end up with the same key, and E wants both to understand this communication; I need Alice's message "ICS is the worst lecture" to reach Bob. So E forwards **g^b**, but **replaces Bob's signature and certificate with its own**: E creates **Sig_E(g^a, g^b)** and sends **Cert_E**.
- Alice verifies: a valid signature from E over g^a and g^b, a valid certificate of E. She replies with **Sig_A(g^a, g^b), Cert_A**, and E forwards this to Bob, who accepts it.

> **Lecturer:** Can E read the messages?
>
> **Student:** No. E would need to solve the discrete logarithm problem.
>
> **Lecturer:** Right, E cannot.

So once again what happens: E resends Alice's g^a part, and E **replaces Bob's signature and certificate with its own, but uses Bob's Diffie–Hellman part**. For Alice it looks like she is making a handshake with **E**; in reality she makes a handshake with **Bob**. E is not even able to read the messages; E gives up that possibility. But Alice thinks she is talking to E while in reality she is talking to Bob. For example, E wants to bring Alice into an awkward situation, knowing that Alice always complains about something.

This does not mean it is a complete break, similar to what we discussed for existential forgery. But it is a situation that **should not happen**. We use certificates, integrity is protected, we make sure that we know who the originator of a message is, and still Alice thinks she is talking to E while she is talking to Bob. This is an anomaly that should not happen.

The solution to this we need to discuss in the next lecture.

[Editor's note: this is known as an **identity misbinding** or **unknown key-share** attack. Standard fixes put the identities into what is signed or MACed with the new key, e.g. the SIGMA design used in IKE and TLS 1.3. The lecturer's own solution follows after the break.]

Thank you very much for your attention. I wish everyone a nice break, Merry Christmas, Happy New Year, and I hope to see all of you healthy and motivated in the new year.

[End of recording.]
