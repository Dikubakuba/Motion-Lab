import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

interface Lesson {
  title: string;
  summary: string;
  explanation: string;
  code: string;
}

interface Course {
  name: string;
  shortName: string;
  color: string;
  intro: string;
  lessons: Lesson[];
}

@Component({
  selector: 'app-cours',
  templateUrl: './cours.component.html',
  styleUrl: './cours.component.css',
})
export class CoursComponent implements OnInit, OnDestroy {
  readonly courseKeys = ['html', 'css', 'javascript', 'typescript', 'angular'];
  readonly courses: Record<string, Course> = {
    html: {
      name: 'HTML', shortName: 'HTML', color: '#e88753',
      intro: 'Construis des pages solides avec les balises qui donnent du sens au contenu.',
      lessons: [
        { title: 'La structure d’une page', summary: 'Le squelette d’un document web', explanation: 'Une page HTML commence par un document déclaré, puis sépare les informations de la page de son contenu visible.', code: '<!doctype html>\n<html lang="fr">\n  <head>\n    <meta charset="utf-8">\n    <title>Ma page</title>\n  </head>\n  <body>\n    <h1>Bonjour le web</h1>\n  </body>\n</html>' },
        { title: 'Les balises sémantiques', summary: 'Choisir des éléments explicites', explanation: 'Les éléments comme header, nav, main et footer décrivent le rôle de chaque zone et rendent la page plus facile à parcourir.', code: '<header>\n  <a href="/">Mon site</a>\n</header>\n<main>\n  <article>\n    <h1>Mon premier article</h1>\n    <p>Un contenu organisé.</p>\n  </article>\n</main>\n<footer>© 2026</footer>' },
        { title: 'Liens et images', summary: 'Relier des pages et illustrer', explanation: 'Un lien utilise href pour sa destination. Une image informative a besoin d’un texte alternatif qui explique ce qu’elle montre.', code: '<a href="/formations">Voir les formations</a>\n\n<img\n  src="paysage.jpg"\n  alt="Montagnes au lever du soleil"\n>' },
        { title: 'Créer un formulaire', summary: 'Recueillir des informations', explanation: 'Associe chaque champ à un label. Le type du champ et les attributs de validation aident les personnes et le navigateur.', code: '<form>\n  <label for="email">Adresse e-mail</label>\n  <input id="email" type="email" required>\n  <button type="submit">Envoyer</button>\n</form>' },
      ],
    },
    css: {
      name: 'CSS', shortName: 'CSS', color: '#708ce3',
      intro: 'Mets en forme tes pages et crée des interfaces qui s’adaptent à tous les écrans.',
      lessons: [
        { title: 'Sélecteurs et règles', summary: 'Cibler les éléments à styliser', explanation: 'Une règle CSS associe un sélecteur à des déclarations. Les classes permettent de réutiliser un style sur plusieurs éléments.', code: '.carte {\n  color: #20251f;\n  background: white;\n  border-radius: 16px;\n}' },
        { title: 'Le modèle de boîte', summary: 'Comprendre taille et espacement', explanation: 'Chaque élément forme une boîte : contenu, padding, bordure et marge. Avec border-box, la largeur inclut le padding et la bordure.', code: '* {\n  box-sizing: border-box;\n}\n\n.carte {\n  width: 320px;\n  padding: 24px;\n  margin: 16px;\n}' },
        { title: 'Flexbox et Grid', summary: 'Organiser une mise en page', explanation: 'Flexbox aligne des éléments sur un axe. Grid organise des éléments sur des lignes et des colonnes.', code: '.navigation {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n\n.grille {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}' },
        { title: 'Animations CSS', summary: 'Donner vie aux interfaces', explanation: 'Décris les étapes d’un mouvement avec keyframes, puis règle sa durée, sa courbe et son nombre de répétitions.', code: '@keyframes apparition {\n  from { opacity: 0; transform: translateY(12px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n.carte {\n  animation: apparition 500ms ease-out both;\n}' },
      ],
    },
    javascript: {
      name: 'JavaScript', shortName: 'JS', color: '#b69a3c',
      intro: 'Ajoute des interactions et des comportements dynamiques à tes pages web.',
      lessons: [
        { title: 'Variables et valeurs', summary: 'Mémoriser des informations', explanation: 'Utilise const par défaut et let quand une valeur doit changer. JavaScript reconnaît notamment le texte, les nombres et les booléens.', code: 'const prenom = "Amina";\nlet points = 0;\nconst estConnectee = true;\n\npoints += 10;\nconsole.log(prenom, points);' },
        { title: 'Conditions', summary: 'Choisir selon une situation', explanation: 'Une condition exécute un bloc seulement lorsque son expression est vraie. Les comparaisons strictes évitent les conversions inattendues.', code: 'const heure = 14;\n\nif (heure < 12) {\n  console.log("Bonjour");\n} else {\n  console.log("Bon après-midi");\n}' },
        { title: 'Fonctions', summary: 'Réutiliser une action', explanation: 'Une fonction regroupe une action. Elle peut recevoir des paramètres et renvoyer un résultat.', code: 'function saluer(nom) {\n  return `Bonjour ${nom} !`;\n}\n\nconsole.log(saluer("Amina"));' },
        { title: 'Événements', summary: 'Réagir aux actions', explanation: 'Un gestionnaire d’événement lance du code en réponse à une action, comme un clic. Dans Angular, les événements se déclarent directement dans le template.', code: 'const bouton = document.querySelector("button");\n\nbouton.addEventListener("click", () => {\n  console.log("Bouton activé");\n});' },
      ],
    },
    typescript: {
      name: 'TypeScript', shortName: 'TS', color: '#5674c8',
      intro: 'Ajoute des types à JavaScript pour mieux décrire et vérifier ton code.',
      lessons: [
        { title: 'Types de base', summary: 'Décrire les valeurs attendues', explanation: 'Les annotations indiquent le type d’une variable et permettent de repérer des erreurs avant l’exécution.', code: 'const prenom: string = "Amina";\nlet points: number = 0;\nconst actif: boolean = true;' },
        { title: 'Objets et interfaces', summary: 'Décrire une structure', explanation: 'Une interface nomme la forme attendue d’un objet. Tu peux ensuite la réutiliser dans plusieurs fonctions.', code: 'interface Utilisateur {\n  nom: string;\n  email: string;\n  actif: boolean;\n}\n\nconst membre: Utilisateur = {\n  nom: "Amina",\n  email: "amina@example.com",\n  actif: true,\n};' },
        { title: 'Unions et types précis', summary: 'Limiter les valeurs possibles', explanation: 'Un type union accepte une valeur parmi plusieurs possibilités et aide à traiter chaque cas explicitement.', code: "type Etat = 'en-cours' | 'termine' | 'en-pause';\n\nfunction afficherEtat(etat: Etat): string {\n  return `État : ${etat}`;\n}" },
        { title: 'Fonctions typées', summary: 'Préciser entrées et résultats', explanation: 'Les paramètres et la valeur de retour forment un contrat clair pour la fonction.', code: 'function additionner(a: number, b: number): number {\n  return a + b;\n}\n\nconst total = additionner(4, 6);' },
      ],
    },
    angular: {
      name: 'Angular', shortName: 'Ng', color: '#c75a65',
      intro: 'Organise une application web avec des composants, des templates et le routage.',
      lessons: [
        { title: 'Les composants', summary: 'Construire des blocs d’interface', explanation: 'Un composant Angular associe une classe TypeScript, un template et des styles pour créer une partie réutilisable de la page.', code: '@Component({\n  selector: "app-bienvenue",\n  template: "<h1>Bonjour {{ nom }}</h1>",\n})\nexport class BienvenueComponent {\n  nom = "Amina";\n}' },
        { title: 'Liaison de données', summary: 'Relier classe et template', explanation: 'Interpolation affiche une valeur. Les liaisons de propriété et d’événement connectent l’interface aux actions du composant.', code: '<h1>{{ titre }}</h1>\n<button [disabled]="enChargement"\n        (click)="enregistrer()">\n  Enregistrer\n</button>' },
        { title: 'Directives et listes', summary: 'Afficher du contenu dynamique', explanation: 'Les directives contrôlent la structure et le comportement du template. Les blocs @if et @for rendent le contenu conditionnel et répétitif.', code: '@if (utilisateurs.length > 0) {\n  @for (utilisateur of utilisateurs; track utilisateur.id) {\n    <p>{{ utilisateur.nom }}</p>\n  }\n}' },
        { title: 'Routes et pages', summary: 'Naviguer dans l’application', explanation: 'Le routeur associe une URL à un composant et permet de passer d’une page à l’autre sans recharger tout le site.', code: 'const routes: Routes = [\n  { path: "accueil", component: AccueilComponent },\n  { path: "cours", component: CoursComponent },\n];' },
      ],
    },
  };

