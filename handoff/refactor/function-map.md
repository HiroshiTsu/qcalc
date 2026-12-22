# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,648、ページの関数の一番上の関数 1,598、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22826 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30634 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29663 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24212 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22570 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5169 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27521 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25640 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34143 | 205 | settings | 0520-settings.js |
| openPlot | 13458 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16376 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24857 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21656 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32392 | 193 | tools | 0480-tools-1.js |
| openWhole | 8896 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18970 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31372 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20649 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19736 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16599 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21448 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29263 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11225 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25949 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32146 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17164 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16121 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15875 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14160 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21122 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11387 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1638 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2629 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27755 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1512 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10648 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1645 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2135 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2370 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26122 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8030 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2594 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26250 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29536 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1642 | 46 | 2 | keepLine, releaseKept |
| histSel | 1620 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1647 | 7 | 2 | liveCell, liveCellOff |
| page | 1929 | 7 | 2 | setPage, settingsChanged |
| sugData | 12301 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36276 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1620 | 4 | 2 | closeNews, showNews |
| memory | 1622 | 4 | 2 | memAdd, memOp |
| fromBand | 1648 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 529 | 3 | 2 | ansAgain, ansBack |
| committing | 5146 | 3 | 2 | commit, commitWork |
| stopping | 5146 | 3 | 2 | commit, commitWork |
| skinTip | 36341 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1620 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1647 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1718 | 2 | 2 | autoFold, foldKeys |
| refitT | 704 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 785 | 1 | 2 | openSettings, saveSettings |
| livePending | 1646 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5146 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11760 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12301 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34963 | 1 | 2 | clearHistImport, importHistory |
| S | 753 | 79 | 1 | openSettings |
| NF | 824 | 45 | 1 | applyNumFmt |
| commaMode | 824 | 35 | 1 | applyNumFmt |
| engineReady | 3189 | 11 | 1 | startEngine |
| ansNos | 1529 | 8 | 1 | setAnsNos |
| PRO | 1079 | 6 | 1 | proChanged |
| keysFolded | 2179 | 6 | 1 | foldKeys |
| dualKeys | 2135 | 5 | 1 | applyDualKeys |
| histTouching | 1661 | 4 | 1 | histTouchEnd |
| rpnKeys | 2088 | 4 | 1 | buildKeypad |
| digitsSeen | 26965 | 4 | 1 | digitsMark |
| histReveal | 1651 | 3 | 1 | revealHistLine |
| pinch | 1778 | 3 | 1 | bindPinch |
| engineName | 34476 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 539 | 2 | 1 | setAnsFromPage |
| liveRes | 1646 | 2 | 1 | showPreview |
| progEl | 2307 | 2 | 1 | progBand |
| previewTimer | 3189 | 2 | 1 | exprChanged |
| busyTimer | 5146 | 2 | 1 | commitWork |
| flashTimer | 5440 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 704 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 330 | 1 | — | 0020-helpers.js |
| trf | 333 | 1 | — | 0020-helpers.js |
| debounce | 338 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| own | 343 | 1 | — | 0020-helpers.js |
| toast | 348 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 361 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 366 | 4 | — | 0020-helpers.js |
| copyText | 372 | 4 | — | 0020-helpers.js |
| openUrl | 376 | 4 | — | 0020-helpers.js |
| manualLang | 390 | 1 | — | 0020-helpers.js |
| manualUrl | 391 | 1 | — | 0020-helpers.js |
| manualPdf | 392 | 1 | — | 0020-helpers.js |
| loadManual | 393 | 11 | — | 0020-helpers.js |
| openManualWeb | 405 | 4 | — | 0020-helpers.js |
| openManual | 410 | 13 | — | 0020-helpers.js |
| renderManual | 423 | 32 | — | 0020-helpers.js |
| manualGo | 455 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 545 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 682 | 1 | — | 0040-settings.js |
| clampText | 683 | 1 | — | 0040-settings.js |
| textFactor | 684 | 1 | — | 0040-settings.js |
| textScale | 685 | 1 | — | 0040-settings.js |
| histScale | 686 | 1 | — | 0040-settings.js |
| wrapMode | 694 | 1 | — | 0040-settings.js |
| wrapChars | 695 | 1 | — | 0040-settings.js |
| applyWrap | 696 | 5 | — | 0040-settings.js |
| applyTextSize | 705 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 721 | 5 | refitT | 0040-settings.js |
| setTextFactor | 728 | 8 | — | 0040-settings.js |
| saveSettings | 786 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 806 | 4 | — | 0050-number-format.js |
| localeFormat | 813 | 11 | — | 0050-number-format.js |
| groupLike | 831 | 14 | — | 0050-number-format.js |
| applyNumFmt | 846 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 876 | 13 | — | 0050-number-format.js |
| isDigit | 889 | 1 | — | 0050-number-format.js |
| ungroupDots | 895 | 4 | — | 0050-number-format.js |
| toInternal | 899 | 10 | — | 0050-number-format.js |
| toDisplay | 910 | 8 | — | 0050-number-format.js |
| mathSource | 934 | 13 | — | 0050-number-format.js |
| commaMath | 948 | 17 | — | 0050-number-format.js |
| decSign | 966 | 1 | — | 0050-number-format.js |
| digitSpaces | 978 | 22 | — | 0050-number-format.js |
| groupedRun | 1003 | 11 | — | 0050-number-format.js |
| inverseProblem | 1017 | 7 | — | 0050-number-format.js |
| treeProblem | 1026 | 9 | — | 0050-number-format.js |
| formatProblem | 1035 | 32 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1080 | 8 | — | 0060-pro.js |
| proOffered | 1088 | 1 | — | 0060-pro.js |
| hasPro | 1089 | 1 | — | 0060-pro.js |
| proGate | 1160 | 6 | — | 0060-pro.js |
| maxPrecision | 1166 | 1 | — | 0060-pro.js |
| try3dLeft | 1176 | 4 | — | 0060-pro.js |
| can3d | 1180 | 1 | — | 0060-pro.js |
| may3d | 1182 | 1 | — | 0060-pro.js |
| open3dOk | 1184 | 6 | — | 0060-pro.js |
| startTry3d | 1190 | 6 | — | 0060-pro.js |
| endTry3d | 1197 | 7 | — | 0060-pro.js |
| showTry3d | 1204 | 1 | — | 0060-pro.js |
| trycadLeft | 1209 | 1 | — | 0060-pro.js |
| trycadMark | 1213 | 1 | — | 0060-pro.js |
| trycadWasOn | 1214 | 1 | — | 0060-pro.js |
| cadOk | 1215 | 12 | — | 0060-pro.js |
| endTrycad | 1227 | 6 | — | 0060-pro.js |
| left3d | 1235 | 6 | — | 0060-pro.js |
| reviewApi | 1265 | 4 | — | 0060-pro.js |
| reviewRec | 1269 | 1 | — | 0060-pro.js |
| installTime | 1277 | 6 | — | 0060-pro.js |
| reviewWhy | 1284 | 22 | — | 0060-pro.js |
| reviewMoment | 1307 | 6 | — | 0060-pro.js |
| askReview | 1313 | 6 | — | 0060-pro.js |
| reviewNote | 1319 | 1 | — | 0060-pro.js |
| noteUse | 1325 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1330 | 9 | — | 0060-pro.js |
| reviewDone | 1340 | 7 | — | 0060-pro.js |
| decimalsOnly | 1354 | 1 | — | 0060-pro.js |
| optsFor | 1355 | 4 | — | 0060-pro.js |
| addNotes | 1362 | 4 | — | 0060-pro.js |
| exactBeside | 1369 | 4 | — | 0060-pro.js |
| plainerForms | 1373 | 16 | — | 0060-pro.js |
| engineOpts | 1389 | 7 | — | 0060-pro.js |
| timeLimit | 1419 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1437 | 14 | — | 0070-history.js |
| histLineCheck | 1477 | 16 | — | 0070-history.js |
| validAnsNo | 1493 | 1 | — | 0070-history.js |
| histNoOf | 1511 | 1 | — | 0070-history.js |
| numberLines | 1514 | 6 | histNo | 0070-history.js |
| ansSkip | 1528 | 1 | — | 0070-history.js |
| setAnsNos | 1537 | 4 | ansNos | 0070-history.js |
| ansOf | 1543 | 13 | — | 0070-history.js |
| ansFollowHistory | 1558 | 12 | — | 0070-history.js |
| ansNowIndex | 1571 | 6 | — | 0070-history.js |
| toAsk | 1592 | 1 | — | 0070-history.js |
| askUses | 1593 | 16 | — | 0070-history.js |
| saveHistoryNow | 1610 | 1 | — | 0070-history.js |
| trimHistory | 1613 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1672 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1678 | 1 | — | 0080-elements-1.js |
| histUser | 1679 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1680 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1706 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1721 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1732 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1754 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1760 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1779 | 1 | — | 0080-elements-1.js |
| pinchApply | 1782 | 9 | — | 0080-elements-1.js |
| freezeLong | 1795 | 9 | — | 0080-elements-1.js |
| thawLong | 1804 | 1 | — | 0080-elements-1.js |
| bindPinch | 1805 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1915 | 1 | — | 0080-elements-1.js |
| makeKey | 1954 | 44 | — | 0080-elements-1.js |
| bindPress | 2001 | 26 | — | 0080-elements-1.js |
| openVarPop | 2030 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2044 | 1 | — | 0080-elements-1.js |
| symPage | 2048 | 23 | — | 0080-elements-1.js |
| symFields | 2072 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2089 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2137 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2160 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2161 | 12 | — | 0080-elements-1.js |
| foldKeys | 2180 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2196 | 35 | — | 0080-elements-1.js |
| setPage | 2231 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2244 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2257 | 9 | — | 0080-elements-1.js |
| progOn | 2277 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2278 | 4 | — | 0080-elements-1.js |
| progType | 2283 | 7 | — | 0080-elements-1.js |
| progInt | 2291 | 5 | — | 0080-elements-1.js |
| progParts | 2296 | 11 | — | 0080-elements-1.js |
| progBand | 2308 | 10 | progEl | 0080-elements-1.js |
| progSave | 2318 | 1 | — | 0080-elements-1.js |
| rpnClean | 2334 | 9 | — | 0080-elements-1.js |
| rpnItem | 2344 | 8 | — | 0080-elements-1.js |
| rpnLine | 2353 | 1 | — | 0080-elements-1.js |
| rpnFill | 2355 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2362 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2369 | 1 | — | 0080-elements-1.js |
| rpnSave | 2371 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2372 | 1 | — | 0080-elements-1.js |
| rpnKey | 2376 | 7 | — | 0080-elements-1.js |
| rpnArg | 2386 | 14 | — | 0080-elements-1.js |
| rpnWork | 2403 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2413 | 1 | — | 0080-elements-1.js |
| rpnTake | 2414 | 15 | — | 0080-elements-1.js |
| rpnOp | 2429 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2454 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2465 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2476 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2482 | 7 | — | 0080-elements-1.js |
| rpnShown | 2493 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2506 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2537 | 6 | — | 0080-elements-1.js |
| progRefresh | 2544 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2549 | 37 | — | 0080-elements-1.js |
| offerUndo | 2595 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2600 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2618 | 8 | — | 0080-elements-1.js |
| tgt | 2630 | 1 | — | 0080-elements-1.js |
| targetChanged | 2631 | 1 | — | 0080-elements-1.js |
| boxSelected | 2633 | 1 | — | 0080-elements-1.js |
| insert | 2634 | 32 | — | 0080-elements-1.js |
| naturalKey | 2671 | 17 | — | 0080-elements-1.js |
| naturalMove | 2690 | 11 | — | 0080-elements-1.js |
| mlOn | 2708 | 1 | — | 0080-elements-1.js |
| mlSetup | 2719 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2748 | 1 | — | 0080-elements-1.js |
| mlFromField | 2751 | 12 | — | 0080-elements-1.js |
| mlChanged | 2764 | 12 | — | 0080-elements-1.js |
| mlWords | 2777 | 5 | — | 0080-elements-1.js |
| mlTeX | 2787 | 15 | — | 0080-elements-1.js |
| mlInsert | 2803 | 11 | — | 0080-elements-1.js |
| mlAction | 2815 | 9 | — | 0080-elements-1.js |
| action | 2824 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2914 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3032 | 14 | — | 0080-elements-1.js |
| autosize | 3046 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3068 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3075 | 15 | — | 0080-elements-1.js |
| revealX | 3090 | 15 | — | 0080-elements-1.js |
| focusExpr | 3105 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3123 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3156 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3172 | 7 | — | 0090-elements-2.js |
| normalizeField | 3179 | 7 | — | 0090-elements-2.js |
| noteField | 3196 | 9 | — | 0090-elements-2.js |
| stepField | 3205 | 13 | — | 0090-elements-2.js |
| syncTyping | 3220 | 1 | — | 0090-elements-2.js |
| exprChanged | 3221 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3242 | 1 | — | 0090-elements-2.js |
| updateMathView | 3246 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3276 | 8 | — | 0090-elements-2.js |
| mathMarks | 3287 | 9 | — | 0090-elements-2.js |
| naturalSource | 3299 | 8 | — | 0090-elements-2.js |
| revealAt | 3307 | 10 | — | 0090-elements-2.js |
| revealIn | 3318 | 5 | — | 0090-elements-2.js |
| inputNotes | 3358 | 82 | — | 0090-elements-2.js |
| withNotes | 3441 | 10 | — | 0090-elements-2.js |
| previewFor | 3453 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3480 | 9 | — | 0090-elements-2.js |
| previewRefs | 3492 | 9 | — | 0090-elements-2.js |
| runPreview | 3501 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3537 | 16 | — | 0090-elements-2.js |
| shownText | 3554 | 6 | — | 0090-elements-2.js |
| displayResult | 3560 | 6 | — | 0090-elements-2.js |
| copyResultText | 3568 | 5 | — | 0090-elements-2.js |
| latexOf | 3576 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3610 | 20 | — | 0090-elements-2.js |
| ungroupText | 3632 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3638 | 4 | — | 0090-elements-2.js |
| resultText | 3642 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3653 | 40 | — | 0090-elements-2.js |
| supText | 3706 | 1 | — | 0090-elements-2.js |
| topApprox | 3708 | 13 | — | 0090-elements-2.js |
| resultLines | 3722 | 7 | — | 0090-elements-2.js |
| hasUnits | 3730 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3736 | 7 | — | 0090-elements-2.js |
| numberNodes | 3746 | 41 | — | 0090-elements-2.js |
| plainInto | 3788 | 14 | — | 0090-elements-2.js |
| groupText | 3808 | 14 | — | 0090-elements-2.js |
| mathWords | 3826 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3890 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3921 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3958 | 7 | — | 0090-elements-2.js |
| showResult | 3965 | 20 | — | 0090-elements-2.js |
| showReply | 3985 | 1 | — | 0090-elements-2.js |
| fitLines | 3988 | 27 | — | 0090-elements-2.js |
| isMathWord | 4018 | 1 | — | 0090-elements-2.js |
| mathResult | 4021 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4162 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4163 | 6 | — | 0090-elements-2.js |
| endsOpen | 4170 | 1 | — | 0090-elements-2.js |
| localMessage | 4171 | 13 | — | 0090-elements-2.js |
| sayable | 4192 | 1 | — | 0090-elements-2.js |
| POLE | 4193 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4194 | 1 | — | 0090-elements-2.js |
| typedCall | 4196 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4207 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4220 | 1 | — | 0100-giac-1.js |
| casKind | 4221 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4240 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4252 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4262 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4272 | 10 | — | 0100-giac-1.js |
| casHint | 4283 | 13 | — | 0100-giac-1.js |
| casLoad | 4299 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4303 | 9 | — | 0100-giac-1.js |
| casFailText | 4314 | 1 | — | 0100-giac-1.js |
| casPlain | 4321 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4322 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4327 | 6 | — | 0100-giac-1.js |
| casSame | 4335 | 5 | — | 0100-giac-1.js |
| casNum | 4356 | 6 | — | 0100-giac-1.js |
| casClose | 4364 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4369 | 1 | — | 0100-giac-1.js |
| listOf | 4370 | 1 | — | 0100-giac-1.js |
| casCheck | 4371 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4479 | 5 | — | 0100-giac-1.js |
| casDefinite | 4489 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4541 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4573 | 23 | — | 0100-giac-1.js |
| topSplit | 4597 | 9 | — | 0100-giac-1.js |
| casAngled | 4612 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4618 | 12 | — | 0100-giac-1.js |
| casTry | 4630 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4765 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4784 | 65 | — | 0100-giac-1.js |
| topArgs | 4850 | 10 | — | 0100-giac-1.js |
| orderNote | 4864 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4867 | 1 | — | 0100-giac-1.js |
| engineForm | 4868 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4869 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4870 | 44 | — | 0100-giac-1.js |
| exactAgain | 4925 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4936 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4973 | 15 | — | 0100-giac-1.js |
| quantityName | 4988 | 1 | — | 0100-giac-1.js |
| dimText | 4990 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5002 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5007 | 25 | — | 0100-giac-1.js |
| showPreview | 5040 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5052 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5053 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5054 | 36 | — | 0100-giac-1.js |
| inchHint | 5093 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5104 | 1 | — | 0100-giac-1.js |
| symbolNote | 5107 | 20 | — | 0100-giac-1.js |
| inchNote | 5127 | 11 | — | 0100-giac-1.js |
| cutMessage | 5139 | 6 | — | 0100-giac-1.js |
| commit | 5157 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5169 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5434 | 1 | — | 0100-giac-1.js |
| keptStale | 5435 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5437 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5441 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5448 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5492 | 19 | — | 0100-giac-1.js |
| releaseKept | 5513 | 31 | kept | 0100-giac-1.js |
| keptCut | 5550 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5598 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5622 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5632 | 16 | — | 0100-giac-1.js |
| definitionMade | 5648 | 27 | — | 0100-giac-1.js |
| setInput | 5675 | 8 | — | 0100-giac-1.js |
| hasAns | 5689 | 1 | — | 0110-giac-2.js |
| ansResolved | 5690 | 13 | — | 0110-giac-2.js |
| ansAgain | 5708 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5732 | 7 | — | 0110-giac-2.js |
| announce | 5763 | 7 | — | 0110-giac-2.js |
| formBoxes | 5796 | 1 | — | 0110-giac-2.js |
| cfRow | 5798 | 1 | — | 0110-giac-2.js |
| cfCol | 5799 | 1 | — | 0110-giac-2.js |
| cfOp | 5800 | 1 | — | 0110-giac-2.js |
| cfBig | 5801 | 1 | — | 0110-giac-2.js |
| cfT | 5802 | 1 | — | 0110-giac-2.js |
| cfLbl | 5803 | 1 | — | 0110-giac-2.js |
| textWidth | 5903 | 1 | — | 0110-giac-2.js |
| cfTeX | 5905 | 1 | — | 0110-giac-2.js |
| renderTeX | 5906 | 4 | — | 0110-giac-2.js |
| scanBox | 5914 | 11 | — | 0110-giac-2.js |
| boxText | 5926 | 5 | — | 0110-giac-2.js |
| isName | 5931 | 1 | — | 0110-giac-2.js |
| asUnknown | 5934 | 5 | — | 0110-giac-2.js |
| formUnknown | 5942 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5944 | 9 | — | 0110-giac-2.js |
| formVar | 5954 | 5 | — | 0110-giac-2.js |
| formValue | 5959 | 10 | — | 0110-giac-2.js |
| eqNames | 5970 | 4 | — | 0110-giac-2.js |
| countEq | 5974 | 1 | — | 0110-giac-2.js |
| formProblems | 5976 | 36 | — | 0110-giac-2.js |
| formMissing | 6013 | 9 | — | 0110-giac-2.js |
| openForm | 6023 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6146 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6208 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6232 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6282 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6286 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6321 | 7 | — | 0110-giac-2.js |
| showCellPos | 6328 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6333 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6361 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6371 | 1 | — | 0110-giac-2.js |
| buildEquations | 6372 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6406 | 2 | — | 0110-giac-2.js |
| removeEquation | 6408 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6419 | 6 | — | 0110-giac-2.js |
| eqSide | 6426 | 5 | — | 0110-giac-2.js |
| solveExpr | 6431 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6445 | 4 | — | 0110-giac-2.js |
| closeForm | 6449 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6461 | 4 | — | 0110-giac-2.js |
| focusBox | 6468 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6477 | 11 | — | 0110-giac-2.js |
| formEnter | 6491 | 17 | — | 0110-giac-2.js |
| formChanged | 6508 | 67 | — | 0110-giac-2.js |
| revealResult | 6579 | 14 | — | 0110-giac-2.js |
| formInsert | 6594 | 17 | — | 0110-giac-2.js |
| formCalculate | 6611 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6644 | 8 | — | 0110-giac-2.js |
| formRestore | 6652 | 8 | — | 0110-giac-2.js |
| formRemember | 6661 | 19 | — | 0110-giac-2.js |
| keepDraft | 6683 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6688 | 5 | — | 0110-giac-2.js |
| formStep | 6694 | 14 | — | 0110-giac-2.js |
| formClear | 6708 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6719 | 23 | — | 0110-giac-2.js |
| matrixCells | 6743 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6753 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6766 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6783 | 11 | — | 0110-giac-2.js |
| pasteValue | 6796 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6804 | 10 | — | 0110-giac-2.js |
| pastedValues | 6815 | 12 | — | 0110-giac-2.js |
| pasteText | 6829 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6835 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6902 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6911 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6940 | 27 | — | 0110-giac-2.js |
| parseBlock | 6967 | 17 | — | 0110-giac-2.js |
| formPaste | 6984 | 42 | — | 0110-giac-2.js |
| splitTop | 7028 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7039 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7082 | 8 | — | 0110-giac-2.js |
| hasX | 7096 | 1 | — | 0110-giac-2.js |
| r6 | 7097 | 1 | — | 0110-giac-2.js |
| eqVars | 7098 | 4 | — | 0110-giac-2.js |
| formGraphable | 7102 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7122 | 11 | — | 0110-giac-2.js |
| around | 7133 | 1 | — | 0110-giac-2.js |
| pairText | 7134 | 1 | — | 0110-giac-2.js |
| formGraph | 7135 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7219 | 11 | — | 0120-giac-3.js |
| plotSystem | 7231 | 15 | — | 0120-giac-3.js |
| matrixRows | 7257 | 15 | — | 0120-giac-3.js |
| graphRoute | 7272 | 32 | — | 0120-giac-3.js |
| graphOf | 7304 | 23 | — | 0120-giac-3.js |
| graphLabel | 7328 | 2 | — | 0120-giac-3.js |
| plottable | 7335 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7344 | 1 | — | 0120-giac-3.js |
| beforeClose | 7346 | 4 | — | 0120-giac-3.js |
| selectBox | 7352 | 17 | — | 0120-giac-3.js |
| firstPart | 7371 | 5 | — | 0120-giac-3.js |
| referenceParts | 7389 | 1 | — | 0120-giac-3.js |
| referenceText | 7390 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7391 | 1 | — | 0120-giac-3.js |
| lineRefs | 7393 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7394 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7416 | 16 | — | 0120-giac-3.js |
| rowValue | 7462 | 7 | — | 0120-giac-3.js |
| insertText | 7472 | 7 | — | 0120-giac-3.js |
| wrapValue | 7479 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7493 | 7 | — | 0120-giac-3.js |
| roundHowText | 7501 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7507 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7532 | 4 | — | 0120-giac-3.js |
| halfUlp | 7537 | 5 | — | 0120-giac-3.js |
| keptValue | 7549 | 7 | — | 0120-giac-3.js |
| applyUnc | 7558 | 10 | — | 0120-giac-3.js |
| settlePM | 7572 | 1 | — | 0120-giac-3.js |
| settleUnc | 7577 | 21 | — | 0120-giac-3.js |
| pmRight | 7616 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7617 | 1 | — | 0120-giac-3.js |
| lossKind | 7618 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7633 | 1 | — | 0120-giac-3.js |
| lossFound | 7636 | 17 | — | 0120-giac-3.js |
| settleLoss | 7655 | 31 | — | 0120-giac-3.js |
| lossPreview | 7688 | 6 | — | 0120-giac-3.js |
| decParts | 7696 | 6 | — | 0120-giac-3.js |
| sigDigits | 7703 | 1 | — | 0120-giac-3.js |
| roundSig | 7705 | 12 | — | 0120-giac-3.js |
| decAgree | 7718 | 7 | — | 0120-giac-3.js |
| curPrecision | 7726 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7730 | 1 | — | 0120-giac-3.js |
| ansBack | 7746 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7764 | 1 | — | 0120-giac-3.js |
| bigGet | 7770 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7773 | 1 | — | 0120-giac-3.js |
| bigTried | 7774 | 1 | — | 0120-giac-3.js |
| hpGet | 7775 | 1 | — | 0120-giac-3.js |
| selUnc | 7779 | 5 | — | 0120-giac-3.js |
| lineUsable | 7785 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7787 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7791 | 5 | — | 0120-giac-3.js |
| refApprox | 7797 | 12 | — | 0120-giac-3.js |
| refineRefs | 7813 | 31 | — | 0120-giac-3.js |
| askExact | 7850 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7857 | 10 | — | 0120-giac-3.js |
| knowSure | 7869 | 17 | — | 0120-giac-3.js |
| sureRefs | 7887 | 1 | — | 0120-giac-3.js |
| lineAgain | 7893 | 1 | — | 0120-giac-3.js |
| bigExact | 7894 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7936 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7948 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7954 | 4 | — | 0120-giac-3.js |
| insertResult | 7959 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7997 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8006 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8008 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8014 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8015 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8023 | 1 | — | 0120-giac-3.js |
| renderHistory | 8031 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8070 | 4 | — | 0120-giac-3.js |
| drawOlder | 8074 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8089 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8093 | 12 | — | 0120-giac-3.js |
| historyItem | 8106 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8169 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8195 | 16 | — | 0120-giac-3.js |
| oneItems | 8217 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8218 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8219 | 11 | — | 0120-giac-3.js |
| oneLines | 8230 | 14 | — | 0120-giac-3.js |
| edgeFade | 8246 | 6 | — | 0120-giac-3.js |
| fadeSel | 8256 | 1 | — | 0120-giac-3.js |
| fadesIn | 8257 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8270 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8279 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8305 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8356 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8357 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8365 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8399 | 92 | — | 0120-giac-3.js |
| functionOfX | 8494 | 8 | — | 0120-giac-3.js |
| outerParens | 8503 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8522 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8581 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8591 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8601 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8614 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8618 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8630 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8643 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8646 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8666 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8672 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8673 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8680 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8709 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8710 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8714 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8734 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8849 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8896 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9085 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9150 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9182 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9203 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10315 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10327 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10350 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10353 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10357 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10374 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10378 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10379 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10391 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10402 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10464 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10503 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10632 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10674 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10681 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10682 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10695 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10696 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10697 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10703 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10729 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10737 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10803 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10845 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10854 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10863 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10872 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10882 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10896 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10912 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10917 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10929 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10930 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10932 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10935 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10942 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10954 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10955 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10957 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10966 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10981 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10992 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10993 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11010 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11026 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11041 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11055 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11056 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11058 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11105 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11123 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11131 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11152 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11153 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11164 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11177 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11211 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11225 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11379 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11388 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11406 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11415 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11436 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11442 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11463 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11469 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11479 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11494 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11526 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11531 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11570 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11599 | 17 | — | 0150-a-line-of-the.js |
| panel | 11618 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11663 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11732 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11740 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11761 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11766 | 14 | — | 0160-examples.js |
| runStarter | 11780 | 6 | nextOpts | 0160-examples.js |
| useExample | 11930 | 5 | — | 0160-examples.js |
| openExamples | 11935 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11969 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12004 | 7 | — | 0170-catalogs.js |
| catName | 12048 | 1 | — | 0170-catalogs.js |
| openCatalog | 12167 | 73 | — | 0170-catalogs.js |
| catalogRow | 12240 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12274 | 11 | — | 0170-catalogs.js |
| useItem | 12285 | 5 | — | 0170-catalogs.js |
| unitText | 12327 | 5 | — | 0170-catalogs.js |
| loadSugData | 12332 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12339 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12367 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12383 | 15 | — | 0170-catalogs.js |
| unitsIn | 12400 | 14 | — | 0170-catalogs.js |
| unitNote | 12414 | 1 | — | 0170-catalogs.js |
| conversionChips | 12430 | 13 | — | 0170-catalogs.js |
| nameChips | 12445 | 40 | — | 0170-catalogs.js |
| unitCategory | 12486 | 4 | — | 0170-catalogs.js |
| showSuggest | 12490 | 11 | — | 0170-catalogs.js |
| applySuggest | 12502 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12523 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12565 | 62 | — | 0170-catalogs.js |
| argContext | 12632 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12650 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12686 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12714 | 1 | — | 0180-plot.js |
| topParts | 12716 | 12 | — | 0180-plot.js |
| topEquals | 12729 | 9 | — | 0180-plot.js |
| lineItems | 12741 | 28 | — | 0180-plot.js |
| equal2dKey | 12773 | 1 | — | 0180-plot.js |
| equal2dFor | 12774 | 9 | — | 0180-plot.js |
| plotItems | 12783 | 7 | — | 0180-plot.js |
| itemDefines | 12793 | 1 | — | 0180-plot.js |
| boxKind | 12807 | 1 | — | 0180-plot.js |
| tRange | 12809 | 1 | — | 0180-plot.js |
| sampleCurve | 12811 | 27 | — | 0180-plot.js |
| marchCells | 12840 | 48 | — | 0180-plot.js |
| gridAxis | 12888 | 1 | — | 0180-plot.js |
| computeImplicit | 12890 | 50 | — | 0180-plot.js |
| implicitWindow | 12941 | 8 | — | 0180-plot.js |
| shownExpr | 12952 | 1 | — | 0180-plot.js |
| setItems | 12953 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12994 | 1 | — | 0190-sliders.js |
| sliderLetters | 12996 | 13 | — | 0190-sliders.js |
| withSliders | 13010 | 4 | — | 0190-sliders.js |
| sliderOf | 13017 | 9 | — | 0190-sliders.js |
| sliderSet | 13026 | 5 | — | 0190-sliders.js |
| sliderValues | 13031 | 5 | — | 0190-sliders.js |
| sliderShown | 13036 | 1 | — | 0190-sliders.js |
| sliderBox | 13039 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13165 | 22 | — | 0190-sliders.js |
| sliderGif | 13189 | 39 | — | 0190-sliders.js |
| frameWithBand | 13229 | 12 | — | 0190-sliders.js |
| closedCurve | 13243 | 6 | — | 0190-sliders.js |
| selfCrossings | 13255 | 35 | — | 0190-sliders.js |
| crossesItself | 13290 | 38 | — | 0190-sliders.js |
| overlapShare | 13331 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13367 | 1 | — | 0190-sliders.js |
| curveValue | 13368 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13384 | 23 | — | 0190-sliders.js |
| computeCurves | 13407 | 12 | — | 0190-sliders.js |
| curvesBox | 13420 | 8 | — | 0190-sliders.js |
| drawCurves | 13428 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13448 | 10 | — | 0190-sliders.js |
| openPlot | 13458 | 204 | — | 0190-sliders.js |
| openPlotWith | 13670 | 30 | — | 0190-sliders.js |
| askEngine | 13706 | 4 | — | 0190-sliders.js |
| numValue | 13714 | 5 | — | 0190-sliders.js |
| exactText | 13720 | 4 | — | 0190-sliders.js |
| withoutC | 13727 | 8 | — | 0190-sliders.js |
| applyPending | 13736 | 45 | — | 0190-sliders.js |
| compute | 13781 | 98 | — | 0190-sliders.js |
| autoView | 13879 | 50 | — | 0190-sliders.js |
| ctlRoom | 13930 | 4 | — | 0190-sliders.js |
| withoutRoom | 13935 | 5 | — | 0190-sliders.js |
| gifRoom | 13941 | 5 | — | 0190-sliders.js |
| niceStep | 13946 | 6 | — | 0190-sliders.js |
| engineNum | 13953 | 3 | — | 0190-sliders.js |
| fmt | 13957 | 7 | — | 0190-sliders.js |
| gridValues | 13966 | 8 | — | 0190-sliders.js |
| viewOk | 13975 | 4 | — | 0190-sliders.js |
| draw | 13979 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14090 | 27 | — | 0190-sliders.js |
| shortValue | 14119 | 10 | — | 0190-sliders.js |
| zoom | 14129 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14160 | 134 | — | 0190-sliders.js |
| showPoint | 14294 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14320 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14368 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14369 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14374 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14390 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14394 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14395 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14410 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14439 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14449 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14470 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14522 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14526 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14527 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14529 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14533 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14544 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14555 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14566 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14591 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14606 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14627 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14634 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14641 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14660 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14678 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14680 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14693 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14720 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14722 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14727 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14740 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14748 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14750 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14769 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14792 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14798 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14806 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14825 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14856 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14868 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14881 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14883 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14888 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14894 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14895 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14897 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14898 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14905 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14923 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14950 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15018 | 62 | — | 0230-area.js |
| syncAreaBox | 15081 | 8 | — | 0230-area.js |
| setAreaOpen | 15091 | 11 | — | 0230-area.js |
| revToggled | 15104 | 11 | — | 0230-area.js |
| revFailed | 15123 | 6 | — | 0230-area.js |
| revLit | 15129 | 1 | — | 0230-area.js |
| revTo3d | 15130 | 25 | — | 0230-area.js |
| revHint | 15157 | 13 | — | 0230-area.js |
| revReady | 15172 | 7 | — | 0230-area.js |
| buildShapes | 15183 | 27 | — | 0230-area.js |
| buildShapes2d | 15210 | 1 | — | 0230-area.js |
| drawShape2d | 15213 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15224 | 23 | — | 0230-area.js |
| areaG | 15247 | 1 | — | 0230-area.js |
| areaTyped | 15251 | 1 | — | 0230-area.js |
| areaPairChanged | 15252 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15324 | 16 | — | 0230-area.js |
| findCrossings | 15344 | 34 | — | 0230-area.js |
| crossingsOver | 15381 | 12 | — | 0230-area.js |
| niceNumber | 15395 | 14 | — | 0230-area.js |
| short | 15409 | 1 | — | 0230-area.js |
| numberPart | 15411 | 4 | — | 0230-area.js |
| splitRoots | 15416 | 8 | — | 0230-area.js |
| computeArea | 15427 | 11 | — | 0230-area.js |
| areaKey | 15439 | 4 | — | 0230-area.js |
| showAreaMode | 15443 | 7 | — | 0230-area.js |
| setAreaMode | 15450 | 11 | — | 0230-area.js |
| revealArea | 15462 | 9 | — | 0230-area.js |
| computeAreaOnly | 15472 | 75 | — | 0230-area.js |
| seriesY | 15549 | 11 | — | 0230-area.js |
| drawArea | 15560 | 88 | — | 0230-area.js |
| fmtK | 15649 | 5 | — | 0230-area.js |
| revState | 15655 | 4 | — | 0230-area.js |
| revUndoable | 15659 | 12 | — | 0230-area.js |
| revRestore | 15671 | 7 | — | 0230-area.js |
| revOpen | 15679 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15698 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15699 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15701 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15706 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15718 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15721 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15735 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15769 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15776 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15784 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15804 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15814 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15818 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15873 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15875 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16013 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16040 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16121 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16265 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16297 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16310 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16326 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16327 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16329 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16341 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16354 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16361 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16365 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16376 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16582 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16599 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16765 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16783 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16786 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16810 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16830 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16837 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16862 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16875 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16941 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17055 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17090 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17103 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17133 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17155 | 1 | — | 0260-volume.js |
| shapeTo3d | 17157 | 7 | — | 0260-volume.js |
| buildVolume3d | 17164 | 143 | — | 0260-volume.js |
| volumeAuto | 17309 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17321 | 6 | — | 0260-volume.js |
| drawSphere | 17329 | 25 | — | 0260-volume.js |
| clearVolume | 17355 | 8 | — | 0260-volume.js |
| setVolumeShade | 17365 | 15 | — | 0260-volume.js |
| solidNow | 17388 | 7 | — | 0260-volume.js |
| showSolidValues | 17395 | 17 | — | 0260-volume.js |
| solidRefresh | 17413 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17418 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17425 | 30 | — | 0260-volume.js |
| volumeSetup | 17456 | 10 | — | 0260-volume.js |
| realRegion | 17476 | 10 | — | 0260-volume.js |
| findRealRegion | 17486 | 58 | — | 0260-volume.js |
| signChanges | 17545 | 9 | — | 0260-volume.js |
| polar | 17554 | 1 | — | 0260-volume.js |
| regionExpr | 17557 | 6 | — | 0260-volume.js |
| regionNumeric | 17565 | 10 | — | 0260-volume.js |
| regionDigits | 17576 | 1 | — | 0260-volume.js |
| regionExact | 17582 | 1 | — | 0260-volume.js |
| regionIntegral | 17585 | 9 | — | 0260-volume.js |
| aboutValue | 17595 | 1 | — | 0260-volume.js |
| computeVolume | 17598 | 32 | — | 0260-volume.js |
| encOffer | 17633 | 9 | — | 0260-volume.js |
| computeSurface | 17644 | 64 | — | 0260-volume.js |
| encD | 17731 | 1 | — | 0260-volume.js |
| encGrid | 17733 | 5 | — | 0260-volume.js |
| encParts | 17739 | 22 | — | 0260-volume.js |
| encEdge | 17763 | 14 | — | 0260-volume.js |
| nearSimples | 17778 | 12 | — | 0260-volume.js |
| nearSimple | 17790 | 1 | — | 0260-volume.js |
| shiftSq | 17792 | 1 | — | 0260-volume.js |
| encValues | 17794 | 1 | — | 0260-volume.js |
| encRound | 17796 | 39 | — | 0260-volume.js |
| encRect | 17837 | 33 | — | 0260-volume.js |
| encSum | 17872 | 28 | — | 0260-volume.js |
| encNumeric | 17902 | 6 | — | 0260-volume.js |
| encText | 17909 | 12 | — | 0260-volume.js |
| encExpr | 17923 | 13 | — | 0260-volume.js |
| encIntegral | 17938 | 20 | — | 0260-volume.js |
| encRegion | 17961 | 34 | — | 0260-volume.js |
| computeEnclosed | 17996 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18086 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18087 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18100 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18112 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18133 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18135 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18234 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18306 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18323 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18323 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18325 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18332 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18347 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18355 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18361 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18395 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18405 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18417 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18501 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18507 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18516 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18589 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18591 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18600 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18625 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18656 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18722 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18742 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18755 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18766 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18767 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18773 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18823 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18824 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18830 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18854 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18863 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18894 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18901 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18904 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18911 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18929 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18933 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18957 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18964 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18969 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18970 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19154 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19167 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19217 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19225 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19241 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19275 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19293 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19294 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19301 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19307 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19319 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19324 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19339 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19358 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19379 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19429 | 10 | — | 0290-3d-plot-1.js |
| labText | 19440 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19443 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19444 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19455 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19470 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19475 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19494 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19509 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19538 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19540 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19542 | 1 | — | 0290-3d-plot-1.js |
| digits | 19544 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19554 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19558 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19565 | 29 | — | 0290-3d-plot-1.js |
| digText | 19595 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19604 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19606 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19608 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19612 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19624 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19704 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19713 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19729 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19736 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19909 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19936 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19965 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19986 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19998 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20011 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20024 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20084 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20087 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20116 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20194 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20225 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20267 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20313 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20320 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20326 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20335 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20340 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20346 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20347 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20348 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20352 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20353 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20354 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20362 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20414 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20438 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20495 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20525 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20556 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20580 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20587 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20642 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20649 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20860 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20879 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20922 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20925 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20926 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20928 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20932 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20938 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21053 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21102 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21122 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21257 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21270 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21327 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21448 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21613 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21656 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21856 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21877 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21879 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21890 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21909 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21940 | 1 | — | 0310-3d-plot-3.js |
| pp | 21942 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21945 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21952 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21962 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21969 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22007 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22047 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22055 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22062 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22092 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22094 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22101 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22118 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22132 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22207 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22322 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22392 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22421 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22474 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22499 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22558 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22570 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22822 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22826 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23609 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23622 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23643 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23674 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23894 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23895 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23897 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23906 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23907 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23909 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23912 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23913 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23919 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23930 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23931 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23944 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23977 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23991 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24011 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24034 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24058 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24079 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24094 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24114 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24140 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24150 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24173 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24186 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24212 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24742 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24748 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24750 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24769 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24827 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24831 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24837 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24845 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24857 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25060 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25063 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25066 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25067 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25068 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25094 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25101 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25113 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25122 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25142 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25165 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25171 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25175 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25194 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25232 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25276 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25310 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25312 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25313 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25319 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25321 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25333 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25346 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25358 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25369 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25388 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25401 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25423 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25430 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25442 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25447 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25492 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25520 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25535 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25572 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25640 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25853 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25878 | 14 | — | 0380-user-definitions.js |
| noteNames | 25893 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25909 | 26 | — | 0380-user-definitions.js |
| renameDef | 25939 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25948 | 1 | — | 0380-user-definitions.js |
| openDefs | 25949 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26096 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26104 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26123 | 9 | — | 0390-exchange-rates.js |
| openRates | 26132 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26166 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26176 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26177 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26186 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26197 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26207 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26251 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26272 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26284 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26297 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26310 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26311 | 28 | — | 0400-history-search-selection.js |
| selKey | 26344 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26345 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26369 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26394 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26402 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26430 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26438 | 12 | — | 0400-history-search-selection.js |
| selMore | 26450 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26523 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26528 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26540 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26541 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26557 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26566 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26591 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26616 | 12 | — | 0410-memory-keys.js |
| showMemory | 26628 | 6 | — | 0410-memory-keys.js |
| memOp | 26640 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26657 | 3 | — | 0410-memory-keys.js |
| memAdd | 26660 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26710 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26727 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26737 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26743 | 5 | — | 0420-what-is-new.js |
| closeNews | 26750 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26751 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26796 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26819 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26820 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26823 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26834 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26836 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26865 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26875 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26880 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26889 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26939 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26941 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26957 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26966 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26975 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26993 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27015 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27033 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27042 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27059 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27062 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27068 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27077 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27087 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27098 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27122 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27143 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27144 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27158 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27164 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27170 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27185 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27289 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27296 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27324 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27330 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27339 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27346 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27355 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27360 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27365 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27366 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27367 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27376 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27381 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27392 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27399 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27423 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27426 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27443 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27474 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27481 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27484 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27487 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27491 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27502 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27521 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27740 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27758 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27760 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27768 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27771 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27780 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27787 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27794 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27822 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27823 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27827 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27839 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27853 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27915 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27948 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28037 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28050 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28083 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28146 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28148 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28184 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28191 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28193 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28196 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28196 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28197 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28199 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28201 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28202 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28205 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28209 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28209 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28211 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28213 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28217 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28230 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28244 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28305 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28315 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28325 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28428 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28503 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28553 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28626 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28666 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28671 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28677 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28735 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28742 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28744 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28764 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28765 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28766 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28768 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28771 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28772 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28818 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28833 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28837 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28843 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28849 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28895 | 1 | — | 0450-conversion.js |
| fuelFrom | 28896 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28899 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28918 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28920 | 5 | — | 0460-statistics-1.js |
| statNum | 28926 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28941 | 5 | — | 0460-statistics-1.js |
| statVal | 28950 | 4 | — | 0460-statistics-1.js |
| statPlain | 28962 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28973 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28985 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28997 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29010 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29017 | 4 | — | 0460-statistics-1.js |
| statMedian | 29027 | 1 | — | 0460-statistics-1.js |
| statSum | 29031 | 5 | — | 0460-statistics-1.js |
| statOne | 29037 | 17 | — | 0460-statistics-1.js |
| allSame | 29057 | 1 | — | 0460-statistics-1.js |
| statLine | 29060 | 17 | — | 0460-statistics-1.js |
| statR2 | 29079 | 10 | — | 0460-statistics-1.js |
| statModels | 29090 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29209 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29219 | 14 | — | 0460-statistics-1.js |
| slipKey | 29261 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29263 | 155 | — | 0460-statistics-1.js |
| importDecode | 29433 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29450 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29471 | 7 | — | 0460-statistics-1.js |
| importParse | 29479 | 33 | — | 0460-statistics-1.js |
| importFailText | 29512 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29523 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29538 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29613 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29637 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29643 | 2 | — | 0460-statistics-1.js |
| noteWord | 29647 | 1 | — | 0460-statistics-1.js |
| noteUses | 29649 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29663 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30339 | 9 | — | 0460-statistics-1.js |
| DISTS | 30349 | 7 | — | 0460-statistics-1.js |
| distCheck | 30358 | 7 | — | 0460-statistics-1.js |
| distPdf | 30366 | 14 | — | 0460-statistics-1.js |
| distMoments | 30401 | 7 | — | 0470-statistics-2.js |
| distRange | 30408 | 8 | — | 0470-statistics-2.js |
| distExpr | 30422 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30439 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30482 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30510 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30526 | 8 | — | 0470-statistics-2.js |
| tickNum | 30534 | 1 | — | 0470-statistics-2.js |
| binStep | 30538 | 10 | — | 0470-statistics-2.js |
| statPoly | 30549 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30570 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30572 | 1 | — | 0470-statistics-2.js |
| statsNow | 30578 | 1 | — | 0470-statistics-2.js |
| statsWith | 30585 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30597 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30620 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30634 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31372 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31757 | 1 | — | 0480-tools-1.js |
| toolMatches | 31758 | 6 | — | 0480-tools-1.js |
| toolTexts | 31769 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31782 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31791 | 4 | — | 0480-tools-1.js |
| toolMoment | 31800 | 1 | — | 0480-tools-1.js |
| toolCopy | 31801 | 1 | — | 0480-tools-1.js |
| toolKeep | 31802 | 1 | — | 0480-tools-1.js |
| toolMemo | 31804 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31805 | 1 | — | 0480-tools-1.js |
| itApi | 31806 | 8 | — | 0480-tools-1.js |
| loadCAD | 31815 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31821 | 4 | — | 0480-tools-1.js |
| cadApi | 31825 | 12 | — | 0480-tools-1.js |
| openCAD | 31837 | 4 | — | 0480-tools-1.js |
| pickCad | 31843 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31868 | 8 | — | 0480-tools-1.js |
| cadArrived | 31876 | 26 | — | 0480-tools-1.js |
| loadAR | 31903 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31906 | 4 | — | 0480-tools-1.js |
| arApi | 31912 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31919 | 3 | — | 0480-tools-1.js |
| loadTech | 31925 | 4 | — | 0480-tools-1.js |
| jsonOf | 31929 | 1 | — | 0480-tools-1.js |
| techApi | 31930 | 23 | — | 0480-tools-1.js |
| openTech | 31953 | 3 | — | 0480-tools-1.js |
| addToolLine | 31958 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31972 | 1 | — | 0480-tools-1.js |
| itKindOf | 31977 | 15 | — | 0480-tools-1.js |
| itWork | 31992 | 4 | — | 0480-tools-1.js |
| itPreview | 31997 | 8 | — | 0480-tools-1.js |
| itCommit | 32006 | 8 | — | 0480-tools-1.js |
| updateItBand | 32017 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32033 | 3 | — | 0480-tools-1.js |
| useTool | 32036 | 11 | — | 0480-tools-1.js |
| toolRow | 32047 | 5 | — | 0480-tools-1.js |
| openTools | 32052 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32118 | 2 | — | 0480-tools-1.js |
| PV | 32121 | 23 | — | 0480-tools-1.js |
| PHYS | 32146 | 144 | — | 0480-tools-1.js |
| sigDigits | 32291 | 8 | — | 0480-tools-1.js |
| sigRound | 32301 | 13 | — | 0480-tools-1.js |
| unitShow | 32315 | 1 | — | 0480-tools-1.js |
| supNum | 32316 | 1 | — | 0480-tools-1.js |
| unitDim | 32319 | 8 | — | 0480-tools-1.js |
| physValue | 32329 | 14 | — | 0480-tools-1.js |
| physParse | 32344 | 6 | — | 0480-tools-1.js |
| physSolve | 32351 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32392 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32593 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32594 | 1 | — | 0480-tools-1.js |
| prRng | 32597 | 5 | — | 0480-tools-1.js |
| prGcd | 32602 | 1 | — | 0480-tools-1.js |
| prQ | 32603 | 1 | — | 0480-tools-1.js |
| prQtext | 32604 | 1 | — | 0480-tools-1.js |
| prPoly | 32607 | 9 | — | 0480-tools-1.js |
| prMake | 32617 | 75 | — | 0480-tools-1.js |
| prSteps | 32693 | 1 | — | 0480-tools-1.js |
| prAsk | 32694 | 6 | — | 0480-tools-1.js |
| prAnswer | 32701 | 8 | — | 0480-tools-1.js |
| prParts | 32710 | 7 | — | 0480-tools-1.js |
| prJudge | 32718 | 23 | — | 0480-tools-1.js |
| prHint | 32742 | 11 | — | 0480-tools-1.js |
| prRedo | 32753 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32754 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32755 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32759 | 2 | — | 0480-tools-1.js |
| prIsIT | 32761 | 1 | — | 0480-tools-1.js |
| prSub | 32762 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32763 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32764 | 76 | — | 0480-tools-1.js |
| prAskIT | 32840 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32866 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32878 | 18 | — | 0480-tools-1.js |
| prHintIT | 32897 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32925 | 32 | — | 0480-tools-1.js |
| itGoName | 33073 | 6 | — | 0490-tools-2.js |
| itGo | 33079 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33084 | 23 | — | 0490-tools-2.js |
| openITIndex | 33107 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33121 | 13 | — | 0490-tools-2.js |
| prPrint | 33134 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33144 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33254 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33338 | 1 | — | 0490-tools-2.js |
| cardOf | 33347 | 1 | — | 0490-tools-2.js |
| levelName | 33348 | 1 | — | 0490-tools-2.js |
| openLearn | 33349 | 30 | — | 0490-tools-2.js |
| cardGraph | 33380 | 34 | — | 0490-tools-2.js |
| cardExample | 33418 | 18 | — | 0490-tools-2.js |
| cardSection | 33436 | 1 | — | 0490-tools-2.js |
| symLearned | 33453 | 1 | — | 0490-tools-2.js |
| symDictInto | 33454 | 26 | — | 0490-tools-2.js |
| symExample | 33484 | 7 | — | 0490-tools-2.js |
| symSlider | 33492 | 25 | — | 0490-tools-2.js |
| openSymCard | 33518 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33545 | 33 | — | 0490-tools-2.js |
| openCard | 33579 | 34 | — | 0490-tools-2.js |
| autoArgs | 33614 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33624 | 27 | — | 0490-tools-2.js |
| keyWhere | 33655 | 8 | — | 0490-tools-2.js |
| howShown | 33663 | 1 | — | 0490-tools-2.js |
| howGo | 33664 | 1 | — | 0490-tools-2.js |
| howRow | 33665 | 9 | — | 0490-tools-2.js |
| cardForLine | 33675 | 24 | — | 0490-tools-2.js |
| cardKeys | 33700 | 1 | — | 0490-tools-2.js |
| cardHow | 33705 | 7 | — | 0490-tools-2.js |
| lsE | 33713 | 1 | — | 0490-tools-2.js |
| lsS | 33714 | 1 | — | 0490-tools-2.js |
| lessonFill | 33725 | 10 | — | 0490-tools-2.js |
| prHow | 33736 | 1 | — | 0490-tools-2.js |
| unitSheet | 33739 | 10 | — | 0490-tools-2.js |
| newestLine | 33752 | 1 | — | 0490-tools-2.js |
| openToolId | 33753 | 1 | — | 0490-tools-2.js |
| open3dTry | 33754 | 7 | — | 0490-tools-2.js |
| needLine | 33761 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33762 | 36 | — | 0490-tools-2.js |
| openAppCard | 33798 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33817 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33822 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33830 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33842 | 8 | — | 0500-lists.js |
| openLists | 33850 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33860 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33926 | 2 | — | 0510-result-actions.js |
| copyActs | 33928 | 1 | — | 0510-result-actions.js |
| valueSheet | 33929 | 6 | — | 0510-result-actions.js |
| resultSheet | 33943 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33956 | 7 | — | 0510-result-actions.js |
| keepResult | 33970 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34143 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34348 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34385 | 10 | — | 0520-settings.js |
| fitBar | 34401 | 8 | — | 0520-settings.js |
| fitEntry | 34419 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34435 | 10 | — | 0520-settings.js |
| precisionSheet | 34446 | 14 | — | 0520-settings.js |
| cycle | 34460 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34486 | 5 | — | 0530-about.js |
| shareApp | 34492 | 6 | — | 0530-about.js |
| sendFeedback | 34500 | 9 | — | 0530-about.js |
| openAbout | 34509 | 51 | — | 0530-about.js |
| loadLicenses | 34561 | 10 | — | 0530-about.js |
| openLicenses | 34571 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34601 | 1 | — | 0540-pro.js |
| proPrompt | 34607 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34644 | 5 | — | 0540-pro.js |
| openTerms | 34652 | 1 | — | 0540-pro.js |
| cautionLine | 34658 | 4 | — | 0540-pro.js |
| joinSentences | 34663 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34668 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34680 | 1 | — | 0540-pro.js |
| PRO_LINE | 34682 | 24 | — | 0540-pro.js |
| PRO_INFO | 34707 | 32 | — | 0540-pro.js |
| proFeatures | 34743 | 7 | — | 0540-pro.js |
| proIco | 34773 | 6 | — | 0540-pro.js |
| freeFeatures | 34780 | 6 | — | 0540-pro.js |
| openPro | 34786 | 7 | — | 0540-pro.js |
| proStrip | 34797 | 18 | — | 0540-pro.js |
| fillPro | 34815 | 78 | — | 0540-pro.js |
| buyPro | 34893 | 4 | — | 0540-pro.js |
| restorePro | 34897 | 5 | — | 0540-pro.js |
| proChanged | 34903 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34919 | 30 | — | 0550-export.js |
| plainNumber | 34954 | 4 | — | 0550-export.js |
| clearHistImport | 34966 | 4 | histImport | 0550-export.js |
| importHistory | 34970 | 6 | histImport | 0550-export.js |
| csvContext | 34991 | 6 | — | 0550-export.js |
| readContext | 34997 | 13 | — | 0550-export.js |
| mapSnapshot | 35010 | 1 | — | 0550-export.js |
| fitFormOk | 35015 | 1 | — | 0550-export.js |
| histArith | 35021 | 28 | — | 0550-export.js |
| histValueOk | 35049 | 1 | — | 0550-export.js |
| histDec | 35057 | 1 | — | 0550-export.js |
| histKindCell | 35065 | 1 | — | 0550-export.js |
| histValueCell | 35072 | 1 | — | 0550-export.js |
| histSolFits | 35075 | 9 | — | 0550-export.js |
| histValueFits | 35087 | 21 | — | 0550-export.js |
| histToolFromFile | 35112 | 15 | — | 0550-export.js |
| histKeyExpr | 35128 | 1 | — | 0550-export.js |
| histFromComma | 35130 | 7 | — | 0550-export.js |
| histFromFile | 35141 | 6 | — | 0550-export.js |
| histExprFromFile | 35150 | 4 | — | 0550-export.js |
| histMinute | 35156 | 1 | — | 0550-export.js |
| histFileSame | 35169 | 23 | — | 0550-export.js |
| histAnswerKey | 35195 | 6 | — | 0550-export.js |
| histSameLine | 35204 | 2 | — | 0550-export.js |
| renumberRead | 35210 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35225 | 6 | — | 0550-export.js |
| parseHistoryFile | 35232 | 91 | — | 0550-export.js |
| histCsvKey | 35348 | 1 | — | 0550-export.js |
| readHistoryFile | 35357 | 85 | histPinned | 0550-export.js |
| historyFileText | 35446 | 1 | — | 0550-export.js |
| exportHistory | 35449 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35480 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35485 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35493 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35503 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35509 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35518 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35536 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35566 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35589 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35596 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35631 | 7 | — | 0570-back-pause.js |
| resetKeys | 35642 | 5 | — | 0570-back-pause.js |
| resetSheet | 35647 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35672 | 12 | — | 0570-back-pause.js |
| undoReady | 35686 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35690 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35692 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35695 | 7 | — | 0570-back-pause.js |
| resetAll | 35702 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35732 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35741 | 23 | — | 0570-back-pause.js |
| defsOf | 35764 | 1 | — | 0570-back-pause.js |
| namesGone | 35766 | 10 | — | 0570-back-pause.js |
| putBackLater | 35779 | 7 | — | 0570-back-pause.js |
| lostSheet | 35788 | 10 | — | 0570-back-pause.js |
| resetUndo | 35798 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35859 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35868 | 4 | — | 0570-back-pause.js |
| plainObj | 35872 | 1 | — | 0570-back-pause.js |
| keptInner | 35874 | 1 | — | 0570-back-pause.js |
| nameOk | 35876 | 1 | — | 0570-back-pause.js |
| textOk | 35877 | 1 | — | 0570-back-pause.js |
| defVarOk | 35878 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35879 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35882 | 2 | — | 0570-back-pause.js |
| backupValue | 35885 | 56 | — | 0570-back-pause.js |
| backupCheck | 35944 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35993 | 4 | — | 0570-back-pause.js |
| utf8Size | 36018 | 10 | — | 0570-back-pause.js |
| megabytes | 36028 | 1 | — | 0570-back-pause.js |
| groupedInt | 36029 | 1 | — | 0570-back-pause.js |
| backupOver | 36031 | 35 | — | 0570-back-pause.js |
| backupData | 36067 | 24 | — | 0570-back-pause.js |
| backupExport | 36091 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36128 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36142 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36160 | 13 | — | 0570-back-pause.js |
| backupArrived | 36174 | 7 | — | 0570-back-pause.js |
| backupSheet | 36182 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36212 | 1 | — | 0570-back-pause.js |
| defineEach | 36214 | 12 | — | 0570-back-pause.js |
| backupApply | 36226 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36277 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36278 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36311 | 3 | — | 0580-boot.js |
| activeSkin | 36314 | 1 | — | 0580-boot.js |
| skinFace | 36316 | 6 | — | 0580-boot.js |
| openSettingAt | 36323 | 8 | — | 0580-boot.js |
| openThemes | 36332 | 5 | — | 0580-boot.js |
| closeSkinTip | 36342 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36343 | 21 | skinTip | 0580-boot.js |
| tellBars | 36367 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36377 | 7 | — | 0580-boot.js |
| addKeyHint | 36385 | 4 | — | 0580-boot.js |
| syncKeyHints | 36389 | 6 | — | 0580-boot.js |
| fitKeyHints | 36397 | 13 | — | 0580-boot.js |
| applyTheme | 36411 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36442 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36466 | 20 | — | 0580-boot.js |
| chooseLanguage | 36489 | 5 | — | 0580-boot.js |
| langAutoLabel | 36495 | 5 | — | 0580-boot.js |
| langAutoNote | 36500 | 1 | — | 0580-boot.js |
| setLanguage | 36501 | 25 | — | 0580-boot.js |
| boot | 36550 | 28 | — | 0580-boot.js |
| startupMark | 36583 | 8 | — | 0580-boot.js |
| startEngine | 36591 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
