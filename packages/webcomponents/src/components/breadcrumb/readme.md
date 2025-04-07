## Propriedades

| Propriedade | Atributo    | Descrição                                                                                                                 | Tipo                         | Valor padrão                          |
| ----------- | ----------- | ------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | ------------------------------------- |
| `crumbs`    | `crumbs`    | Define o array de objetos que receberá os nomes e links do breadcrumb. Define valor padrão do breadcrumb 'defaultCrumbs'. | `BreadcrumbItem[] \| string` | ---                                   |
| `customId`  | `custom-id` | Identificador único. Caso não seja fornecido, um ID gerado automaticamente será usado.                                    | `string`                     | ```br-breadcrumb-${breadcrumbId++}``` |
| `homeUrl`   | `home-url`  | URL para home. Caso não seja fornecido, o valor padrão será /.                                                            | `string`                     | `'/'`                                 |






## Exemplos
```html
<div class="d-flex flex-wrap justify-content-evenly mt-5 p-4">
  <br-breadcrumb
    crumbs='[
      { "label": "Página Ancestral 01", "target": "_self", "url": "/pagina-01" },
      { "label": "Página Ancestral 02", "target": "_self", "url": "/pagina-02" },
      { "label": "Página Ancestral 03", "target": "_self", "url": "/pagina-03" },
      { "label": "Página Ancestral 04", "target": "_self", "url": "/pagina-04" },
      { "label": "Página Atual", "active": true }
    ]'
    home-url="/dashboard"
  >
  </br-breadcrumb>
</div>
```
```html
<div class="d-flex flex-wrap justify-content-evenly mt-5 p-4">
  <div style="width: 250px">
    <br-breadcrumb
      crumbs='[
      { "label": "Página Ancestral 01", "target": "_self", "url": "/pagina-01" },
      { "label": "Página Ancestral 02 com Texto Grande", "target": "_self", "url": "/pagina-02" },
      { "label": "Página Ancestral 03", "target": "_self", "url": "/pagina-03" },
      { "label": "Página Atual", "active": true }
    ]'
      home-url="/dashboard"
    >
    </br-breadcrumb>
  </div>
</div>
```
```html
<div class="d-flex flex-wrap justify-content-evenly mt-5 p-4">
  <div style="width: 570px">
    <br-breadcrumb
      crumbs='[
        { "label": "Página Ancestral 01", "target": "_self", "url": "/pagina-01" },
        { "label": "Página Ancestral 02 com Texto Grande", "target": "_self", "url": "/pagina-02" },
        { "label": "Página Ancestral 03", "target": "_self", "url": "/pagina-03" },
        { "label": "Página Ancestral 04", "target": "_self", "url": "/pagina-04" },
        { "label": "Página Ancestral 05 com texto grande", "target": "_self", "url": "/pagina-05" },
        { "label": "Página Atual", "active": true }
      ]'
      home-url="/dashboard"
    >
    </br-breadcrumb>
  </div>
</div>
```
## Dependências

### Depende de

- [br-button](../button)
- [br-icon](../icon)
- [br-list](../list)
- [br-item](../item)

### Gráfico
```mermaid
graph TD;
  br-breadcrumb --Depende---> br-button
  click br-button "src/components/button" "Link para a documentação do componente button"
  class br-button depComponent
  br-breadcrumb --Depende---> br-icon
  click br-icon "src/components/icon" "Link para a documentação do componente icon"
  class br-icon depComponent
  br-breadcrumb --Depende---> br-list
  click br-list "src/components/list" "Link para a documentação do componente list"
  class br-list depComponent
  br-breadcrumb --Depende---> br-item
  click br-item "src/components/item" "Link para a documentação do componente item"
  class br-item depComponent
  class br-breadcrumb mainComponent
```

---
## Guia de Migração de Web Components de 1.x (em Vue) para 2.x (em Stencil)

Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit molestiae eaque nemo dolor adipisci eius quae, rem, tempore neque est veritatis maxime, iusto nostrum ab! Quo at deleniti atque voluptate!