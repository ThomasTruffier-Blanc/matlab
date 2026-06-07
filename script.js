const codeData = {
  oscillo: {
    title: "oscillo.m / affichage du signal sinusoidal",
    summary:
      "Ce script charge le signal sinusoidal mesure, extrait le temps et la tension, trace le chronogramme, puis calcule Ns et Te. Dans les pieces jointes temporaires, ce code etait contenu dans frequence (1).mat, mais son role correspond bien au script d'oscilloscope.",
    blocks: [
      {
        title: "Nettoyer l'environnement MATLAB",
        code: "close;\nclear;\nclc;",
        role: "Ferme la figure courante, supprime les variables et nettoie la console.",
        why: "On repart d'un environnement propre pour ne pas reutiliser une ancienne variable par erreur.",
        output: "Aucun resultat numerique, mais MATLAB est pret pour une execution claire.",
        removed: "Des anciennes figures ou variables peuvent rester et fausser l'interpretation.",
        oral: "Je nettoie MATLAB avant de commencer pour que le script soit reproductible."
      },
      {
        title: "Charger la mesure du sinus",
        code: "load('Sinus.mat')",
        role: "Charge le fichier exporte depuis l'oscilloscope.",
        why: "Le signal n'est pas cree par MATLAB ici, il vient d'une mesure reelle.",
        output: "La variable Trace_1 apparait dans le Workspace.",
        removed: "Trace_1 n'existe pas, donc les lignes suivantes provoquent une erreur.",
        oral: "Je charge le fichier qui contient la trace mesuree du sinus."
      },
      {
        title: "Extraire temps et tension",
        code: "temp = transpose(Trace_1);\nt = temp(1,:);\nx = temp(2,:);",
        role: "Transpose le tableau, puis separe le temps t et le signal x.",
        why: "L'export oscilloscope contient deux grandeurs : les instants de mesure et la tension mesuree.",
        output: "t contient les temps, x contient les amplitudes du sinus.",
        removed: "On ne peut pas tracer x(t), ni calculer la periode d'echantillonnage.",
        oral: "Je separe la colonne du temps et la colonne de tension pour pouvoir analyser le signal."
      },
      {
        title: "Afficher le chronogramme",
        code: "figure\nplot(t,x,'b')\ngrid on\nxlabel('Temps (s)')\nylabel('Amplitude')\ntitle('Signal sinusoïdal x(t)')",
        role: "Trace le signal x en fonction du temps t.",
        why: "Avant de calculer, on verifie visuellement que la mesure ressemble bien a un sinus.",
        output: "Une figure avec le chronogramme bleu du signal sinusoidal.",
        removed: "On garde les donnees, mais on ne peut pas verifier visuellement la forme du signal.",
        oral: "Je trace le signal temporel pour controler la mesure avant l'analyse."
      },
      {
        title: "Calculer le nombre d'echantillons",
        code: "Ns = size(x,2);",
        role: "Compte le nombre de colonnes du vecteur x, donc le nombre d'echantillons.",
        why: "Ns sert ensuite pour la FFT et pour connaitre la taille de la mesure.",
        output: "Dans les donnees fournies, Ns vaut environ 1000.",
        removed: "On ne connait plus la taille du signal.",
        oral: "Ns represente le nombre de points mesures par l'oscilloscope."
      },
      {
        title: "Calculer la periode d'echantillonnage",
        code: "Te = t(2)-t(1);",
        role: "Calcule le temps entre deux echantillons consecutifs.",
        why: "L'oscilloscope mesure a intervalles reguliers. Cet intervalle est indispensable pour retrouver la frequence d'echantillonnage.",
        output: "Pour le sinus fourni, Te est proche de 20 microsecondes.",
        removed: "On ne peut plus calculer fe, donc l'echelle frequentielle serait impossible.",
        oral: "Te est le pas temporel entre deux mesures successives."
      },
      {
        title: "Afficher les resultats utiles",
        code: "disp(['Nombre d''échantillons Ns = ', num2str(Ns)])\ndisp(['Période d''échantillonnage Te = ', num2str(Te), ' s'])\ndisp(['Te = ', num2str(Te*1e6), ' µs'])",
        role: "Affiche Ns et Te dans la console, en secondes puis en microsecondes.",
        why: "Le microseconde est plus lisible que 0,000020 s.",
        output: "Une lecture directe des parametres d'echantillonnage.",
        removed: "Les calculs existent, mais l'utilisateur ne voit pas les valeurs.",
        oral: "J'affiche les parametres pour verifier que l'acquisition est coherente."
      }
    ]
  },
  amplitude: {
    title: "amplitude.m / spectre du sinus et fondamental",
    summary:
      "Ce script reprend le sinus, calcule fe, appelle la fonction spectre, affiche le spectre en amplitude et utilise max pour retrouver le fondamental. Dans les pieces jointes temporaires, ce code etait contenu dans PWM (1).mat.",
    blocks: [
      {
        title: "Nettoyer MATLAB",
        code: "close;\nclear;\nclc;",
        role: "Ferme la figure active, efface les variables et nettoie la console.",
        why: "On evite les restes d'executions precedentes.",
        output: "Un espace de travail propre.",
        removed: "Un ancien X, f ou indice pourrait etre reutilise par accident.",
        oral: "Je commence par nettoyer l'environnement de travail."
      },
      {
        title: "Charger et organiser le sinus",
        code: "load('Sinus.mat')\n\ntemp = transpose(Trace_1);\nt = temp(1,:);\nx = temp(2,:);",
        role: "Charge la mesure, transpose Trace_1, puis extrait le temps et la tension.",
        why: "La fonction spectre a besoin du signal x et de la frequence d'echantillonnage.",
        output: "Deux vecteurs : t pour les instants, x pour la tension.",
        removed: "Impossible de calculer le spectre du signal mesure.",
        oral: "Je recupere les deux informations indispensables : le temps et la tension."
      },
      {
        title: "Parametres d'echantillonnage",
        code: "Ns = size(x,2);\nTe = t(2)-t(1);\nfe = 1/Te;",
        role: "Calcule le nombre d'echantillons, la periode d'echantillonnage et la frequence d'echantillonnage.",
        why: "La FFT ne suffit pas : pour donner des frequences en Hz, il faut connaitre fe.",
        output: "Ns, Te et fe sont disponibles pour la fonction spectre.",
        removed: "Le spectre pourrait avoir une mauvaise echelle ou ne pas se calculer.",
        oral: "Je calcule fe pour transformer les indices du spectre en frequences reelles."
      },
      {
        title: "Calculer le spectre",
        code: "[X,f] = spectre(x,fe,Ns);",
        role: "Appelle une fonction externe qui calcule le spectre en amplitude du signal.",
        why: "On veut passer du domaine temporel au domaine frequentiel.",
        output: "X contient les amplitudes du spectre, f contient les frequences associees.",
        removed: "On ne peut pas trouver le fondamental par analyse spectrale.",
        oral: "La fonction spectre me donne les frequences presentes dans le sinus."
      },
      {
        title: "Afficher le spectre",
        code: "figure\nplot(f,X)\ngrid on\nxlabel('Fréquence (Hz)')\nylabel('Amplitude')\ntitle('Spectre en amplitude du signal')",
        role: "Trace l'amplitude du spectre en fonction de la frequence.",
        why: "Le graphe montre directement les pics frequenciels.",
        output: "Un spectre avec un pic principal proche de 1 kHz.",
        removed: "On aurait les valeurs numeriques sans visualisation.",
        oral: "J'affiche le spectre pour voir le pic de la frequence fondamentale."
      },
      {
        title: "Trouver le plus grand pic",
        code: "[X0,indice] = max(X);",
        role: "Cherche la plus grande amplitude du spectre et sa position dans le tableau.",
        why: "Pour un sinus, le plus grand pic correspond au fondamental.",
        output: "X0 est l'amplitude du pic, indice est sa position.",
        removed: "On devrait repérer le pic manuellement sur le graphe.",
        oral: "max me donne a la fois la hauteur du pic et l'indice ou il se trouve."
      },
      {
        title: "Convertir l'indice en frequence",
        code: "F0 = f(indice);",
        role: "Lit dans le vecteur f la frequence correspondant au maximum.",
        why: "Un indice MATLAB n'est pas une frequence. Il faut utiliser le vecteur f.",
        output: "F0 vaut environ 1000 Hz pour le sinus.",
        removed: "On connaitrait le plus grand pic, mais pas sa frequence.",
        oral: "Je transforme la position du maximum en frequence reelle grace au vecteur f."
      },
      {
        title: "Afficher le fondamental",
        code: "disp(['Amplitude du fondamental = ', num2str(X0)])\ndisp(['Indice du maximum = ', num2str(indice)])\ndisp(['Fréquence fondamentale F0 = ', num2str(F0), ' Hz'])",
        role: "Affiche l'amplitude, l'indice et la frequence du fondamental.",
        why: "Ces valeurs sont celles qu'on interprete dans le compte rendu et a l'oral.",
        output: "La console indique le fondamental du sinus.",
        removed: "Le calcul est fait mais l'utilisateur ne voit pas le resultat.",
        oral: "J'affiche les resultats pour montrer que le sinus mesure est bien autour de 1 kHz."
      }
    ]
  },
  valeur: {
    title: "valeur_moy.m / PWM avec fonction spectre",
    summary:
      "Ce script etudie le signal PWM : il charge la mesure, calcule la moyenne, la valeur efficace, le spectre, les harmoniques et compare avec la theorie. Dans les pieces jointes temporaires, ce code etait contenu dans Sinus (1).mat.",
    blocks: [
      {
        title: "Nettoyage initial",
        code: "clear all;\nclose all;\nclc;",
        role: "Remet MATLAB dans un etat propre.",
        why: "Le script manipule beaucoup de variables : y, Y, f, A, C, etc.",
        output: "Workspace, figures et console sont nettoyes.",
        removed: "Des anciennes variables peuvent masquer une erreur ou fausser un resultat.",
        oral: "Je nettoie MATLAB pour repartir de la mesure PWM uniquement."
      },
      {
        title: "Chargement robuste du fichier PWM",
        code: "dataFile = load('PWM.mat');\nnoms = fieldnames(dataFile);\ndata = dataFile.(noms{1});",
        role: "Charge le fichier et recupere automatiquement la premiere variable qu'il contient.",
        why: "Le nom interne de la variable peut changer selon l'export de l'oscilloscope.",
        output: "data contient le tableau de mesure du PWM.",
        removed: "Il faudrait connaitre exactement le nom de la variable dans le fichier.",
        oral: "fieldnames me permet de recuperer automatiquement la variable contenue dans le fichier."
      },
      {
        title: "Convertir une table en tableau",
        code: "if istable(data)\n    data = table2array(data);\nend",
        role: "Si data est une table MATLAB, elle est convertie en tableau numerique.",
        why: "Les calculs comme somme, FFT et indexation sont plus simples sur des nombres.",
        output: "data devient compatible avec data(:,1) et data(:,2).",
        removed: "Certaines operations peuvent renvoyer des objets table ou echouer.",
        oral: "Je convertis en tableau numerique pour pouvoir faire les calculs MATLAB classiques."
      },
      {
        title: "Corriger le sens des donnees",
        code: "if size(data,1) < size(data,2)\n    data = data';\nend",
        role: "Transpose le tableau s'il a plus de colonnes que de lignes.",
        why: "On veut une colonne temps et une colonne signal, avec les echantillons en lignes.",
        output: "Les donnees sont dans le bon sens pour data(:,1) et data(:,2).",
        removed: "On risque de prendre des lignes au lieu des colonnes de mesure.",
        oral: "Je verifie l'orientation du tableau pour extraire correctement temps et tension."
      },
      {
        title: "Extraire temps et PWM",
        code: "t = data(:,1);     % temps\ny = data(:,2);     % signal PWM",
        role: "Separe la premiere colonne de temps et la deuxieme colonne de tension.",
        why: "Toutes les mesures temporelles et spectrales partent de ces deux vecteurs.",
        output: "t contient les instants, y contient le PWM.",
        removed: "On ne peut pas calculer Te, fe, moyenne, efficace ou spectre.",
        oral: "Je recupere t pour le temps et y pour la tension PWM."
      },
      {
        title: "Calculer Ns, Te et fe",
        code: "Ns = length(y);\nTe = t(2) - t(1);\nfe = 1 / Te;",
        role: "Calcule le nombre d'echantillons, la periode d'echantillonnage et la frequence d'echantillonnage.",
        why: "Ces parametres sont necessaires pour les calculs temporels et le spectre.",
        output: "Dans les donnees PWM : Ns environ 1000, Te environ 0,2 us, fe environ 5 MHz.",
        removed: "L'axe frequentiel et le nombre de points par periode seraient inconnus.",
        oral: "Je calcule l'echantillonnage pour relier les points MATLAB au temps reel."
      },
      {
        title: "Fixer la frequence du PWM",
        code: "F0 = 100000;\nT = 1 / F0;",
        role: "Definit la frequence fondamentale du PWM et sa periode.",
        why: "Le sujet impose un PWM de 100 kHz. Sa periode vaut donc 10 us.",
        output: "F0 = 100 kHz et T = 10 microsecondes.",
        removed: "On ne sait pas sur quelle periode calculer moyenne et efficace.",
        oral: "Le PWM se repete a 100 kHz, donc sa periode est l'inverse de cette frequence."
      },
      {
        title: "Nombre d'echantillons par periode",
        code: "M = round(T / Te);\n\ndisp(\"Nombre d'échantillons sur une période :\")\ndisp(M)",
        role: "Calcule et affiche le nombre de points contenus dans une periode du PWM.",
        why: "Pour calculer une moyenne periodique, on utilise une periode complete.",
        output: "M vaut environ 50 avec Te = 0,2 us.",
        removed: "On ne sait pas combien de points sommer pour une periode.",
        oral: "M me dit combien de points de mesure correspondent a une periode du signal."
      },
      {
        title: "Calculer la valeur moyenne",
        code: "ymoy = (Te / T) * sum(y(1:M));\n\ndisp(\"Valeur moyenne du PWM :\")\ndisp(ymoy)",
        role: "Approxime l'integrale de y(t) sur une periode avec la methode des rectangles.",
        why: "La valeur moyenne indique le niveau continu equivalent du PWM.",
        output: "Une valeur proche de 1 V pour un PWM 0-5 V avec alpha = 0,2.",
        removed: "On ne peut pas comparer la mesure avec la theorie ymoy = alpha * E.",
        oral: "Je somme les echantillons d'une periode et je multiplie par Te/T."
      },
      {
        title: "Calculer la valeur efficace",
        code: "yeff = sqrt((Te / T) * sum(y(1:M).^2));\n\ndisp(\"Valeur efficace du PWM :\")\ndisp(yeff)",
        role: "Calcule la valeur RMS du PWM sur une periode.",
        why: "La valeur efficace mesure l'effet energetique equivalent d'une tension continue.",
        output: "Une valeur proche de 2,236 V en theorie.",
        removed: "On ne peut pas discuter la puissance moyenne du signal dans le temps.",
        oral: "Je mets le signal au carre, je fais la moyenne sur une periode, puis je prends la racine."
      },
      {
        title: "Calculer le spectre",
        code: "[Y, f] = spectre(y, fe, Ns);",
        role: "Appelle la fonction externe spectre pour obtenir le spectre du PWM.",
        why: "Le PWM contient plusieurs frequences. Le spectre permet de voir ses harmoniques.",
        output: "Y contient les amplitudes, f les frequences.",
        removed: "Impossible d'identifier les harmoniques.",
        oral: "Je passe du signal temporel au spectre pour voir les composantes frequentielles."
      },
      {
        title: "Afficher signal et spectre",
        code: "figure;\nsubplot(2,1,1)\nplot(t, y)\ngrid on\ntitle('Signal PWM y(t)')\nxlabel('Temps (s)')\nylabel('Tension (V)')\n\nsubplot(2,1,2)\nplot(f, Y)\ngrid on\ntitle('Spectre en amplitude du signal PWM')\nxlabel('Fréquence (Hz)')\nylabel('Amplitude (V)')\naxis([0 400000 0 max(Y)])",
        role: "Affiche en haut le chronogramme PWM et en bas son spectre jusqu'a 400 kHz.",
        why: "On relie la forme rectangulaire du signal a ses harmoniques.",
        output: "Deux graphes : y(t) et Y(f), avec H1 a 100 kHz, H2 a 200 kHz, etc.",
        removed: "On perd la verification visuelle du comportement du PWM.",
        oral: "J'affiche le temps et la frequence sur la meme figure pour comparer les deux analyses."
      },
      {
        title: "Composante continue",
        code: "C = Y(1);\n\ndisp(\"Composante continue :\")\ndisp(C)",
        role: "Recupere la premiere case du spectre, qui correspond a 0 Hz.",
        why: "A 0 Hz, le spectre donne la valeur moyenne du signal.",
        output: "C est proche de 1 V pour un PWM de rapport cyclique 0,2.",
        removed: "Parseval serait incomplet et la moyenne spectrale ne serait pas identifiee.",
        oral: "La composante continue est la partie a 0 Hz, elle correspond a la valeur moyenne."
      },
      {
        title: "Preparer les harmoniques",
        code: "N = 14;\nA = zeros(N,1);",
        role: "Fixe le nombre d'harmoniques et cree un vecteur pour stocker leurs amplitudes.",
        why: "Preallouer A rend la boucle plus claire et plus propre.",
        output: "A est un vecteur colonne de 14 zeros.",
        removed: "MATLAB peut agrandir A a chaque boucle, ce qui est moins propre.",
        oral: "Je prepare un tableau pour ranger les amplitudes des 14 harmoniques."
      },
      {
        title: "Lire chaque harmonique a nF0",
        code: "for n = 1:N\n    freq_h = n * F0;\n    [~, indice] = min(abs(f - freq_h));\n    A(n) = Y(indice);\n\n    fprintf(\"Harmonique %d : fréquence = %.0f Hz, amplitude = %.4f V\\n\", ...\n        n, freq_h, A(n));\nend",
        role: "Pour chaque harmonique, cherche la frequence la plus proche de n*F0 et lit son amplitude.",
        why: "Les cases du vecteur f ne tombent pas toujours exactement sur la frequence theorique.",
        output: "Les amplitudes de H1 a H14 sont affichees.",
        removed: "Il faudrait chercher les harmoniques manuellement.",
        oral: "Pour chaque n, je vise la frequence n fois F0 et je lis l'amplitude du spectre a cet endroit."
      },
      {
        title: "Appliquer Parseval",
        code: "P_parseval = C^2 + 0.5 * sum(A.^2);\n\ndisp(\"Puissance avec Parseval :\")\ndisp(P_parseval)\n\nyeff_parseval = sqrt(P_parseval);\n\ndisp(\"Valeur efficace avec Parseval :\")\ndisp(yeff_parseval)",
        role: "Calcule la puissance moyenne a partir des composantes spectrales, puis la valeur efficace correspondante.",
        why: "Parseval permet de verifier que l'analyse spectrale est coherente avec l'analyse temporelle.",
        output: "Une valeur efficace proche de celle calculee directement dans le temps.",
        removed: "On ne peut pas comparer temps et spectre.",
        oral: "Parseval dit que l'energie du signal peut se retrouver dans son spectre."
      },
      {
        title: "Comparer avec la theorie",
        code: "E = 5;\nalpha = 0.2;\n\nymoy_theo = alpha * E;\nyeff_theo = E * sqrt(alpha);\n\ndisp(\"Valeur moyenne théorique :\")\ndisp(ymoy_theo)\n\ndisp(\"Valeur efficace théorique :\")\ndisp(yeff_theo)",
        role: "Calcule les valeurs theoriques d'un PWM ideal 0-5 V avec rapport cyclique 0,2.",
        why: "La mesure doit etre confrontee au modele theorique.",
        output: "ymoy_theo = 1 V et yeff_theo environ 2,236 V.",
        removed: "On ne sait pas si les resultats MATLAB sont coherents.",
        oral: "Je compare la mesure avec le modele ideal du PWM donne dans le sujet."
      }
    ]
  },
  fft: {
    title: "code_partie3.m / PWM avec FFT detaillee",
    summary:
      "Ce script reprend l'etude du PWM mais calcule lui-meme le spectre avec fft, sans fonction externe. Dans les pieces jointes temporaires, ce code lisible et corrige se trouvait dans ocillo (1).m.",
    blocks: [
      {
        title: "Initialisation",
        code: "clear all;\nclose all;\nclc;",
        role: "Efface variables, figures et console.",
        why: "La FFT et les tableaux d'harmoniques doivent etre calcules sur les donnees actuelles uniquement.",
        output: "Environnement propre.",
        removed: "Risque de confondre les resultats avec une ancienne execution.",
        oral: "Je nettoie l'environnement pour executer le script proprement."
      },
      {
        title: "Charger automatiquement le PWM",
        code: "dataFile = load('PWM.mat');\nnoms = fieldnames(dataFile);\ndata = dataFile.(noms{1});",
        role: "Charge PWM.mat puis recupere la premiere variable du fichier.",
        why: "Le fichier peut contenir une variable appelee Trace_1 ou autre nom selon l'export.",
        output: "data contient les mesures.",
        removed: "Il faudrait ecrire le nom exact de la variable et le script serait moins robuste.",
        oral: "Je charge la mesure sans dependre du nom interne de la variable."
      },
      {
        title: "Adapter le format",
        code: "if istable(data)\n    data = table2array(data);\nend\n\nif size(data,1) < size(data,2)\n    data = data';\nend",
        role: "Convertit une table en tableau, puis corrige l'orientation si necessaire.",
        why: "On veut toujours un tableau numerique avec deux colonnes : temps et tension.",
        output: "data est pret pour l'indexation data(:,1) et data(:,2).",
        removed: "Extraction du temps et du signal potentiellement fausse.",
        oral: "Je normalise le format des donnees avant de faire les calculs."
      },
      {
        title: "Extraire et forcer les vecteurs colonnes",
        code: "t = data(:,1);\ny = data(:,2);\n\nt = t(:);\ny = y(:);",
        role: "Recupere temps et signal, puis force leur forme en vecteurs colonnes.",
        why: "Les operations logiques et les indexations sont plus fiables si t et y ont la meme orientation.",
        output: "t et y sont deux vecteurs colonnes compatibles.",
        removed: "On peut obtenir des erreurs de dimensions dans les operations suivantes.",
        oral: "Je mets les donnees dans un format standard : un vecteur colonne pour le temps et un pour le signal."
      },
      {
        title: "Supprimer les valeurs invalides",
        code: "valide = isfinite(t) & isfinite(y);\nt = t(valide);\ny = y(valide);",
        role: "Garde seulement les points pour lesquels t et y sont finis.",
        why: "NaN ou Inf faussent les sommes, les moyennes et la FFT.",
        output: "Les donnees restantes sont exploitables numeriquement.",
        removed: "La FFT ou les calculs peuvent retourner NaN.",
        oral: "Je nettoie les points invalides pour ne garder que des mesures numeriques."
      },
      {
        title: "Parametres d'echantillonnage",
        code: "Ns = length(y);\nTe = t(2) - t(1);\nfe = 1 / Te;",
        role: "Calcule taille, pas temporel et frequence d'echantillonnage.",
        why: "La FFT a besoin de Ns et l'axe des frequences depend de fe.",
        output: "Ns, Te et fe sont definis.",
        removed: "Le vecteur frequence f ne peut pas etre correctement construit.",
        oral: "Je calcule les parametres qui relient les echantillons aux secondes et aux hertz."
      },
      {
        title: "Frequence et periode du PWM",
        code: "F0 = 100000;\nT = 1 / F0;",
        role: "Fixe la frequence fondamentale du PWM et calcule sa periode.",
        why: "Le signal PWM du sujet est a 100 kHz.",
        output: "T vaut 10 microsecondes.",
        removed: "On ne sait pas sur quelle duree calculer moyenne et efficace.",
        oral: "Le fondamental du PWM est 100 kHz, donc sa periode est 1/F0."
      },
      {
        title: "Calculer M",
        code: "M = round(T / Te);\n\ndisp(\"Nombre d'échantillons sur une période :\")\ndisp(M)",
        role: "Determine le nombre d'echantillons dans une periode.",
        why: "La moyenne et la valeur efficace doivent etre calculees sur une periode complete.",
        output: "M est affiche, environ 50 pour les mesures fournies.",
        removed: "On ne sait pas quelle portion de y utiliser.",
        oral: "M correspond au nombre de points mesurees pendant une periode du PWM."
      },
      {
        title: "Moyenne par rectangles",
        code: "ymoy = (Te / T) * sum(y(1:M));\n\ndisp(\"Valeur moyenne du signal PWM :\")\ndisp(ymoy)",
        role: "Approxime la moyenne du PWM sur une periode.",
        why: "La formule continue est une integrale, mais MATLAB travaille avec des points.",
        output: "Une valeur proche de 1 V.",
        removed: "On perd l'une des caracteristiques principales du PWM.",
        oral: "La somme des rectangles approxime l'aire moyenne du signal."
      },
      {
        title: "Valeur efficace par rectangles",
        code: "yeff = sqrt((Te / T) * sum(y(1:M).^2));\n\ndisp(\"Valeur efficace du signal PWM :\")\ndisp(yeff)",
        role: "Calcule la tension efficace du PWM.",
        why: "La valeur efficace est liee a la puissance moyenne.",
        output: "Une valeur proche de 2,236 V en theorie.",
        removed: "On ne peut pas comparer avec Parseval.",
        oral: "Je carre le signal, je moyenne, puis je prends la racine pour revenir en volts."
      },
      {
        title: "Assurer un nombre pair d'echantillons",
        code: "if mod(Ns,2) ~= 0\n    y = y(1:end-1);\n    t = t(1:end-1);\n    Ns = Ns - 1;\nend",
        role: "Si Ns est impair, retire le dernier point.",
        why: "Le spectre unilateral utilise Ns/2. C'est plus simple si Ns est pair.",
        output: "Ns devient pair si necessaire.",
        removed: "La decoupe du spectre en deux peut etre moins propre ou provoquer une erreur d'indice.",
        oral: "Je garde un nombre pair de points pour separer facilement les frequences positives."
      },
      {
        title: "Construire l'axe frequentiel",
        code: "df = fe / Ns;\nf = (0:Ns/2-1)' * df;",
        role: "Calcule le pas frequentiel et le vecteur des frequences positives.",
        why: "La FFT donne des cases, pas directement des hertz. f associe chaque case a une frequence.",
        output: "f contient 0, df, 2df, etc.",
        removed: "Impossible d'afficher ou d'identifier les frequences des pics.",
        oral: "Je cree l'axe des frequences pour interpreter la FFT en hertz."
      },
      {
        title: "Calculer la FFT normalisee",
        code: "Yfft = fft(y) / Ns;",
        role: "Calcule la transformee de Fourier discrete et normalise les amplitudes.",
        why: "Sans division par Ns, les amplitudes dependent du nombre d'echantillons.",
        output: "Yfft contient des composantes complexes normalisees.",
        removed: "Pas de spectre ; ou amplitudes fausses si on oublie /Ns.",
        oral: "La FFT transforme le signal temporel en composantes frequentielles."
      },
      {
        title: "Passage au spectre unilateral",
        code: "Y = [Yfft(1); 2*Yfft(2:Ns/2)];\nY = abs(Y);",
        role: "Garde les frequences positives, double les amplitudes hors DC, puis prend le module.",
        why: "Pour un signal reel, le spectre negatif est symetrique. On peut garder une seule moitie.",
        output: "Y est un spectre en amplitude positif.",
        removed: "On aurait un spectre complexe ou des amplitudes non interpretable directement.",
        oral: "Je garde la moitie positive du spectre et je prends le module pour obtenir les amplitudes."
      },
      {
        title: "Afficher signal et spectre",
        code: "figure;\nsubplot(2,1,1)\nplot(t,y)\ngrid on\ntitle('Signal PWM y(t)')\nxlabel('Temps (s)')\nylabel('Tension (V)')\n\nsubplot(2,1,2)\nplot(f,Y)\ngrid on\ntitle('Spectre du signal PWM')\nxlabel('Fréquence (Hz)')\nylabel('Amplitude (V)')\naxis([0 400000 0 max(Y)])",
        role: "Affiche le PWM temporel et le spectre limite aux quatre premieres harmoniques.",
        why: "La limite 0-400 kHz rend les pics principaux plus lisibles.",
        output: "Une figure avec le signal et son spectre.",
        removed: "On perd la lecture visuelle du resultat.",
        oral: "Je montre le signal dans le temps et les principales raies dans le spectre."
      },
      {
        title: "Composante continue",
        code: "C = Y(1);\n\ndisp(\"Composante continue :\")\ndisp(C)",
        role: "Recupere la valeur du spectre a 0 Hz.",
        why: "Cette valeur correspond a la moyenne du signal.",
        output: "C proche de 1 V.",
        removed: "Parseval et le tableau recapitulatif seraient incomplets.",
        oral: "La premiere case du spectre est la composante continue."
      },
      {
        title: "Chercher les 14 plus grands pics",
        code: "N = 14;\n\n[A, indices] = maxk(Y(2:end), N);\n\nindices = indices + 1;\nfreqs = f(indices);",
        role: "Prend les 14 plus grandes amplitudes hors composante continue, puis retrouve leurs frequences.",
        why: "On exclut Y(1) pour ne pas confondre la moyenne avec les harmoniques.",
        output: "A contient les amplitudes, freqs les frequences des pics.",
        removed: "On ne peut pas identifier automatiquement les pics principaux.",
        oral: "maxk me permet de trouver automatiquement les plus grandes raies du spectre, hors composante continue."
      },
      {
        title: "Trier les pics",
        code: "[freqs, ordre] = sort(freqs);\nA = A(ordre);",
        role: "Trie les frequences par ordre croissant et applique le meme tri aux amplitudes.",
        why: "L'ordre de maxk est lie aux amplitudes, pas a la frequence.",
        output: "Les pics sont affichables de gauche a droite dans le spectre.",
        removed: "Les harmoniques seraient dans un ordre moins logique.",
        oral: "Je trie les resultats par frequence pour les presenter proprement."
      },
      {
        title: "Afficher les harmoniques",
        code: "disp(\"Amplitudes des 14 harmoniques principales :\")\n\nfor n = 1:N\n    fprintf(\"Harmonique %d : fréquence = %.0f Hz, amplitude = %.4f V\\n\", ...\n        n, freqs(n), A(n));\nend",
        role: "Affiche chaque pic avec sa frequence et son amplitude.",
        why: "fprintf donne une phrase lisible et formattee.",
        output: "La console liste les 14 pics principaux.",
        removed: "Les donnees restent dans A et freqs sans presentation claire.",
        oral: "J'affiche chaque harmonique avec sa frequence et son amplitude."
      },
      {
        title: "Creer le tableau recapitulatif",
        code: "element = strings(N+1,1);\nfrequence = zeros(N+1,1);\namplitude = zeros(N+1,1);\n\nelement(1) = \"Composante continue\";\nfrequence(1) = 0;\namplitude(1) = C;",
        role: "Prepare les colonnes du tableau et ajoute la composante continue.",
        why: "Un tableau est plus propre pour presenter les resultats.",
        output: "Premiere ligne du tableau : composante continue a 0 Hz.",
        removed: "Les resultats restent eparpilles dans plusieurs variables.",
        oral: "Je prepare un tableau clair avec le nom, la frequence et l'amplitude."
      },
      {
        title: "Remplir fondamental et harmoniques",
        code: "for n = 1:N\n    if n == 1\n        element(n+1) = \"Fondamental\";\n    else\n        element(n+1) = \"Harmonique \" + n;\n    end\n\n    frequence(n+1) = freqs(n);\n    amplitude(n+1) = A(n);\nend",
        role: "Ajoute au tableau le fondamental puis les harmoniques.",
        why: "Le premier pic non continu est appele fondamental, les suivants harmoniques.",
        output: "Chaque ligne contient un nom, une frequence et une amplitude.",
        removed: "Le tableau n'aurait pas les informations principales.",
        oral: "Je distingue le fondamental des autres harmoniques pour presenter correctement le spectre."
      },
      {
        title: "Afficher le tableau",
        code: "tableau_harmoniques = table(element, frequence, amplitude);\n\ndisp(\"Tableau des harmoniques :\")\ndisp(tableau_harmoniques)",
        role: "Construit et affiche un tableau MATLAB.",
        why: "La table est plus lisible qu'une succession de valeurs.",
        output: "Un tableau recapitulatif apparait dans la console.",
        removed: "Les resultats sont moins faciles a verifier.",
        oral: "Je rassemble les resultats dans un tableau pour faciliter la lecture."
      },
      {
        title: "Parseval",
        code: "P_parseval = C^2 + 0.5 * sum(A.^2);\n\ndisp(\"Puissance avec Parseval :\")\ndisp(P_parseval)\n\nyeff_parseval = sqrt(P_parseval);\n\ndisp(\"Valeur efficace avec Parseval :\")\ndisp(yeff_parseval)",
        role: "Calcule la puissance moyenne spectrale puis la valeur efficace associee.",
        why: "Parseval relie le domaine temporel et le domaine frequentiel.",
        output: "Une valeur efficace proche de la valeur efficace temporelle.",
        removed: "Pas de verification par le spectre.",
        oral: "Avec Parseval, je retrouve la puissance moyenne a partir des composantes du spectre."
      },
      {
        title: "Valeurs theoriques",
        code: "E = 5;\nalpha = 0.2;\n\nymoy_theo = alpha * E;\nyeff_theo = E * sqrt(alpha);",
        role: "Definit le modele ideal du PWM et calcule moyenne et efficace theoriques.",
        why: "Le sujet donne E = 5 V et un rapport cyclique alpha = 0,2.",
        output: "ymoy_theo = 1 V ; yeff_theo = 2,236 V environ.",
        removed: "On ne peut pas comparer le resultat MATLAB avec le modele attendu.",
        oral: "La theorie d'un PWM ideal donne alpha fois E pour la moyenne et E racine alpha pour l'efficace."
      },
      {
        title: "Comparaison theorie et MATLAB",
        code: "disp(\"Comparaison valeur moyenne :\")\ndisp(\"Théorique / Matlab\")\ndisp([ymoy_theo ymoy])\n\ndisp(\"Comparaison valeur efficace :\")\ndisp(\"Théorique / Matlab\")\ndisp([yeff_theo yeff])",
        role: "Affiche cote a cote les valeurs theoriques et mesurees.",
        why: "Le but est de conclure sur la coherence de la mesure.",
        output: "Deux lignes de comparaison dans la console.",
        removed: "La conclusion serait moins argumentee.",
        oral: "Je compare theorie et mesure pour montrer que les resultats sont coherents malgre les petits ecarts de mesure."
      }
    ]
  }
};

