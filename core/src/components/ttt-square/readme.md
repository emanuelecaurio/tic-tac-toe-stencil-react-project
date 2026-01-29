# ttt-square



<!-- Auto Generated Below -->


## Properties

| Property   | Attribute  | Description                                              | Type      | Default     |
| ---------- | ---------- | -------------------------------------------------------- | --------- | ----------- |
| `disabled` | `disabled` | If the square is disabled (game over or already clicked) | `boolean` | `false`     |
| `value`    | `value`    | Value to display in the square (X, O, or empty)          | `string`  | `undefined` |


## Events

| Event       | Description                        | Type                |
| ----------- | ---------------------------------- | ------------------- |
| `cellClick` | Emitted when the square is clicked | `CustomEvent<void>` |


## Dependencies

### Used by

 - [ttt-board](../ttt-board)

### Graph
```mermaid
graph TD;
  ttt-board --> ttt-square
  style ttt-square fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
