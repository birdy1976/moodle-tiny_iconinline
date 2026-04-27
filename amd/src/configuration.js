import {buttonName} from './common';
import {addToolbarButtons} from 'editor_tiny/utils';

export const configure = (instanceConfig) => ({
    toolbar: addToolbarButtons(instanceConfig.toolbar, 'content', [buttonName]),
});