const fullCodeData = {
  oscillo: {
    title: "oscillo.m / affichage du sinus mesure",
    summary: "Script court qui charge le sinus, extrait temps et tension, affiche le chronogramme, puis calcule Ns et Te.",
    source: `close;
clear;
clc;

%% Chargement du fichier
load('Sinus.mat')

%% Extraction des données
temp = transpose(Trace_1);
t = temp(1,:);
x = temp(2,:);

%% Affichage du signal
figure
plot(t,x,'b')
grid on
xlabel('Temps (s)')
ylabel('Amplitude')
title('Signal sinusoïdal x(t)')

%% Nombre d'échantillons
Ns = size(x,2);

%% Période d'échantillonnage
Te = t(2)-t(1);

%% Affichage des résultats
disp(['Nombre d''échantillons Ns = ', num2str(Ns)])
disp(['Période d''échantillonnage Te = ', num2str(Te), ' s'])
disp(['Te = ', num2str(Te*1e6), ' µs'])`
  },
  amplitude: {
    title: "amplitude.m / spectre du sinus et fondamental",
    summary: "Script qui calcule le spectre du sinus, affiche ce spectre, puis trouve le fondamental avec la fonction max.",
    source: `close;
clear;
clc;

%% Chargement du signal
load('Sinus.mat')

temp = transpose(Trace_1);
t = temp(1,:);
x = temp(2,:);

%% Paramètres
Ns = size(x,2);
Te = t(2)-t(1);
fe = 1/Te;

%% Calcul du spectre
[X,f] = spectre(x,fe,Ns);

%% Affichage du spectre
figure
plot(f,X)
grid on
xlabel('Fréquence (Hz)')
ylabel('Amplitude')
title('Spectre en amplitude du signal')

%% Amplitude du fondamental + indice
[X0,indice] = max(X);

%% Fréquence fondamentale
F0 = f(indice);

%% Affichage des résultats
disp(['Amplitude du fondamental = ', num2str(X0)])
disp(['Indice du maximum = ', num2str(indice)])
disp(['Fréquence fondamentale F0 = ', num2str(F0), ' Hz'])`
  },
  valeur: {
    title: "valeur_moy.m / etude du PWM avec fonction spectre",
    summary: "Script PWM qui charge la mesure, calcule moyenne et efficace, affiche le signal et le spectre, lit 14 harmoniques, applique Parseval et compare avec la theorie.",
    source: `clear all;
close all;
clc;

%% Chargement du fichier PWM
dataFile = load('PWM.mat');

% Récupération automatique du nom de la variable contenue dans PWM.mat
noms = fieldnames(dataFile);
data = dataFile.(noms{1});

% Si les données sont sous forme de table, on les convertit en tableau
if istable(data)
    data = table2array(data);
end

% Si les données sont dans le mauvais sens, on transpose
if size(data,1) < size(data,2)
    data = data';
end

%% Récupération du temps et du signal PWM
t = data(:,1);     % temps
y = data(:,2);     % signal PWM

%% Paramètres d'échantillonnage
Ns = length(y);        % nombre d'échantillons
Te = t(2) - t(1);      % période d'échantillonnage
fe = 1 / Te;           % fréquence d'échantillonnage

%% Fréquence fondamentale du signal PWM
F0 = 100000;           % 100 kHz
T = 1 / F0;            % période du signal PWM

%% Nombre d'échantillons sur une période
M = round(T / Te);

disp("Nombre d'échantillons sur une période :")
disp(M)

%% Calcul de la valeur moyenne avec la méthode des rectangles
ymoy = (Te / T) * sum(y(1:M));

disp("Valeur moyenne du PWM :")
disp(ymoy)

%% Calcul de la valeur efficace avec la méthode des rectangles
yeff = sqrt((Te / T) * sum(y(1:M).^2));

disp("Valeur efficace du PWM :")
disp(yeff)

%% Calcul du spectre
[Y, f] = spectre(y, fe, Ns);

%% Affichage du signal PWM
figure;

subplot(2,1,1)
plot(t, y)
grid on
title('Signal PWM y(t)')
xlabel('Temps (s)')
ylabel('Tension (V)')

%% Affichage du spectre jusqu'à 400 kHz
subplot(2,1,2)
plot(f, Y)
grid on
title('Spectre en amplitude du signal PWM')
xlabel('Fréquence (Hz)')
ylabel('Amplitude (V)')
axis([0 400000 0 max(Y)])

%% Composante continue
C = Y(1);

disp("Composante continue :")
disp(C)

%% Amplitudes des 14 premières harmoniques
N = 14;
A = zeros(N,1);

for n = 1:N
    freq_h = n * F0;
    [~, indice] = min(abs(f - freq_h));
    A(n) = Y(indice);

    fprintf("Harmonique %d : fréquence = %.0f Hz, amplitude = %.4f V\\n", ...
        n, freq_h, A(n));
end

%% Théorème de Parseval
P_parseval = C^2 + 0.5 * sum(A.^2);

disp("Puissance avec Parseval :")
disp(P_parseval)

yeff_parseval = sqrt(P_parseval);

disp("Valeur efficace avec Parseval :")
disp(yeff_parseval)

%% Comparaison avec la théorie
E = 5;
alpha = 0.2;

ymoy_theo = alpha * E;
yeff_theo = E * sqrt(alpha);

disp("Valeur moyenne théorique :")
disp(ymoy_theo)

disp("Valeur efficace théorique :")
disp(yeff_theo)`
  },
  fft: {
    title: "code_partie3.m / etude PWM avec FFT detaillee",
    summary: "Version la plus complete : elle calcule directement la FFT, construit le spectre unilateral, utilise maxk, cree un tableau d'harmoniques, applique Parseval et compare mesure/theorie.",
    source: `clear all;
close all;
clc;

%% Chargement du fichier PWM
dataFile = load('PWM.mat');

noms = fieldnames(dataFile);
data = dataFile.(noms{1});

if istable(data)
    data = table2array(data);
end

if size(data,1) < size(data,2)
    data = data';
end

%% Récupération du temps et du signal PWM
t = data(:,1);
y = data(:,2);

t = t(:);
y = y(:);

valide = isfinite(t) & isfinite(y);
t = t(valide);
y = y(valide);

%% Paramètres d'échantillonnage
Ns = length(y);
Te = t(2) - t(1);
fe = 1 / Te;

%% Fréquence fondamentale du PWM
F0 = 100000;
T = 1 / F0;

%% Nombre d'échantillons sur une période
M = round(T / Te);

disp("Nombre d'échantillons sur une période :")
disp(M)

%% Valeur moyenne avec la méthode des rectangles
ymoy = (Te / T) * sum(y(1:M));

disp("Valeur moyenne du signal PWM :")
disp(ymoy)

%% Valeur efficace avec la méthode des rectangles
yeff = sqrt((Te / T) * sum(y(1:M).^2));

disp("Valeur efficace du signal PWM :")
disp(yeff)

%% Calcul du spectre sans fonction externe
if mod(Ns,2) ~= 0
    y = y(1:end-1);
    t = t(1:end-1);
    Ns = Ns - 1;
end

df = fe / Ns;
f = (0:Ns/2-1)' * df;

Yfft = fft(y) / Ns;

Y = [Yfft(1); 2*Yfft(2:Ns/2)];
Y = abs(Y);

%% Affichage du signal et du spectre
figure;

subplot(2,1,1)
plot(t,y)
grid on
title('Signal PWM y(t)')
xlabel('Temps (s)')
ylabel('Tension (V)')

subplot(2,1,2)
plot(f,Y)
grid on
title('Spectre du signal PWM')
xlabel('Fréquence (Hz)')
ylabel('Amplitude (V)')
axis([0 400000 0 max(Y)])

%% Composante continue
C = Y(1);

disp("Composante continue :")
disp(C)

%% Recherche des 14 harmoniques principales avec maxk
N = 14;

[A, indices] = maxk(Y(2:end), N);

indices = indices + 1;

freqs = f(indices);

[freqs, ordre] = sort(freqs);
A = A(ordre);

disp("Amplitudes des 14 harmoniques principales :")

for n = 1:N
    fprintf("Harmonique %d : fréquence = %.0f Hz, amplitude = %.4f V\\n", ...
        n, freqs(n), A(n));
end

%% Tableau récapitulatif
element = strings(N+1,1);
frequence = zeros(N+1,1);
amplitude = zeros(N+1,1);

element(1) = "Composante continue";
frequence(1) = 0;
amplitude(1) = C;

for n = 1:N
    if n == 1
        element(n+1) = "Fondamental";
    else
        element(n+1) = "Harmonique " + n;
    end

    frequence(n+1) = freqs(n);
    amplitude(n+1) = A(n);
end

tableau_harmoniques = table(element, frequence, amplitude);

disp("Tableau des harmoniques :")
disp(tableau_harmoniques)

%% Théorème de Parseval
P_parseval = C^2 + 0.5 * sum(A.^2);

disp("Puissance avec Parseval :")
disp(P_parseval)

yeff_parseval = sqrt(P_parseval);

disp("Valeur efficace avec Parseval :")
disp(yeff_parseval)

%% Valeurs théoriques
E = 5;
alpha = 0.2;

ymoy_theo = alpha * E;
yeff_theo = E * sqrt(alpha);

disp("Valeur moyenne théorique :")
disp(ymoy_theo)

disp("Valeur efficace théorique :")
disp(yeff_theo)

%% Comparaison théorie / mesure
disp("Comparaison valeur moyenne :")
disp("Théorique / Matlab")
disp([ymoy_theo ymoy])

disp("Comparaison valeur efficace :")
disp("Théorique / Matlab")
disp([yeff_theo yeff])`
  }
};

