import '@testing-library/jest-dom';
import {fireEvent, render, screen} from "@testing-library/vue";
import { test, expect } from "vitest";
import MainComponents from "./MainComponents.vue";
import "@testing-library/jest-dom/vitest";

test('renders the name', () => {
    render(MainComponents, {
        props: { name: "Toma" }
    })

    expect(screen.getByText(/toma/i)).toBeInTheDocument()



})

test ('increments counter click ',async ()=>{
       render(MainComponents, {
           props:{name:"Toma"}
       })

    const resultHolder=screen.getByTestId("totalCount")
    const button = screen.getByTestId("incrementCounter")

    expect(resultHolder.textContent).toContain("Clicked 0");

    await fireEvent.click(button);
    expect(resultHolder.textContent).toContain("Clicked 1");


})

test('decrements counter on click', async (): Promise<void> => {
    render(MainComponents, {
        props: { name: "Toma" },
    })


    const button = screen.getByTestId("decrementCounter")
    const resultHolder=screen.getByTestId("incrementCounter")

    expect(resultHolder.textContent).toContain("Clicked 0");

    await fireEvent.click(button);
    expect(resultHolder.textContent).toContain("Clicked -1");
})