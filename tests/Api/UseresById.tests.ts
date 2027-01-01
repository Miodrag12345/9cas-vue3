import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/vue";
import { test, expect, vi } from "vitest";
import axios from "axios";
import UserComponent from "@/components/UserComponent.vue";

vi.mock("axios");

const apiResponseMocked = {
    data: {
        id: 1,
        firstName: "Emily",
        lastName: "Johnson",
        maidenName: "Smith",
        age: 29,
        gender: "female",
        email: "emily.johnson@https://dummyjson.com",
        phone: "+81 965-431-3024",
        username: "emilys",
        password: "emilyspass",
        birthDate: "1996-5-30",
        image: "https://dummyjson.com",
        bloodGroup: "O-",
        height: 193.24,
        weight: 63.16,
        eyeColor: "Green",
        hair: {
            color: "Brown",
            type: "Curly"
        },
        ip: "42.48.100.32",
        address: {
            address: "626 Main Street",
            city: "Phoenix",
            state: "Mississippi",
            stateCode: "MS",
            postalCode: "29112",
            coordinates: {
                lat: -77.16213,
                lng: -92.084824
            },
            country: "United States"
        },
        macAddress: "47:fa:41:18:ec:eb",
        university: "University of Wisconsin--Madison",
        bank: {
            cardExpire: "03/26",
            cardNumber: "9289760655481815",
            cardType: "Elo",
            currency: "CNY",
            iban: "YPUXISOBI7TTHPK2BR3HAIXL"
        },
        company: {
            department: "Engineering",
            name: "Dooley, Kozey and Cronin",
            title: "Sales Manager",
            address: {
                address: "263 Tenth Street",
                city: "San Francisco",
                state: "Wisconsin",
                stateCode: "WI",
                postalCode: "37657",
                coordinates: {
                    lat: 71.814525,
                    lng: -161.150263
                },
                country: "United States"
            }
        },
        ein: "977-175",
        ssn: "900-590-289",
        userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/96.0.4664.93 Safari/537.36",
        crypto: {
            coin: "Bitcoin",
            wallet: "0xb9fc2fe63b2a6c003f1c324c3bfa53259162181a",
            network: "Ethereum (ERC20)"
        },
        role: "admin"
    }
};

test("test call dumyyjson users 1", async () => {
    const mockedAxios = axios as jest.Mocked<typeof axios>
    mockedAxios.get.mockResolvedValue({data:apiResponseMocked});

    render(UserComponent);

    const submitButton=screen.getByTestId("load-user-btn");
    await fireEvent.click(submitButton);

    const userInfo=await screen.getByTestId("user-info");
    const userAddress=await screen.getByTestId("user-address");

    expect(userInfo.textContent).toContain('Emily Johnson');
    expect(userAddress.textContent).toContain('626 Main Street');
})