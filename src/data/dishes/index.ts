import type { Dish } from '../types';
import { VIET } from './viet';
import { ASIAN } from './a-khac';
import { EUROPEAN } from './au';
import { AMERICAN } from './chau-my';
import { SOUTH_ASIA_MIDEAST_AFRICA } from './nam-a-trung-dong-phi';
import { DRINKS } from './do-uong';

export const DISHES: Dish[] = [...VIET, ...ASIAN, ...EUROPEAN, ...AMERICAN, ...SOUTH_ASIA_MIDEAST_AFRICA, ...DRINKS];
export const DISH_BY_ID: Map<string, Dish> = new Map(DISHES.map((d) => [d.id, d]));