function explainFullCodeLine(rawLine) {
  const line = rawLine.trim();
  if (line === "") return "Ligne vide : elle sert seulement a aerer le script pour separer les etapes et rendre le code plus lisible.";
  if (line.startsWith("%%")) return `Titre de section : ${line.replace(/^%%\s*/, "")}. Il organise le script pour que l'on voie clairement l'etape traitee.`;
  if (line.startsWith("%")) return "Commentaire MATLAB : il n'est pas execute, il explique l'intention du bloc de code pour le lecteur.";
  if (line === "close;" || line === "close all;") return "Ferme les figures ouvertes afin de ne pas confondre un ancien graphe avec le nouveau resultat.";
  if (line === "clear;" || line === "clear all;") return "Efface les variables du Workspace pour repartir d'un environnement propre et eviter les anciennes valeurs.";
  if (line === "clc;") return "Nettoie la fenetre de commande : ce n'est pas indispensable mathematiquement, mais cela rend les resultats plus lisibles.";
  if (line.includes("load('Sinus.mat')")) return "Charge le fichier de mesure du sinus exporte depuis l'oscilloscope ; sans lui, la variable Trace_1 n'existe pas.";
  if (line.includes("load('PWM.mat')")) return "Charge le fichier de mesure du PWM ; le resultat est place dans une structure pour recuperer ensuite la variable qu'il contient.";
  if (line.includes("fieldnames")) return "Recupere automatiquement le nom des variables contenues dans le fichier .mat, ce qui rend le script plus robuste.";
  if (line.includes("dataFile.(noms{1})")) return "Extrait la premiere variable du fichier charge, meme si son nom exact change selon l'export.";
  if (line.includes("istable")) return "Teste si les donnees sont une table MATLAB ; si oui, il faudra les convertir avant de faire des calculs numeriques simples.";
  if (line.includes("table2array")) return "Convertit une table en tableau numerique, ce qui permet d'utiliser facilement les colonnes, les sommes et la FFT.";
  if (line.includes("size(data,1) < size(data,2)")) return "Verifie l'orientation des donnees : si elles sont plutot en lignes qu'en colonnes, on les transpose.";
  if (line === "data = data';") return "Transpose le tableau de donnees pour obtenir une colonne temps et une colonne signal.";
  if (line.includes("transpose(Trace_1)")) return "Inverse lignes et colonnes de Trace_1 pour recuperer ensuite le temps et la tension dans le bon sens.";
  if (line.startsWith("t = temp(1")) return "Recupere la premiere ligne de temp : elle correspond au vecteur temps de la mesure du sinus.";
  if (line.startsWith("x = temp(2")) return "Recupere la deuxieme ligne de temp : elle correspond aux valeurs de tension du sinus.";
  if (line.startsWith("t = data(:,1")) return "Recupere la premiere colonne du tableau : les instants de mesure.";
  if (line.startsWith("y = data(:,2")) return "Recupere la deuxieme colonne du tableau : la tension du signal PWM.";
  if (line === "t = t(:);") return "Force t a etre un vecteur colonne, ce qui evite les erreurs d'orientation dans les operations suivantes.";
  if (line === "y = y(:);") return "Force y a etre un vecteur colonne, compatible avec t pour l'indexation et le nettoyage.";
  if (line.includes("isfinite")) return "Cree un masque logique qui vaut vrai uniquement quand t et y sont des nombres valides, ni NaN ni Inf.";
  if (line === "t = t(valide);") return "Garde seulement les instants valides, pour que le temps reste aligne avec les tensions valides.";
  if (line === "y = y(valide);") return "Garde seulement les tensions valides ; cela evite que la FFT ou les sommes donnent NaN.";
  if (line.startsWith("Ns = size")) return "Calcule le nombre d'echantillons du sinus en comptant le nombre de colonnes du vecteur x.";
  if (line.startsWith("Ns = length")) return "Calcule le nombre total d'echantillons du signal PWM.";
  if (line.startsWith("Te =")) return "Calcule la periode d'echantillonnage : le temps entre deux points consecutifs.";
  if (line.startsWith("fe =")) return "Calcule la frequence d'echantillonnage, c'est-a-dire le nombre de points mesures par seconde.";
  if (line.startsWith("F0 =")) return "Fixe la frequence fondamentale du signal PWM a 100 kHz, comme indique dans le sujet.";
  if (line.startsWith("T =")) return "Calcule la periode du signal a partir de la frequence fondamentale : T = 1/F0.";
  if (line.startsWith("M =")) return "Calcule le nombre d'echantillons contenus dans une periode complete du signal.";
  if (line.includes("ymoy =")) return "Calcule la valeur moyenne par la methode des rectangles : on somme une periode puis on multiplie par Te/T.";
  if (line.includes("yeff =")) return "Calcule la valeur efficace : on carre le signal, on moyenne sur une periode, puis on prend la racine.";
  if (line.includes("[X,f] = spectre")) return "Appelle la fonction spectre pour obtenir le spectre du sinus : X contient les amplitudes et f les frequences.";
  if (line.includes("[Y, f] = spectre")) return "Appelle la fonction spectre pour obtenir le spectre du PWM, sans ecrire la FFT a la main.";
  if (line === "figure" || line === "figure;") return "Ouvre une nouvelle fenetre graphique pour afficher les resultats sans ecraser une ancienne figure.";
  if (line.startsWith("subplot(2,1,1")) return "Decoupe la figure en deux zones et selectionne la premiere, celle du signal temporel.";
  if (line.startsWith("subplot(2,1,2")) return "Selectionne la deuxieme zone de la figure, celle du spectre.";
  if (line.startsWith("plot(t,x")) return "Trace le sinus en fonction du temps : c'est le chronogramme de la mesure.";
  if (line.startsWith("plot(t, y") || line.startsWith("plot(t,y")) return "Trace le PWM en fonction du temps pour verifier sa forme rectangulaire.";
  if (line.startsWith("plot(f,X")) return "Trace le spectre du sinus : amplitude en fonction de la frequence.";
  if (line.startsWith("plot(f, Y") || line.startsWith("plot(f,Y")) return "Trace le spectre du PWM pour visualiser le fondamental et les harmoniques.";
  if (line === "grid on") return "Ajoute une grille au graphe, ce qui facilite la lecture des valeurs.";
  if (line.startsWith("xlabel")) return "Nomme l'axe horizontal pour indiquer si on lit le temps ou la frequence.";
  if (line.startsWith("ylabel")) return "Nomme l'axe vertical pour indiquer si on lit une tension ou une amplitude.";
  if (line.startsWith("title")) return "Ajoute un titre au graphe pour que la figure soit comprehensible dans le compte rendu et a l'oral.";
  if (line.startsWith("axis(")) return "Fixe les limites du graphe, ici pour se concentrer sur les frequences de 0 a 400 kHz.";
  if (line.includes("[X0,indice] = max")) return "Cherche le plus grand pic du spectre du sinus et recupere aussi son indice.";
  if (line.includes("F0 = f(indice)")) return "Transforme l'indice du maximum en frequence reelle en lisant le vecteur f.";
  if (line.startsWith("C = Y(1)")) return "Recupere la composante continue du spectre, c'est-a-dire la partie a 0 Hz, equivalente a la moyenne.";
  if (line.startsWith("N =")) return "Fixe le nombre d'harmoniques ou de pics spectraux que l'on veut etudier.";
  if (line.startsWith("A = zeros")) return "Cree un vecteur de zeros pour stocker les amplitudes des harmoniques proprement.";
  if (line.startsWith("for n = 1:N")) return "Lance une boucle qui repete le meme traitement pour chaque harmonique de 1 a N.";
  if (line.startsWith("freq_h =")) return "Calcule la frequence theorique de l'harmonique n : n fois la frequence fondamentale.";
  if (line.includes("min(abs(f - freq_h))")) return "Trouve dans le vecteur f la frequence mesuree la plus proche de l'harmonique theorique.";
  if (line.startsWith("A(n) =")) return "Stocke dans A l'amplitude du spectre a la frequence de l'harmonique etudiee.";
  if (line.startsWith("fprintf(")) return "Affiche une ligne formatee avec le numero d'harmonique, sa frequence et son amplitude.";
  if (line.includes("n, freq_h") || line.includes("n, freqs(n)")) return "Suite de la commande fprintf : elle fournit les valeurs qui remplaceront les formats %d, %.0f et %.4f.";
  if (line === "end") return "Fin du bloc if ou de la boucle for ; MATLAB en a besoin pour savoir ou s'arrete le traitement.";
  if (line.includes("mod(Ns,2)")) return "Teste si le nombre d'echantillons est impair ; un nombre pair simplifie le decoupage du spectre.";
  if (line.includes("y(1:end-1)")) return "Retire le dernier echantillon du signal si Ns est impair, afin d'obtenir un nombre pair de points.";
  if (line.includes("t(1:end-1)")) return "Retire le temps correspondant au dernier echantillon supprime pour garder t et y alignes.";
  if (line.includes("Ns = Ns - 1")) return "Met a jour le nombre d'echantillons apres suppression du dernier point.";
  if (line.startsWith("df =")) return "Calcule le pas frequentiel, c'est-a-dire l'ecart en Hz entre deux cases du spectre.";
  if (line.startsWith("f =")) return "Construit le vecteur des frequences positives utilise pour l'affichage et l'identification des pics.";
  if (line.startsWith("Yfft =")) return "Calcule la FFT du signal et divise par Ns pour normaliser les amplitudes.";
  if (line.startsWith("Y = [Yfft")) return "Construit le spectre unilateral : on garde la composante continue et on double les frequences positives.";
  if (line.startsWith("Y = abs")) return "Prend le module du spectre pour obtenir des amplitudes positives, car la FFT donne des valeurs complexes.";
  if (line.includes("maxk")) return "Cherche automatiquement les N plus grandes amplitudes du spectre, en excluant la composante continue.";
  if (line.startsWith("indices = indices + 1")) return "Corrige les indices car maxk a ete applique a Y(2:end), donc avec un decalage d'une case.";
  if (line.startsWith("freqs =")) return "Associe les indices des pics a leurs frequences reelles dans le vecteur f.";
  if (line.includes("sort(freqs")) return "Trie les frequences par ordre croissant pour presenter les harmoniques de gauche a droite.";
  if (line === "A = A(ordre);") return "Applique le meme tri aux amplitudes pour qu'elles restent associees aux bonnes frequences.";
  if (line.startsWith("element =")) return "Prepare une colonne de textes pour nommer chaque ligne du tableau : composante continue, fondamental, harmonique.";
  if (line.startsWith("frequence =")) return "Prepare une colonne numerique pour stocker les frequences du tableau recapitulatif.";
  if (line.startsWith("amplitude =")) return "Prepare une colonne numerique pour stocker les amplitudes du tableau recapitulatif.";
  if (line.includes("Composante continue")) return "Nom ou affichage lie a la composante continue, la partie du spectre situee a 0 Hz.";
  if (line.startsWith("frequence(1)")) return "Indique que la composante continue est a la frequence 0 Hz.";
  if (line.startsWith("amplitude(1)")) return "Place l'amplitude de la composante continue dans la premiere ligne du tableau.";
  if (line.includes("if n == 1")) return "Teste si on est sur le premier pic non continu, qui correspond au fondamental.";
  if (line.includes("Fondamental")) return "Nomme le premier pic spectral non continu : c'est la frequence de base du signal.";
  if (line.includes("Harmonique \" + n")) return "Nomme les autres pics comme harmoniques, c'est-a-dire multiples du fondamental.";
  if (line.startsWith("frequence(n+1)")) return "Remplit la colonne frequence du tableau pour l'harmonique courante.";
  if (line.startsWith("amplitude(n+1)")) return "Remplit la colonne amplitude du tableau pour l'harmonique courante.";
  if (line.startsWith("tableau_harmoniques")) return "Cree une table MATLAB lisible regroupant nom, frequence et amplitude.";
  if (line.includes("P_parseval")) return "Applique le theoreme de Parseval : puissance moyenne = C² plus la moitie de la somme des amplitudes harmoniques au carre.";
  if (line.includes("yeff_parseval")) return "Prend la racine de la puissance moyenne spectrale pour obtenir une valeur efficace comparable a celle du domaine temporel.";
  if (line.startsWith("E =")) return "Fixe la tension haute theorique du PWM a 5 V, comme dans le sujet.";
  if (line.startsWith("alpha =")) return "Fixe le rapport cyclique theorique a 0,2, c'est-a-dire 20 % du temps au niveau haut.";
  if (line.includes("ymoy_theo")) return "Calcule ou affiche la valeur moyenne theorique du PWM : alpha fois E.";
  if (line.includes("yeff_theo")) return "Calcule ou affiche la valeur efficace theorique du PWM : E fois racine de alpha.";
  if (line.startsWith("disp(")) return "Affiche un texte ou une valeur dans la console MATLAB pour rendre le resultat visible.";
  return "Ligne MATLAB utile au bloc courant : elle participe a l'organisation, au calcul ou a l'affichage du resultat. A l'oral, relie-la a l'etape indiquee par le titre de section juste au-dessus.";
}

