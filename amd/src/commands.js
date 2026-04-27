import {get_string as getString} from 'core/str';
import {buttonName, cssClass} from './common';

const getSelectedImage = (editor) => {
    const node = editor.selection.getNode();
    return (node?.nodeName === 'IMG') ? node : null;
};

export const getSetup = async() => {
    const tooltip = await getString('toggleiconinline', 'tiny_iconinline');

    return (editor) => {
        editor.ui.registry.addToggleButton(buttonName, {
            icon: 'resize',
            tooltip,

            onAction: () => {
                const img = getSelectedImage(editor);
                if (!img) {
                    return;
                }
                img.classList.toggle(cssClass);
                editor.nodeChanged();
            },

            onSetup: (api) => {
                const handler = () => {
                    const img = getSelectedImage(editor);
                    api.setActive(img?.classList.contains(cssClass) ?? false);
                    api.setEnabled(img !== null);
                };
                editor.on('NodeChange', handler);
                return () => editor.off('NodeChange', handler);
            },
        });
    };
};
