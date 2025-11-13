import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import image1 from "./images/shop1.jpg"
import image2 from "./images/shop2.jpg"
import image3 from "./images/shop3.jpg"
import image4 from "./images/shop4.jpg"
import image5 from "./images/shop5.jpg"
import image6 from "./images/shop6.jpg"

const shopItems = [
    {
        img: image1,
        productName: "Album",
        rating: 5,
        price: 15,
        sale: false,
        discount: 0
    },
    {
        img: image2,
        productName: "Beanie",
        rating: 3,
        price: 20,
        sale: true,
        discount: 3
    },
    {
        img: image3,
        productName: "Belt",
        rating: 4,
        price: 65,
        sale: true,
        discount: 10
    },
    {
        img: image4,
        productName: "Cap",
        rating: 4,
        price: 18,
        sale: false,
        discount: 0
    },
    {
        img: image5,
        productName: "Hoodie",
        rating: 2,
        price: 50,
        sale: true,
        discount: 10
    },
    {
        img: image6,
        productName: "Hoodie with logo",
        rating: 5,
        price: 65.00,
        sale: false,
        discount: 10
    },
]

export default function ShopHero() {
    return <div>
        <div className="bg-[#f1f8ff] py-10 text-center mb-6">
            <h2 className="text-3xl font-bold mb-4">Shop</h2>
            <p>Katen / Shop</p>
        </div>

        <div className="flex gap-4">
            <div className="grow">
                <div className="flex item-center mb-6">
                    <p className="mr-auto text-[#8F9BAD]"> Showing 1–12 of 14 results</p>

                    <Select>
                        <SelectTrigger className="w-[180px] bg-[#f3f3f3] cursor-pointer">
                            <SelectValue className="text-[#8F9BAD]" placeholder="Default Sorting" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem className="text-[#8F9BAD]" value="alphabet">A-Z</SelectItem>
                            <SelectItem className="text-[#8F9BAD]" value="date">Date</SelectItem>
                            <SelectItem className="text-[#8F9BAD]" value="status">Status</SelectItem>
                        </SelectContent>
                    </Select>
                </div>


                <div className="flex gap-5 flex-wrap justify-center">
                    {
                        shopItems.map((product, ind) => <div key={ind} className="basis-[30%] cursor-pointer relative grow text-center">
                            <img className="w-full rounded-xl hover:shadow-xl" src={product.img} alt="shop image 1" />
                            <span className="block text-lg font-bold mt-4 mb-2 text-[#414141]">{product.productName}</span>
                            {
                                product.rating > 1 && <div className="flex gap-1 justify-center mb-2">
                                    {
                                        Array.from({ length: product.rating }, (_, index) => (
                                            <svg key={index} xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="#edd62b" viewBox="0 0 16 16">
                                                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                                            </svg>
                                        ))
                                    }
                                </div>
                            }
                            <span className="block text-[#5d5d5d]">$
                                <span className={`${product.discount ? "line-through" : null}`}>
                                    {(product.price).toFixed(2)}
                                </span>
                                {
                                    product.discount ? <span className="ml-2">
                                        {(product.price - product.discount).toFixed(2)}
                                    </span> : null
                                }
                            </span>
                            {
                                product.sale && <span className="absolute bg-orange top-3 text-sm bg-[#fe4f70] p-1 px-4 text-white rounded-2xl right-2">Sale!</span>
                            }
                        </div>)
                    }
                </div>
            </div>


            <div className="border basis-60 shrink-0 grow-0"></div>
        </div>
    </div>
}