function renderFullCode(key) {
  const entry = fullCodeData[key];
  const fullCodeSummary = document.querySelector("#full-code-summary");
  const fullCodeList = document.querySelector("#full-code-list");
  fullCodeSummary.innerHTML = `<h3>${entry.title}</h3><p>${entry.summary}</p>`;
  fullCodeList.innerHTML = entry.source.split("\n").map((line, index) => `
    <article class="full-code-row">
      <div class="full-line-number">${index + 1}</div>
      <pre><code>${escapeHtml(line || " ")}</code></pre>
      <p>${explainFullCodeLine(line)}</p>
    </article>
  `).join("");
}

const fullCodeTabs = document.querySelectorAll(".full-code-tab");
fullCodeTabs.forEach((button) => {
  button.addEventListener("click", () => {
    fullCodeTabs.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderFullCode(button.dataset.fullCode);
  });
});

renderFullCode("oscillo");

const wordQuestions = [
  {
    part: "I - Acquisition des signaux",
    question: "Quel est l'objectif de l'acquisition des signaux avec le GBF et l'oscilloscope ?",
    word: "Le compte rendu indique qu'on genere un sinus de 1000 Hz, puis un signal PWM 0-5 V de 100 kHz et de rapport cyclique 0,2, avant de les exporter en fichiers MATLAB.",
    explain: "Le GBF cree physiquement le signal. L'oscilloscope le mesure et l'echantillonne. MATLAB ne travaille ensuite plus sur un signal continu, mais sur une suite de points mesures. Le but est donc de passer d'une mesure reelle a une analyse numerique.",
    theory: "Un oscilloscope numerique transforme une tension continue dans le temps en echantillons. Chaque echantillon associe un instant t a une valeur de tension.",
    code: "Les fichiers `Sinus.mat` et `PWM.mat` sont charges avec `load`. Ils contiennent les donnees exportees depuis l'oscilloscope.",
    oral: "Dans cette partie, on ne simule pas seulement un signal : on analyse des signaux mesures, exportes depuis l'oscilloscope vers MATLAB."
  },
  {
    part: "II.1 - Extraction et affichage du sinus",
    question: "Quel est le role de la commande transpose ?",
    word: "La question du Word demande le role de `transpose`. La reponse attendue est que la commande remet le tableau dans le bon sens pour recuperer le temps et le signal.",
    explain: "`Trace_1` peut etre organise avec les donnees en colonnes ou en lignes selon l'export. `transpose(Trace_1)` inverse lignes et colonnes. Dans le script, cela permet ensuite d'ecrire `t = temp(1,:)` et `x = temp(2,:)`.",
    theory: "En MATLAB, une ligne et une colonne n'ont pas la meme dimension. Si on se trompe d'orientation, on peut recuperer les mauvaises valeurs ou provoquer une erreur de dimension.",
    code: "```matlab\ntemp = transpose(Trace_1);\nt = temp(1,:);\nx = temp(2,:);\n```",
    oral: "Je transpose les donnees pour avoir une ligne de temps et une ligne de tension, puis je peux separer proprement `t` et `x`."
  },
  {
    part: "II.1 - Extraction et affichage du sinus",
    question: "Pourquoi afficher le signal x(t) avec plot ?",
    word: "Le compte rendu demande d'afficher le signal sinusoidal avec la commande `plot`.",
    explain: "Afficher le signal sert a verifier la mesure avant les calculs. On doit voir une forme sinusoidale reguliere. Si le signal est coupe, inverse, bruite ou mal importe, on le voit tout de suite.",
    theory: "Le graphe temporel, ou chronogramme, represente la tension en fonction du temps. C'est la premiere verification d'une acquisition.",
    code: "```matlab\nfigure\nplot(t,x,'b')\ngrid on\nxlabel('Temps (s)')\nylabel('Amplitude')\ntitle('Signal sinusoïdal x(t)')\n```",
    oral: "Je trace d'abord le signal dans le temps pour verifier que l'acquisition ressemble bien a un sinus."
  },
  {
    part: "II.1 - Echantillonnage",
    question: "Comment recuperer le nombre d'echantillons Ns avec size ?",
    word: "Le Word indique qu'il faut recuperer le nombre d'echantillons du signal a l'aide de `size`.",
    explain: "`Ns = size(x,2)` compte le nombre de colonnes du vecteur ligne `x`. Comme chaque valeur de `x` est un echantillon de tension, `Ns` est le nombre total de points mesures.",
    theory: "Un signal numerique est une suite finie de points. Le nombre de points influence la precision temporelle, la FFT et le pas frequentiel.",
    code: "```matlab\nNs = size(x,2);\n```",
    oral: "`Ns` correspond au nombre de points de mesure contenus dans le signal."
  },
  {
    part: "II.1 - Echantillonnage",
    question: "Comment calculer la periode d'echantillonnage Te ?",
    word: "La question demande de calculer `Te` a partir du tableau des temps.",
    explain: "Le vecteur `t` contient les instants de mesure. Si l'oscilloscope echantillonne regulierement, l'ecart entre deux instants consecutifs est constant. On le calcule donc avec `t(2)-t(1)`.",
    theory: "`Te` est le temps entre deux echantillons. La frequence d'echantillonnage vaut `fe = 1/Te`.",
    code: "```matlab\nTe = t(2)-t(1);\nfe = 1/Te;\n```",
    oral: "`Te` est le pas temporel de la mesure ; il me dit tous les combien de temps l'oscilloscope a pris un point."
  },
  {
    part: "II.2.a - Amplitude du sinus",
    question: "Comment calculer l'amplitude du sinus avec max et min ?",
    word: "Le Word demande d'utiliser les fonctions `max` et `min` pour calculer l'amplitude.",
    explain: "Pour un sinus centre autour de 0 V, l'amplitude crete est la moitie de l'ecart entre le maximum et le minimum. On calcule donc `(max(x)-min(x))/2`. Si le professeur parle de tension crete-a-crete, c'est `max(x)-min(x)`.",
    theory: "Amplitude crete : distance entre le centre du signal et une crete. Tension crete-a-crete : distance entre la crete positive et la crete negative.",
    code: "```matlab\nAcrete = (max(x) - min(x)) / 2;\nVpp = max(x) - min(x);\n```",
    oral: "J'utilise `max` et `min` pour mesurer l'ecart vertical du sinus. L'amplitude crete vaut la moitie de cet ecart."
  },
  {
    part: "II.2.b - Spectre du sinus",
    question: "Pourquoi calculer le spectre en amplitude avec la fonction spectre ?",
    word: "Le compte rendu dit que la fonction `spectre` calcule la FFT du signal.",
    explain: "Le signal temporel montre l'evolution de la tension. Le spectre montre les frequences qui composent ce signal. Pour un sinus pur, on s'attend a un pic principal a la frequence du sinus, ici environ 1000 Hz.",
    theory: "La FFT transforme une suite d'echantillons temporels en composantes frequentielles. Le spectre en amplitude donne la hauteur de ces composantes.",
    code: "```matlab\n[X,f] = spectre(x,fe,Ns);\nplot(f,X)\n```",
    oral: "Le spectre me permet de verifier que le sinus mesure contient principalement une frequence, autour de 1 kHz."
  },
  {
    part: "II.2.b - Fondamental du sinus",
    question: "Comment determiner l'amplitude du fondamental avec max ?",
    word: "Le Word demande d'utiliser `max` pour determiner l'amplitude du fondamental.",
    explain: "`max(X)` cherche la plus grande valeur du spectre. Pour un sinus, cette valeur correspond au pic principal, donc au fondamental. En demandant deux sorties, MATLAB donne aussi l'indice du maximum.",
    theory: "Le fondamental est la frequence de base d'un signal periodique. Dans un sinus ideal, il n'y a pratiquement qu'une seule raie spectrale.",
    code: "```matlab\n[X0, indice] = max(X);\n```",
    oral: "`X0` est l'amplitude du plus grand pic, et `indice` me dit ou ce pic se trouve dans le tableau."
  },
  {
    part: "II.2.b - Frequence fondamentale",
    question: "Comment deduire la frequence fondamentale F0 avec l'indice du maximum ?",
    word: "Le compte rendu demande de retrouver l'indice du maximum puis d'en deduire `F0`.",
    explain: "L'indice seul est juste une position dans un tableau. Pour obtenir une frequence en hertz, il faut lire la meme position dans le vecteur `f`. C'est pour cela qu'on ecrit `F0 = f(indice)`.",
    theory: "Dans un spectre numerique, chaque case correspond a une frequence. Le vecteur `f` fait le lien entre indice MATLAB et frequence reelle.",
    code: "```matlab\nF0 = f(indice);\n```",
    oral: "Je transforme l'indice du maximum en frequence reelle grace au vecteur des frequences `f`."
  },
  {
    part: "II.2.c - Periode du sinus",
    question: "Comment determiner la periode du signal a partir de F0 ?",
    word: "Le Word indique que pour une frequence fondamentale de 1000 Hz, la periode vaut 1 ms.",
    explain: "La periode est l'inverse de la frequence. Si `F0 = 1000 Hz`, alors `T = 1/1000 = 0,001 s`, donc `T = 1 ms`.",
    theory: "La frequence indique le nombre de periodes par seconde. La periode indique la duree d'un cycle.",
    code: "```matlab\nT = 1/F0;\n```",
    oral: "Comme le sinus est a 1 kHz, il fait 1000 periodes par seconde, donc une periode dure 1 milliseconde."
  },
  {
    part: "II.2.c - Points par periode",
    question: "Pourquoi calculer M = round(T/Te) ?",
    word: "Le compte rendu demande d'en deduire le nombre d'echantillons pour une periode.",
    explain: "`T/Te` donne combien de pas d'echantillonnage rentrent dans une periode du signal. `round` arrondit au nombre entier le plus proche, car un nombre d'echantillons doit etre entier.",
    theory: "Pour calculer une moyenne ou une valeur efficace periodique, on utilise une periode complete du signal.",
    code: "```matlab\nM = round(T/Te);\n```",
    oral: "`M` me dit combien de points MATLAB correspondent a une periode complete du signal."
  },
  {
    part: "II.2.c - Moyenne du sinus",
    question: "Comment calculer la valeur moyenne avec la methode des rectangles ?",
    word: "Le Word indique que la moyenne obtenue est pratiquement egale a 0, ce qui est coherent pour un sinus centre.",
    explain: "La valeur moyenne continue est une integrale sur une periode. Comme MATLAB n'a que des points, on approxime l'integrale par une somme de rectangles : chaque rectangle a une largeur `Te` et une hauteur `x(i)`.",
    theory: "Pour un sinus centre autour de 0 V, les parties positives et negatives se compensent sur une periode. La moyenne theorique est donc 0 V.",
    code: "```matlab\nxmoy = (Te/T) * sum(x(1:M));\n```",
    oral: "Je somme les points d'une periode avec la methode des rectangles. Pour un sinus centre, la moyenne doit etre proche de zero."
  },
  {
    part: "II.2.d - Valeur efficace du sinus",
    question: "Comment calculer la valeur efficace du signal sinusoidal ?",
    word: "Le Word explique qu'on eleve le signal au carre, qu'on applique la methode des rectangles, puis qu'on prend la racine carree. Pour une amplitude de 5 V, on attend environ 3,54 V.",
    explain: "La valeur efficace mesure l'effet energetique du signal. On calcule la moyenne de `x^2`, puis on prend la racine. Pour un sinus de crete A, `Ueff = A/sqrt(2)`. Si A = 5 V, on obtient 3,54 V.",
    theory: "La valeur moyenne d'un sinus centre est nulle, mais sa valeur efficace n'est pas nulle, car on carre le signal avant de moyenner.",
    code: "```matlab\nxeff = sqrt((Te/T) * sum(x(1:M).^2));\n```",
    oral: "La valeur efficace correspond a la tension continue qui aurait le meme effet energetique que le sinus."
  },
  {
    part: "III.1.a - PWM theorique",
    question: "Comment calculer la valeur moyenne theorique du PWM ?",
    word: "Le Word dit que le signal PWM vaut 5 V pendant une partie de la periode, puis 0 V le reste du temps. La moyenne vaut environ 1 V.",
    explain: "Le rapport cyclique `alpha = 0,2` signifie que le signal est au niveau haut pendant 20 % de la periode. La moyenne vaut donc `alpha * E`.",
    theory: "Pour un PWM 0/E, la moyenne est l'aire du rectangle haut divisee par la periode : `(E * alpha*T)/T = alpha*E`.",
    code: "```matlab\nE = 5;\nalpha = 0.2;\nymoy_theo = alpha * E;\n```",
    oral: "Le PWM est a 5 V pendant 20 % du temps, donc sa moyenne vaut 20 % de 5 V, soit 1 V."
  },
  {
    part: "III.1.a - PWM theorique",
    question: "Comment calculer la valeur efficace theorique du PWM ?",
    word: "Le Word donne une valeur efficace autour de 2,21 V ou 2,24 V selon les arrondis.",
    explain: "Pour le PWM ideal, le carre du signal vaut `E^2` pendant `alpha*T` et 0 le reste du temps. La moyenne du carre vaut donc `alpha*E^2`, puis on prend la racine : `E*sqrt(alpha)`.",
    theory: "La valeur efficace depend du carre du signal, donc elle ne vaut pas la moyenne. Elle est toujours positive.",
    code: "```matlab\nyeff_theo = E * sqrt(alpha);\n```",
    oral: "Pour la valeur efficace, je tiens compte du carre de la tension : on obtient `5*sqrt(0,2)`, environ 2,24 V."
  },
  {
    part: "III.1.a - Serie de Fourier du PWM",
    question: "Comment calculer la composante continue et les premieres harmoniques du PWM ?",
    word: "Le Word demande de calculer avec un tableur la composante continue, le fondamental et les harmoniques 2, 3 et 4.",
    explain: "La composante continue vaut `alpha*E`. L'amplitude de l'harmonique n depend de `sin(n*pi*alpha)`. Les harmoniques se trouvent aux frequences `n*F0` : 100 kHz, 200 kHz, 300 kHz, 400 kHz, etc.",
    theory: "Un signal PWM periodique peut etre decompose en serie de Fourier : une composante continue plus une somme de cosinus aux multiples de la frequence fondamentale.",
    code: "```text\nC = alpha * E\nA_n = (2E/(n*pi)) * abs(sin(n*pi*alpha))\nf_n = n * F0\n```",
    oral: "Le PWM n'est pas un sinus : son spectre contient une moyenne a 0 Hz et des harmoniques aux multiples de 100 kHz."
  },
  {
    part: "III.1.a - Spectre theorique du PWM",
    question: "Pourquoi representer le spectre jusqu'a 400 kHz ?",
    word: "Le Word demande de representer le spectre en amplitude jusqu'a 400 kHz.",
    explain: "Comme `F0 = 100 kHz`, afficher jusqu'a 400 kHz permet de voir la composante continue et les quatre premieres raies harmoniques : H1, H2, H3 et H4.",
    theory: "Une harmonique d'ordre n est situee a `n*F0`. Donc H4 est a `4*100 kHz = 400 kHz`.",
    code: "```matlab\naxis([0 400000 0 max(Y)])\n```",
    oral: "La limite a 400 kHz permet de se concentrer sur les premieres harmoniques du PWM."
  },
  {
    part: "III.1.a - Parseval theorique",
    question: "Comment utiliser Parseval pour determiner la puissance du PWM en se limitant a H4 ?",
    word: "Le Word indique qu'avec Parseval, on se limite a l'harmonique 4.",
    explain: "On additionne la contribution de la composante continue et des harmoniques gardees. La formule utilisee dans le code est `P = C^2 + 0,5*sum(A.^2)`. Si on se limite a H4, `A` contient seulement H1 a H4.",
    theory: "Le facteur 0,5 vient du fait que la moyenne de `cos^2` sur une periode vaut 1/2. La composante continue, elle, est constante, donc on garde `C^2`.",
    code: "```matlab\nP_H4 = C^2 + 0.5 * sum(A(1:4).^2);\nUeff_H4 = sqrt(P_H4);\n```",
    oral: "Parseval permet de calculer la puissance moyenne a partir du spectre. Plus je garde d'harmoniques, plus le resultat est precis."
  },
  {
    part: "III.1.b - PWM sous MATLAB",
    question: "Que doit faire le programme MATLAB pour le signal PWM importe ?",
    word: "Le Word repond que le programme charge `PWM.mat`, recupere le temps et la tension, puis calcule la valeur moyenne, la valeur efficace et le spectre avec la FFT.",
    explain: "Le programme reproduit sur la mesure ce qu'on a fait en theorie. Il part des donnees reelles, calcule les grandeurs temporelles, puis passe au domaine frequentiel pour lire les harmoniques.",
    theory: "C'est la difference entre modele et mesure : la theorie donne les valeurs ideales, MATLAB donne les valeurs issues de l'oscilloscope.",
    code: "```matlab\ndataFile = load('PWM.mat');\nt = data(:,1);\ny = data(:,2);\nymoy = (Te/T)*sum(y(1:M));\nyeff = sqrt((Te/T)*sum(y(1:M).^2));\nYfft = fft(y)/Ns;\n```",
    oral: "Le programme automatise toute l'analyse du PWM mesure : chargement, moyenne, efficace, spectre et harmoniques."
  },
  {
    part: "III.1.b - Comparaison theorie / mesure",
    question: "Comment comparer les resultats MATLAB avec la theorie ?",
    word: "Le Word dit que la moyenne theorique vaut 1 V et la valeur efficace environ 2,24 V, avec de petits ecarts dus a la mesure.",
    explain: "On compare les valeurs calculees sur le signal reel avec les formules ideales. Si les valeurs sont proches, le traitement est coherent. Les ecarts viennent du bruit, de l'oscilloscope, de l'arrondi, du niveau haut pas exactement a 5 V ou d'un rapport cyclique pas exactement a 0,2.",
    theory: "Une mesure reelle n'est jamais parfaitement ideale. Il faut donc expliquer les ecarts au lieu de les ignorer.",
    code: "```matlab\ndisp([ymoy_theo ymoy])\ndisp([yeff_theo yeff])\n```",
    oral: "Les resultats MATLAB sont proches de la theorie ; les differences sont normales car le signal mesure n'est pas parfaitement ideal."
  },
  {
    part: "III.1.b - Harmoniques avec maxk",
    question: "Comment retrouver la composante continue, le fondamental et les 14 premiers harmoniques ?",
    word: "Le Word demande d'utiliser eventuellement `maxk` pour retrouver les amplitudes principales.",
    explain: "La composante continue est `Y(1)`, car elle correspond a 0 Hz. Pour les pics, `maxk(Y(2:end),N)` cherche les N plus grandes amplitudes en excluant la composante continue. On ajoute ensuite 1 aux indices car on avait retire `Y(1)`.",
    theory: "Les harmoniques d'un PWM sont les raies du spectre aux multiples de la frequence fondamentale. `maxk` repere les plus grands pics, mais il faut savoir interpreter les frequences obtenues.",
    code: "```matlab\nC = Y(1);\n[A, indices] = maxk(Y(2:end), N);\nindices = indices + 1;\nfreqs = f(indices);\n```",
    oral: "J'exclus la composante continue, puis `maxk` me donne les plus grandes raies du spectre et leurs indices."
  },
  {
    part: "III.1.b - Tableau des harmoniques",
    question: "Pourquoi creer un tableau recapitulatif des harmoniques ?",
    word: "Le code cree un tableau avec `element`, `frequence` et `amplitude`.",
    explain: "Le tableau sert a presenter clairement les resultats : une ligne pour la composante continue, une ligne pour le fondamental, puis les harmoniques. C'est plus propre que des valeurs affichees en vrac.",
    theory: "Un tableau aide a relier chaque raie spectrale a son nom, sa frequence et son amplitude.",
    code: "```matlab\ntableau_harmoniques = table(element, frequence, amplitude);\ndisp(tableau_harmoniques)\n```",
    oral: "Je mets les resultats dans un tableau pour pouvoir lire facilement chaque composante du spectre."
  },
  {
    part: "III.1.b - Parseval sous MATLAB",
    question: "Comment appliquer Parseval dans le programme MATLAB ?",
    word: "Le Word demande d'appliquer le theoreme de Parseval pour determiner la puissance du signal.",
    explain: "Le code calcule `P_parseval = C^2 + 0.5*sum(A.^2)`. Ensuite il prend la racine pour obtenir `yeff_parseval`. Cette valeur peut etre comparee a `yeff`, la valeur efficace calculee dans le temps.",
    theory: "Parseval dit que l'energie ou la puissance moyenne d'un signal peut etre calculee soit dans le temps, soit a partir du spectre.",
    code: "```matlab\nP_parseval = C^2 + 0.5 * sum(A.^2);\nyeff_parseval = sqrt(P_parseval);\n```",
    oral: "Avec Parseval, je verifie que les composantes du spectre donnent une valeur efficace coherente avec le calcul temporel."
  },
  {
    part: "Conclusion de la partie 3",
    question: "Quelle conclusion donner sur l'etude du PWM ?",
    word: "Le Word conclut que les resultats sont coherents avec la theorie, que le spectre montre une composante continue et des harmoniques aux multiples de 100 kHz, et que les ecarts viennent du signal reel.",
    explain: "C'est une bonne conclusion, mais a l'oral il faut etre precis : dire ce qu'on a mesure, ce qu'on a calcule, ce qu'on observe sur le spectre, et pourquoi les valeurs ne sont pas exactement ideales.",
    theory: "La validation d'une mesure consiste a comparer les resultats experimentaux avec le modele theorique, puis a expliquer les ecarts.",
    code: "Les lignes de comparaison `disp([ymoy_theo ymoy])`, `disp([yeff_theo yeff])` et le tableau des harmoniques permettent d'appuyer cette conclusion.",
    oral: "L'etude MATLAB confirme le comportement attendu du PWM : une moyenne proche de 1 V, une valeur efficace proche de 2,24 V, et des harmoniques aux multiples de 100 kHz."
  }
];