  course: Course = this.courses['html'];
  technology = 'html';
  currentLesson = 0;
  completed: number[] = [];
  private routeSubscription?: Subscription;

  constructor(private readonly route: ActivatedRoute, private readonly router: Router) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      const key = params.get('technologie')?.toLowerCase() ?? 'html';
      if (!this.courses[key]) {
        void this.router.navigate(['/apprendre', 'html'], { replaceUrl: true });
        return;
      }
      this.technology = key;
      this.course = this.courses[key];
      this.currentLesson = 0;
      this.readProgress();
    });
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
  }

  get lesson(): Lesson { return this.course.lessons[this.currentLesson]; }
  get progress(): number { return (this.completed.length / this.course.lessons.length) * 100; }

  selectLesson(index: number): void { this.currentLesson = index; }

  toggleComplete(): void {
    this.completed = this.completed.includes(this.currentLesson)
      ? this.completed.filter((index) => index !== this.currentLesson)
      : [...this.completed, this.currentLesson];
    try {
      localStorage.setItem(`motionLabProgress-${this.technology}`, JSON.stringify(this.completed));
    } catch {
      // The lesson remains usable when browser storage is unavailable.
    }
  }

  private readProgress(): void {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(`motionLabProgress-${this.technology}`) ?? '[]');
      this.completed = Array.isArray(saved)
        ? saved.filter((index): index is number => Number.isInteger(index) && index >= 0 && index < this.course.lessons.length)
        : [];
    } catch {
      this.completed = [];
    }
  }
}
