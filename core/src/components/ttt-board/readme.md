# ttt-board



<!-- Auto Generated Below -->


## Properties

| Property      | Attribute  | Description                        | Type       | Default               |
| ------------- | ---------- | ---------------------------------- | ---------- | --------------------- |
| `disabled`    | `disabled` | If the board is disabled           | `boolean`  | `false`               |
| `squares`     | --         | Current state of the squares [0-8] | `string[]` | `Array(9).fill(null)` |
| `winningLine` | --         | Winner indices to highlight        | `number[]` | `[]`                  |


## Events

| Event         | Description                      | Type                  |
| ------------- | -------------------------------- | --------------------- |
| `squareClick` | Emitted when a square is clicked | `CustomEvent<number>` |


## Dependencies

### Depends on

- [ttt-square](../ttt-square)

### Graph
```mermaid
graph TD;
  ttt-board --> ttt-square
  style ttt-board fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