const questions = [
  ["Pourquoi utilise-t-on load ?", "Pour importer dans MATLAB les donnees mesurees ou exportees depuis l'oscilloscope."],
  ["A quoi sert transpose ?", "A remettre les donnees dans le sens attendu pour separer facilement temps et tension."],
  ["Pourquoi utiliser table2array ?", "Parce que les calculs numeriques sont plus simples sur un tableau de nombres que sur une table MATLAB."],
  ["Pourquoi transformer en vecteurs colonnes ?", "Pour que t et y aient la meme orientation et que les operations logiques ou la FFT restent propres."],
  ["Pourquoi utiliser isfinite ?", "Pour supprimer les valeurs invalides comme NaN et Inf, qui fausseraient les calculs."],
  ["Que represente Ns ?", "Ns est le nombre d'echantillons du signal mesure."],
  ["Que represente Te ?", "Te est la periode d'echantillonnage, c'est le temps entre deux points de mesure."],
  ["Pourquoi fe = 1/Te ?", "Parce qu'une frequence est l'inverse d'une periode."],
  ["Pourquoi calculer M = round(T/Te) ?", "Pour connaitre le nombre d'echantillons contenus dans une periode du signal."],
  ["Pourquoi utiliser round ?", "Parce que les calculs flottants ne donnent pas toujours un entier exact."],
  ["Comment calcule-t-on la valeur moyenne ?", "On somme les points d'une periode et on multiplie par Te/T, ce qui approxime une integrale."],
  ["Pourquoi la moyenne du PWM vaut alpha*E ?", "Le signal vaut E pendant alpha fois la periode et 0 le reste du temps."],
  ["Comment calcule-t-on la valeur efficace ?", "On moyenne le carre du signal sur une periode, puis on prend la racine carree."],
  ["Pourquoi mettre y au carre pour yeff ?", "Parce que la valeur efficace est liee a la puissance moyenne du signal."],
  ["Que represente un spectre ?", "Il montre les frequences presentes dans le signal et leur amplitude ou puissance."],
  ["Pourquoi utiliser fft ?", "Pour passer du domaine temporel au domaine frequentiel."],
  ["Pourquoi diviser la FFT par Ns ?", "Pour normaliser les amplitudes afin qu'elles ne dependent pas du nombre d'echantillons."],
  ["Pourquoi garder seulement la moitie du spectre ?", "Pour un signal reel, les frequences positives et negatives sont symetriques."],
  ["Pourquoi multiplier par 2 les frequences positives ?", "Pour compenser la moitie negative que l'on supprime dans le spectre unilateral."],
  ["Pourquoi ne pas doubler Yfft(1) ?", "Yfft(1) est la composante continue a 0 Hz, elle n'a pas de symetrique negatif distinct."],
  ["Pourquoi utiliser abs ?", "La FFT donne des nombres complexes ; abs donne l'amplitude."],
  ["Que represente df ?", "df est le pas frequentiel, l'ecart entre deux cases du spectre."],
  ["Comment trouver le fondamental du sinus ?", "On cherche le plus grand pic du spectre avec max, puis on lit sa frequence dans f."],
  ["Pourquoi max renvoie aussi un indice ?", "L'indice permet de retrouver ou se trouve le maximum dans le tableau."],
  ["Pourquoi F0 = f(indice) ?", "Parce que l'indice seul n'est pas une frequence ; f donne la frequence associee."],
  ["Quelle difference entre fondamental et harmonique ?", "Le fondamental est la frequence de base ; les harmoniques sont ses multiples entiers."],
  ["Pourquoi le PWM a des harmoniques ?", "Parce qu'un signal rectangulaire n'est pas sinusoidal et se decompose en plusieurs frequences."],
  ["Que represente la composante continue ?", "C'est la partie a 0 Hz du spectre, egale a la valeur moyenne du signal."],
  ["Pourquoi utiliser maxk ?", "Pour recuperer automatiquement les N plus grandes amplitudes du spectre."],
  ["Pourquoi exclure Y(1) avant maxk ?", "Pour ne pas prendre la composante continue comme une harmonique."],
  ["Pourquoi trier les frequences apres maxk ?", "maxk trie par amplitude, alors que pour presenter des harmoniques on prefere l'ordre croissant des frequences."],
  ["A quoi sert fprintf ?", "A afficher des resultats formates et lisibles dans la console."],
  ["A quoi sert table ?", "A regrouper les noms, frequences et amplitudes dans un tableau clair."],
  ["A quoi sert Parseval ?", "A calculer ou verifier la puissance moyenne du signal a partir de son spectre."],
  ["Pourquoi le 0,5 dans Parseval ?", "Parce que la moyenne de cos² sur une periode vaut 1/2."],
  ["Pourquoi C² n'est pas multiplie par 0,5 ?", "La composante continue est constante, donc sa moyenne au carre vaut directement C²."],
  ["Pourquoi yeff_parseval peut differer de yeff ?", "Parce qu'on ne garde qu'un nombre limite d'harmoniques et que la mesure n'est pas ideale."],
  ["Pourquoi faire un lissage ?", "Pour reduire le bruit et mieux lire l'enveloppe d'un spectre mesure."],
  ["Pourquoi une boucle for pour le lissage ?", "Elle permet de calculer la moyenne locale pour chaque point du tableau."],
  ["Quel est le risque d'un lissage trop fort ?", "Il peut masquer des details et deformer les pics."],
  ["Pourquoi un seuil a -20 dB ?", "Pour definir une bande autour du signal principal en prenant les points jusqu'a 20 dB sous le maximum."],
  ["Le seuil -20 dB veut-il dire -20 dBm ?", "Non, il signifie Pmax moins 20 dB, donc un seuil relatif au maximum."],
  ["Pourquoi convertir les dBm en watts ?", "Parce que les dBm sont logarithmiques et ne s'additionnent pas directement."],
  ["Pourquoi 10.^((PdBm-30)/10) ?", "C'est la formule inverse de PdBm = 10*log10(PW) + 30."],
  ["A quoi sert la RBW ?", "Elle donne la largeur de resolution de la mesure et permet de calculer une densite spectrale en W/Hz."],
  ["Comment calcule-t-on la DSP ?", "On convertit la puissance en watts puis on divise par la RBW."],
  ["Comment calcule-t-on la bande occupee ?", "On trouve les frequences au-dessus du seuil, puis on fait fmax moins fmin."],
  ["Pourquoi utiliser find ?", "Pour recuperer les indices des points qui respectent une condition."],
  ["Difference entre puissance maximale et puissance totale ?", "La puissance maximale est un point du spectre ; la puissance totale est l'integrale sur une bande."],
  ["Comment interpreter une frequence centrale ?", "C'est la frequence autour de laquelle le canal ou le signal est centre."],
  ["Comment interpreter un pic de puissance ?", "C'est la frequence ou le niveau mesure est le plus eleve."],
  ["Que dire si les valeurs mesurees different de la theorie ?", "Les ecarts viennent du bruit, de l'oscilloscope, des arrondis et du fait que le signal reel n'est pas ideal."]
];

