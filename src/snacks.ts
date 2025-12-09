const snacks: string[] = ['Popcorn', 'Pretzels', 'Gummy Bears', 'Chocolate', 'Chips'];

export function printSnacks(): void {
    console.log('My Snack List:');
    for (const snack of snacks) {
        console.log(snack);
    }
}

printSnacks();
