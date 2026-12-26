import dark_nexora from "./nexora-dark-transparent.png";
import light_nexora from "./nexora-light-transparent.png";
import search_light from "./Search-button.svg";
import shopping_light from "./Shoping-button.svg";
import user_light from "./User-button.svg";
import like_light from "./Like-button.svg";
import shopping_dark from "./bag.svg"
import like_dark from "./heart.svg"
import user_dark from "./user.svg"
import search_dark from "./search.svg"
import moon from "./moon-light.svg"
import sun from "./sun-dark.svg"
import hero from './Hero.png'
import plus_dark from "./plus (1).svg"
import plus_light from "./plus.svg"
import heart_active from"./heart-active.svg"
import fashion from './fashion.webp'
import story from "./Story.png"

export const assets = {
    story,
    fashion,
    heart_active,
    plus_light,
    plus_dark,
    hero,
    dark_nexora,
    light_nexora,
    search_light,
    search_dark,
    shopping_light,
    shopping_dark,
    user_light,
    user_dark,
    like_dark,
    like_light,
    moon,
    sun,

}

export const themedIcons = {
  logo: { light: light_nexora, dark: dark_nexora },
  search: { light: search_light, dark: search_dark },
  shopp: { light: shopping_light, dark: shopping_dark },
  user: { light: user_light, dark: user_dark },
  like: { light: like_light, dark: like_dark },
  themechanger: { light: moon, dark: sun },
  addtocart:{light: plus_light, dark: plus_dark}
}