const quiz = [
  {
    q: "Que contient generalement une trace exportee depuis l'oscilloscope ?",
    options: ["Une colonne temps et une colonne tension", "Uniquement une frequence", "Uniquement une puissance en watts", "Un tableau de notes"],
    answer: 0,
    explain: "La trace contient des echantillons : chaque point associe un instant a une tension mesuree."
  },
  {
    q: "Pourquoi calcule-t-on Te = t(2) - t(1) ?",
    options: ["Pour connaitre le temps entre deux echantillons", "Pour supprimer le bruit", "Pour convertir des dBm en watts", "Pour afficher une grille"],
    answer: 0,
    explain: "Te est la periode d'echantillonnage. Elle permet ensuite de calculer fe = 1/Te."
  },
  {
    q: "Dans le spectre d'un sinus pur, que represente le plus grand pic ?",
    options: ["La frequence fondamentale", "La RBW", "La valeur moyenne du bruit", "La largeur de bande a -20 dB"],
    answer: 0,
    explain: "Un sinus ideal contient une seule frequence principale : son fondamental."
  },
  {
    q: "Pour un PWM ideal 0-5 V de rapport cyclique 0,2, la valeur moyenne theorique vaut :",
    options: ["1 V", "2,236 V", "5 V", "0,2 V"],
    answer: 0,
    explain: "ymoy = alpha * E = 0,2 * 5 = 1 V."
  },
  {
    q: "Pourquoi utilise-t-on y.^2 dans le calcul de la valeur efficace ?",
    options: ["Parce que la valeur efficace est liee a la moyenne du carre", "Pour convertir les Hz en secondes", "Pour trier les harmoniques", "Pour ouvrir une figure"],
    answer: 0,
    explain: "La valeur efficace est sqrt(moyenne(y²))."
  },
  {
    q: "Dans un spectre unilateral, pourquoi multiplie-t-on certaines composantes par 2 ?",
    options: ["Pour compenser la suppression des frequences negatives", "Pour doubler la frequence d'echantillonnage", "Pour creer du bruit", "Pour convertir en dBm"],
    answer: 0,
    explain: "Le spectre negatif d'un signal reel est symetrique. Quand on ne garde que le positif, on compense en doublant hors DC."
  },
  {
    q: "Que represente Y(1) dans le spectre construit par le script ?",
    options: ["La composante continue", "La quatorzieme harmonique", "La RBW", "Le seuil -20 dB"],
    answer: 0,
    explain: "La premiere case correspond a f = 0 Hz, donc a la composante continue."
  },
  {
    q: "Pourquoi convertit-on les dBm en watts pour calculer une puissance totale ?",
    options: ["Parce que les watts sont lineaires", "Parce que les dBm sont plus grands", "Parce que max ne marche pas en dBm", "Parce que la FFT l'impose toujours"],
    answer: 0,
    explain: "Les dBm sont logarithmiques. Pour sommer ou integrer, on repasse en watts."
  },
  {
    q: "Que signifie un seuil a -20 dB pour la bande occupee ?",
    options: ["Un seuil situe 20 dB sous le maximum", "Un seuil fixe a -20 dBm", "Une frequence de -20 Hz", "Une RBW de 20 Hz"],
    answer: 0,
    explain: "Le seuil est relatif : seuil = Pmax - 20 dB."
  },
  {
    q: "Que permet le theoreme de Parseval dans le script PWM ?",
    options: ["Verifier la puissance moyenne a partir du spectre", "Charger un fichier MAT", "Supprimer les NaN", "Changer le rapport cyclique"],
    answer: 0,
    explain: "Parseval relie la moyenne du carre dans le temps a la somme des contributions spectrales."
  }
];

