# GestionProduitsV1

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.1.6.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
# angular11-app-products-model1



# CREATION D'UNE APP QUI PERMET DE GERER LES PRODUITS
# 
# Partie Backend: Json-server--> server nodeJS presente dans notre app qui permet de gérer la partie BE    
# Bases fondamentales de Angular
# Reactives Forms
# Comment décomposer un composant
# Communication entre composant
# Lancer l'app avec la comande npm start (cela permettra de lancer les 2 server <server db-json et server front-end >)
# 
# Création du projet: ng new web-cat-app --no-standalone
# 
# Libreries utilisées:
# 1- json-server (server node js)    --> npm install --save json-server
# 2- concurrently (permet de demarrer le server db au meme moment que le server angular) -->   npm install --save concurrently 
# 3- bootstrap  --> npm install --save bootstrap
# 4- font-awesome (pour icone)       --> npm install --save font-awesome
# 5- jquery (pour la page template)  --> npm install --save jquery
# 6- Ajouter bootstrap,jquery,font-awesome dans le scripts et le style de angular.json
# 
# Créer le fichier db.json qui représentera notre base de données
# Configurer le script start dans package.json: "start": "concurrently \"ng serve\" \"json-server --watch db.json\""
# Pour lancer l'app utiliser npm start
#
