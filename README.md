# Vlog IT — README

Vlog IT este o aplicație web dedicată creatorilor de conținut din domeniul IT. Utilizatorii își pot crea un cont, se pot autentifica, pot publica vloguri cu titlu, descriere și etichete (tag-uri), își pot gestiona profilul și pot aprecia videoclipurile altora printr-un sistem special de reacții cu broscuțe țestoase.

## 1. Limbaje de programare și tehnologii folosite

* **JavaScript:** Limbajul principal al întregii aplicații, folosit atât pentru partea vizuală din browser, cât și pentru server.
* **JSX:** O extensie a limbajului JavaScript care ne permite să scriem structura paginilor direct în componentele React.
* **HTML5:** Folosit pentru structura de bază a paginii web și pentru formularele de introducere a datelor.
* **CSS3:** Folosit pentru designul aplicației, culori, așezarea elementelor în pagină (Grid și Flexbox) și adaptarea pe telefon, tabletă sau calculator.
* **JSON:** Formatul folosit pentru fișierele de configurare și pentru comunicarea datelor dintre site și server.
* **React și React Router:** Biblioteca principală pentru construirea interfeței și gestionarea navigării rapide între pagini fără reîncărcare.
* **Vite și Oxlint:** Unelte moderne folosite pentru pornirea rapidă a proiectului și verificarea automată a greșelilor din cod.
* **Node.js și Express:** Folosite pentru serverul din spate (backend) care primește cererile de la utilizatori și le procesează.
* **MongoDB și Mongoose:** Baza de date în care sunt salvate conturile utilizatorilor și vlogurile publicate.

## 2. Rutele dintre pagini

Aplicația folosește un sistem de rutare care permite trecerea instantanee de la o pagină la alta, fără ca browserul să reîncarce tot site-ul:

* **Pagina principală și Conectare (sign-in):** Este pagina de start unde utilizatorul își introduce emailul și parola. Dacă datele sunt corecte, contul este salvat în memoria browserului și utilizatorul este trimis automat pe pagina de profil.
* **Înregistrare (sign-up):** Pagina unde un utilizator nou își face cont completând numele, telefonul, emailul și parola (cu verificare dacă parolele coincid).
* **Recuperare parolă (forgot-password):** Pagina unde utilizatorul își poate introduce emailul pentru a primi un link de resetare a parolei.
* **Explorare și Căutare (search):** Pagina principală cu vloguri IT și o secțiune separată cu cele mai apreciate videoclipuri. Are bară de căutare după titlu, filtrare după tag-uri și o fereastră pop-up pentru vizionare și comentarii.
* **Profilul meu (profile):** Afișează numele utilizatorului, numărul de abonați și toate vlogurile postate de acesta. De aici se pot șterge vloguri sau se pot deschide pentru vizionare.
* **Adăugare Vlog (Adaugare_Vlog):** Se deschide din pagina de profil și permite încărcarea unui fișier video, completarea titlului, a descrierii și a tag-urilor.

## 3. Comunicarea cu serverul

Partea vizuală comunică cu serverul prin câteva rute principale de date:

* **Creare cont și Autentificare:** Serverul primește datele din formulare, verifică dacă emailul există deja, criptează parola și confirmă intrarea în cont.
* **Încărcare profil:** Serverul caută utilizatorul după identificatorul lui și îi trimite toate vlogurile postate, ordonate de la cel mai nou la cel mai vechi.
* **Publicare și Ștergere vlog:** Permite salvarea unui vlog nou în baza de date sau ștergerea definitivă a unuia existent.
* **Reacții cu broscuțe țestoase:** Când cineva apreciază un vlog, serverul crește numărul de aprecieri direct în baza de date.

## 4. Detalii interesante din proiect

* **Reacții instantanee fără timp de așteptare:** Când dai like cu broscuța țestoasă pe profil, numărul crește imediat pe ecran și se salvează în memoria browserului, fără să aștepte răspunsul serverului. Dacă apare o eroare de rețea, numărul revine singur la valoarea inițială.
* **Bara de navigare inteligentă:** Meniul de sus verifică automat pe ce pagină te afli și dacă ești conectat. Dacă ești logat, îți arată butoanele de Profil și Logout; dacă nu ești logat, îți arată Login și Register.
* **Completarea automată a titlului:** Când alegi un videoclip din calculator pentru a-l posta, aplicația îi ia automat numele fișierului și îi șterge extensia (cum ar fi .mp4), punându-l direct ca titlu dacă nu ai scris deja unul.
* **Căsuță de text reutilizabilă:** Câmpurile de scris din formulare (numite InputObraznic în cod) sunt construite o singură dată ca o piesă de puzzle și refolosite peste tot, schimbându-se doar iconița și textul indicativ.
* **Design adaptabil și elemente grafice:** Paginile au ilustrații tematice (broasca țestoasă, selfie stick-ul, oglinda) și își schimbă automat așezarea elementelor în funcție de mărimea ecranului (calculator, tabletă sau telefon).