const scriptSummary = document.querySelector("#script-summary");
const codeContainer = document.querySelector("#code-explanations");
const tabButtons = document.querySelectorAll(".tab-button");

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderScript(key) {
  const script = codeData[key];
  scriptSummary.innerHTML = `<h3>${script.title}</h3><p>${script.summary}</p>`;
  codeContainer.innerHTML = script.blocks
    .map(
      (block, index) => `
        <article class="code-card">
          <header><h3>${index + 1}. ${block.title}</h3></header>
          <pre><code>${escapeHtml(block.code)}</code></pre>
          <div class="code-explain">
            <div><strong>A quoi ca sert</strong><p>${block.role}</p></div>
            <div><strong>Pourquoi</strong><p>${block.why}</p></div>
            <div><strong>Resultat</strong><p>${block.output}</p></div>
            <div><strong>Si on supprime</strong><p>${block.removed}</p></div>
            <div><strong>Phrase orale</strong><p>${block.oral}</p></div>
          </div>
        </article>
      `
    )
    .join("");
}

function renderWordCode(value) {
  const match = value.match(/^```(?:\w+|text)?\n([\s\S]*?)\n```$/);
  if (!match) return `<p>${value}</p>`;
  return `<pre class="word-code"><code>${escapeHtml(match[1])}</code></pre>`;
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderScript(button.dataset.script);
  });
});

