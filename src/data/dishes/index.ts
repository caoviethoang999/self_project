import type { Dish } from '../types';
import { VIET } from './viet';
import { ASIAN } from './a-khac';
import { EUROPEAN } from './au';
import { DRINKS } from './do-uong';

export const DISHES: Dish[] = [...VIET, ...ASIAN, ...EUROPEAN, ...DRINKS];
export const DISH_BY_ID: Map<string, Dish> = new Map(DISHES.map((d) => [d.id, d]));
