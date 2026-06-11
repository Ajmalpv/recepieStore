# RecepieStore

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 18.2.21.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.


-Modules:are used to group components,not stand alone components they are part of modules.we can lazy load modules in application.
    -lazy loading-loading the contents of web page whenver it requires .it is used to reduce initial website loading time
    -Generate module in angular with routing feature - ng g m module-name --routing
        -above command create a folder with 2 files:
            -routing module.ts: file used to set up path/routes for the components inisde the module.
            -module.ts file :used to import common packages need fr components inisde the module
          -Generating component inside the module:ng g c module-name/component_name  ---no-standlone  
     -lazy load a module in angular:define lazy load steps inisde app.routes.ts(root routing) file, use the following command
            {
                path:'module-path',loadchildren:()=>import('module-path').then(m=>m.module_name)
            }     
-Route Guard in Angular:used to protect route from un-authorized access.it controls navigation to a route based on whether the user is authenicated or not.

    -Different types of Guards in angular
        -CanActivate:it hepls in determing whenther a route can be activated or not based on a condition
        - to add guard in angular:ng g g guards-folder/guard_name
