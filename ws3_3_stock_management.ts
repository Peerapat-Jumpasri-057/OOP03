let stock: number[] = [15, 8, 20, 5, 30, 4, 3, 7, 30, 20];
function getRestockList(inventory: number[]): number[] {
    const restockList: number[] =[];
    for (let i = 0; i < inventory.length; i++) {
        if (inventory[i] < 10) {
            restockList.push(inventory[i]);
        }
    }
    return restockList;
}
const restock: number[]=getRestockList(stock);
console.log(`สิ้นที่ตี่ต้องสั่งเพิ่มคงเหลือ : ${restock}`);