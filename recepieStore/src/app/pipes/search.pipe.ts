import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search',
  standalone: true,
})
export class SearchPipe implements PipeTransform {
  transform(allRecipes: any[], searchkey: string): any[] {
    return allRecipes.filter((item: any) =>
      item.name.toLowerCase().includes(searchkey.toLowerCase())
    );
  }
}
