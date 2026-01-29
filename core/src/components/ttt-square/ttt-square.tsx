import { Component, Host, h, Prop, Event, EventEmitter } from '@stencil/core';

@Component({
    tag: 'ttt-square',
    styleUrl: 'ttt-square.scss',
    shadow: true,
})
export class TttSquare {
    /**
     * Value to display in the square (X, O, or empty)
     */
    @Prop() value: 'X' | 'O' | string;

    /**
     * If the square is disabled (game over or already clicked)
     */
    @Prop() disabled: boolean = false;

    /**
     * Emitted when the square is clicked
     */
    @Event() cellClick: EventEmitter<void>;

    render() {
        return (
            <Host>
                <button
                    class={{
                        'square': true,
                        'is-x': this.value === 'X',
                        'is-o': this.value === 'O',
                        'empty': !this.value,
                    }}
                    disabled={this.disabled || !!this.value}
                    onClick={() => this.cellClick.emit()}
                >
                    {this.value === 'X' && (
                        <span class="symbol-x">
                            <svg viewBox="0 0 100 100">
                                <line x1="20" y1="20" x2="80" y2="80" stroke="currentColor" stroke-width="12" stroke-linecap="round" />
                                <line x1="80" y1="20" x2="20" y2="80" stroke="currentColor" stroke-width="12" stroke-linecap="round" />
                            </svg>
                        </span>
                    )}
                    {this.value === 'O' && (
                        <span class="symbol-o">
                            <svg viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" stroke-width="12" />
                            </svg>
                        </span>
                    )}
                </button>
            </Host>
        );
    }
}
