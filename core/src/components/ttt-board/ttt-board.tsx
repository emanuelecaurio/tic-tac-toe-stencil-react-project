import { Component, Host, h, Prop, Event, EventEmitter } from '@stencil/core';

@Component({
    tag: 'ttt-board',
    styleUrl: 'ttt-board.scss',
    shadow: true,
})
export class TttBoard {
    /**
     * Current state of the squares [0-8]
     */
    @Prop() squares: string[] = Array(9).fill(null);

    /**
     * If the board is disabled
     */
    @Prop() disabled: boolean = false;

    /**
     * Winner indices to highlight
     */
    @Prop() winningLine: number[] = [];

    /**
     * Emitted when a square is clicked
     */
    @Event() squareClick: EventEmitter<number>;

    render() {
        return (
            <Host>
                <div class="board-grid">
                    {this.squares.map((value, index) => (
                        <ttt-square
                            value={value}
                            disabled={this.disabled}
                            class={{ 'winning': this.winningLine.includes(index) }}
                            onCellClick={(e: any) => {
                                e.stopPropagation();
                                this.squareClick.emit(index);
                            }}
                        ></ttt-square>
                    ))}
                </div>
            </Host>
        );
    }
}
