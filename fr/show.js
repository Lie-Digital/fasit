// Laget av sprak/bygg.js. Ikke rediger her.
// Tekstene til showet på TV-en
const TILTALT = ['vol du dernier morceau', '« j’arrive » envoyé depuis le canapé', 'rire de méchant aggravé', 'avoir raison sans preuve', 'réponse aux questions des autres', 'port illégal du bonnet à l’intérieur', 'vente de la montre de papi', 'vol de télécommande', 'paroles fausses chantées avec conviction', 'recherche en ligne sous la table', 'tentative de copie', 'rire avant la fin de la blague', 'occupation du meilleur fauteuil', 'abus du mot « en fait »', 'accusation injuste contre le chien', 'contrebande de chips', 'victoire l’an dernier', 'oubli de tous les anniversaires', 'ronflement volontaire', 'pop-corn carbonisé', 'dix minutes à photographier son assiette', '« facile » dit avant la question', 'stationnement sur deux places à la fois', 'danse clandestine', 'partage de secrets avec le chat', 'introduction d’un ukulélé', '« encore cinq minutes »', 'révélation de la fin du film', '« ok » en réponse à de longs messages', 'CV très embelli', 'manipulation du thermostat', 'mémoire étrangement bonne'];

// Avisoverskrifter midt i kvelden. {v} leder, {t} er sist, {d} er forskjellen
const AVIS = {
  stort: ['{v} écrase tout', '{t} exige un autre juge', 'C’est la crise pour {t}', '{v} aurait révisé en cachette'],
  jevnt: ['Guerre des nerfs au tribunal', '{v} mène d’un cheveu', 'Personne n’ose aller aux toilettes', '{t} talonne {v}'],
  likt: ['Égalité ! Le juge transpire', 'Toujours personne n’a raison', 'Le tribunal est très divisé'],
};
const NOTIS = ['Des témoins affirment avoir entendu chuchoter. Personne n’a voulu être photographié.', 'Le marteau tient bon, selon le service technique.', 'Un paquet de chips est porté disparu.', 'Selon les experts, la chance et l’entêtement décideront de la finale.', 'Le juge refuse de commenter sa propre coiffure.', 'Une veste a été retrouvée. Son propriétaire n’ose pas se manifester.', 'Météo intérieure : chaleur, risque d’objections.'];

// Hendelser mellom sakene. hva: 'side' eller 'sp' = verten velger hvem, 'auto' = skjer av seg selv
const HENDELSER = [
  { t: 'Descente de police !', x: 'Tout le monde pose son téléphone sur la table, maintenant. Le dernier perd un point.', hva: 'sp', p: -1 },
  { t: 'Circonstances aggravantes', x: 'La prochaine affaire compte double pour tout le monde.', hva: 'dobbel' },
  { t: 'Arrangement', x: 'Le tribunal a pitié du dernier au score et lui donne deux points.', hva: 'auto', p: 2 },
  { t: 'Corruption', x: 'Vous avez 20 secondes pour flatter le juge. Le meilleur gagne un point.', hva: 'sp', p: 1 },
  { t: 'Duel de regards', x: 'Choisissez une personne ‹dans chaque équipe|de chaque côté de la table›. La première qui cligne des yeux perd. La victoire vaut deux points.', hva: 'side', p: 2 },
  { t: 'Dénonciation anonyme', x: 'Le tribunal a reçu un tuyau. Mettez-vous d’accord sur qui a le plus triché ce soir. Cette personne perd un point.', hva: 'sp', p: -1 },
  { t: 'Fausse alerte', x: 'Tout le monde se lève, fait un tour sur soi-même et se rassoit. Le dernier passe la prochaine affaire en cellule.', hva: 'arrest' },
  { t: 'Protection des témoins', x: 'Tout le monde change de place en dix secondes. ‹La première équipe assise|La première personne assise› gagne un point.', hva: 'side', p: 1 },
  { t: 'Le tribunal demande de la musique', x: 'La première personne qui chante une chanson avec le mot « droit » ou « amour » gagne deux points.', hva: 'sp', p: 2 },
  { t: 'Preuve photo', x: 'Tout le monde prend l’air le plus innocent. Le moins crédible perd un point.', hva: 'sp', p: -1 },
  { t: 'Silence dans la salle', x: 'La première personne qui parle après le coup de marteau perd un point.', hva: 'sp', p: -1 },
  { t: 'Applaudimètre', x: '‹Chaque équipe|Chacun› s’acclame pendant cinq secondes. La plus bruyante acclamation vaut un point.', hva: 'side', p: 1 },
];