renderScript("oscillo");

const wordQuestionList = document.querySelector("#word-question-list");
wordQuestionList.innerHTML = wordQuestions
  .map(
    (item, index) => `
      <article class="word-question-card">
        <div class="word-question-top">
          <span>${index + 1}</span>
          <div>
            <p>${item.part}</p>
            <h3>${item.question}</h3>
          </div>
        </div>
        <div class="word-question-body">
          <section>
            <strong>Reponse du Word</strong>
            <p>${item.word}</p>
          </section>
          <section>
            <strong>Explication claire</strong>
            <p>${item.explain}</p>
          </section>
          <section>
            <strong>Theorie a connaitre</strong>
            <p>${item.theory}</p>
          </section>
          <section>
            <strong>Lien avec le code</strong>
            ${renderWordCode(item.code)}
          </section>
          <section class="oral-line">
            <strong>Phrase orale</strong>
            <p>${item.oral}</p>
          </section>
        </div>
      </article>
    `
  )
  .join("");

const qaList = document.querySelector("#qa-list");
qaList.innerHTML = questions
  .map(
    ([q, a], index) => `
      <article class="qa-item">
        <button class="qa-question" type="button">
          <span>${index + 1}. ${q}</span>
          <span>Voir</span>
        </button>
        <div class="qa-answer">${a}</div>
      </article>
    `
  )
  .join("");

qaList.addEventListener("click", (event) => {
  const button = event.target.closest(".qa-question");
  if (!button) return;
  const item = button.closest(".qa-item");
  item.classList.toggle("open");
  button.querySelector("span:last-child").textContent = item.classList.contains("open") ? "Masquer" : "Voir";
});

let quizIndex = 0;
let score = 0;
let answered = false;
const progress = document.querySelector("#quiz-progress");
const questionEl = document.querySelector("#quiz-question");
const optionsEl = document.querySelector("#quiz-options");
const feedbackEl = document.querySelector("#quiz-feedback");
const scoreEl = document.querySelector("#quiz-score");
const nextBtn = document.querySelector("#next-question");
const restartBtn = document.querySelector("#restart-quiz");

function renderQuiz() {
  const item = quiz[quizIndex];
  answered = false;
  progress.textContent = `Question ${quizIndex + 1} / ${quiz.length}`;
  questionEl.textContent = item.q;
  feedbackEl.textContent = "";
  scoreEl.textContent = "";
  nextBtn.disabled = true;
  optionsEl.innerHTML = item.options
    .map((option, index) => `<button class="quiz-option" type="button" data-index="${index}">${option}</button>`)
    .join("");
}

optionsEl.addEventListener("click", (event) => {
  const button = event.target.closest(".quiz-option");
  if (!button || answered) return;
  answered = true;
  const selected = Number(button.dataset.index);
  const item = quiz[quizIndex];
  document.querySelectorAll(".quiz-option").forEach((option) => {
    const isCorrect = Number(option.dataset.index) === item.answer;
    option.classList.toggle("correct", isCorrect);
    option.classList.toggle("wrong", Number(option.dataset.index) === selected && !isCorrect);
  });
  if (selected === item.answer) {
    score += 1;
    feedbackEl.innerHTML = `<strong>Correct.</strong> ${item.explain}`;
  } else {
    feedbackEl.innerHTML = `<strong>Pas exactement.</strong> ${item.explain}`;
  }
  nextBtn.disabled = false;
});

nextBtn.addEventListener("click", () => {
  if (quizIndex < quiz.length - 1) {
    quizIndex += 1;
    renderQuiz();
  } else {
    progress.textContent = "Quiz termine";
    questionEl.textContent = "Score final";
    optionsEl.innerHTML = "";
    feedbackEl.textContent = "Relis les questions ratees, surtout celles sur FFT, Parseval et dBm/Watt.";
    scoreEl.textContent = `${score} / ${quiz.length}`;
    nextBtn.disabled = true;
  }
});

restartBtn.addEventListener("click", () => {
  quizIndex = 0;
  score = 0;
  renderQuiz();
});

renderQuiz();

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

const navAnchors = [...document.querySelectorAll(".nav-links a")];
const sections = navAnchors
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = `#${entry.target.id}`;
      navAnchors.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === id));
    });
  },
  { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
);

sections.forEach((section) => observer.observe(section));

const backTop = document.querySelector(".back-top");
window.addEventListener("scroll", () => {
  backTop.classList.toggle("visible", window.scrollY > 700);
});

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
