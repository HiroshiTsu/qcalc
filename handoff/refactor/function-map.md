# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,385、ページの関数の一番上の関数 1,807、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24796 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32973 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31991 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26216 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5776 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33890 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24540 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27670 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29794 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14865 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36748 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18248 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26885 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23625 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9750 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20931 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35040 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22618 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21703 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18471 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12268 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23417 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31584 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28099 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19035 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34735 | 146 | tools | 0480-tools-1.js |
| revShells | 17727 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17991 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5072 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15569 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12438 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1893 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2888 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1714 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11492 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1900 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2393 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28280 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8865 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2855 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28393 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31863 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1897 | 57 | 2 | keepLine, releaseKept |
| histSel | 1874 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1902 | 8 | 2 | liveCell, liveCellOff |
| page | 2184 | 8 | 2 | setPage, settingsChanged |
| sugData | 13607 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1876 | 5 | 2 | memAdd, memOp |
| backupTip | 38947 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1874 | 4 | 2 | closeNews, showNews |
| fromBand | 1903 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5698 | 4 | 2 | commit, commitWork |
| stopping | 5698 | 4 | 2 | commit, commitWork |
| ansLater | 571 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39012 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 349 | 2 | 2 | hideToast, toast |
| histQuery | 1874 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1902 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1973 | 2 | 2 | autoFold, foldKeys |
| refitT | 869 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 954 | 1 | 2 | openSettings, saveSettings |
| livePending | 1901 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3617 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5698 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12927 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13607 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37641 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38255 | 1 | 2 | fileSaved, saveText |
| S | 919 | 81 | 1 | openSettings |
| NF | 986 | 46 | 1 | applyNumFmt |
| commaMode | 986 | 30 | 1 | applyNumFmt |
| engineReady | 3617 | 11 | 1 | startEngine |
| ansNos | 1732 | 10 | 1 | setAnsNos |
| PRO | 1272 | 6 | 1 | proChanged |
| dualKeys | 2393 | 6 | 1 | applyDualKeys |
| keysFolded | 2437 | 6 | 1 | foldKeys |
| rpnKeys | 2348 | 5 | 1 | buildKeypad |
| histTouching | 1916 | 4 | 1 | histTouchEnd |
| digitsSeen | 29210 | 4 | 1 | digitsMark |
| histReveal | 1906 | 3 | 1 | revealHistLine |
| pinch | 2033 | 3 | 1 | bindPinch |
| engineName | 37153 | 3 | 1 | startEngine |
| ansFromPage | 581 | 2 | 1 | setAnsFromPage |
| liveRes | 1901 | 2 | 1 | showPreview |
| progEl | 2565 | 2 | 1 | progBand |
| rpnEl | 2765 | 2 | 1 | rpnPaint |
| previewTimer | 3617 | 2 | 1 | exprChanged |
| busyTimer | 5698 | 2 | 1 | commitWork |
| flashTimer | 6069 | 2 | 1 | flashRecorded |
| iRad | 15980 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 339 | 1 | — | 0020-helpers.js |
| trf | 342 | 1 | — | 0020-helpers.js |
| vibrate | 347 | 1 | — | 0020-helpers.js |
| toast | 352 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 381 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 386 | 7 | toastTimer | 0020-helpers.js |
| copyText | 395 | 4 | — | 0020-helpers.js |
| openUrl | 399 | 4 | — | 0020-helpers.js |
| manualLang | 413 | 1 | — | 0020-helpers.js |
| manualUrl | 414 | 1 | — | 0020-helpers.js |
| manualPdf | 415 | 1 | — | 0020-helpers.js |
| loadManual | 416 | 11 | — | 0020-helpers.js |
| openManualWeb | 428 | 4 | — | 0020-helpers.js |
| openManual | 433 | 13 | — | 0020-helpers.js |
| renderManual | 446 | 33 | — | 0020-helpers.js |
| manualGo | 479 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 537 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 587 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 847 | 1 | — | 0040-settings.js |
| clampText | 848 | 1 | — | 0040-settings.js |
| textFactor | 849 | 1 | — | 0040-settings.js |
| textScale | 850 | 1 | — | 0040-settings.js |
| histScale | 851 | 1 | — | 0040-settings.js |
| wrapMode | 859 | 1 | — | 0040-settings.js |
| wrapChars | 860 | 1 | — | 0040-settings.js |
| applyWrap | 861 | 5 | — | 0040-settings.js |
| applyTextSize | 871 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 887 | 5 | refitT | 0040-settings.js |
| setTextFactor | 894 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 968 | 4 | — | 0050-number-format.js |
| localeFormat | 975 | 11 | — | 0050-number-format.js |
| groupLike | 993 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1008 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1047 | 14 | — | 0050-number-format.js |
| isDigit | 1061 | 1 | — | 0050-number-format.js |
| ungroupDots | 1067 | 5 | — | 0050-number-format.js |
| unApart | 1075 | 1 | — | 0050-number-format.js |
| toInternal | 1076 | 12 | — | 0050-number-format.js |
| basedPoint | 1089 | 1 | — | 0050-number-format.js |
| toDisplay | 1094 | 1 | — | 0050-number-format.js |
| answerDisplay | 1096 | 1 | — | 0050-number-format.js |
| withSigns | 1097 | 7 | — | 0050-number-format.js |
| displayed | 1104 | 8 | — | 0050-number-format.js |
| mathSource | 1129 | 13 | — | 0050-number-format.js |
| commaMath | 1143 | 17 | — | 0050-number-format.js |
| decSign | 1161 | 1 | — | 0050-number-format.js |
| digitSpaces | 1173 | 27 | — | 0050-number-format.js |
| groupedRun | 1203 | 11 | — | 0050-number-format.js |
| barsProblem | 1217 | 5 | — | 0050-number-format.js |
| formatProblem | 1223 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1273 | 8 | — | 0060-pro.js |
| proOffered | 1281 | 1 | — | 0060-pro.js |
| hasPro | 1282 | 1 | — | 0060-pro.js |
| proGate | 1353 | 6 | — | 0060-pro.js |
| maxPrecision | 1359 | 1 | — | 0060-pro.js |
| try3dLeft | 1369 | 4 | — | 0060-pro.js |
| can3d | 1373 | 1 | — | 0060-pro.js |
| may3d | 1375 | 1 | — | 0060-pro.js |
| open3dOk | 1377 | 6 | — | 0060-pro.js |
| startTry3d | 1383 | 6 | — | 0060-pro.js |
| endTry3d | 1390 | 7 | — | 0060-pro.js |
| showTry3d | 1397 | 1 | — | 0060-pro.js |
| trycadLeft | 1402 | 1 | — | 0060-pro.js |
| trycadMark | 1406 | 1 | — | 0060-pro.js |
| trycadWasOn | 1407 | 1 | — | 0060-pro.js |
| cadOk | 1408 | 12 | — | 0060-pro.js |
| endTrycad | 1420 | 6 | — | 0060-pro.js |
| left3d | 1428 | 6 | — | 0060-pro.js |
| reviewApi | 1458 | 4 | — | 0060-pro.js |
| reviewRec | 1462 | 1 | — | 0060-pro.js |
| installTime | 1470 | 6 | — | 0060-pro.js |
| reviewWhy | 1477 | 22 | — | 0060-pro.js |
| reviewMoment | 1500 | 6 | — | 0060-pro.js |
| askReview | 1506 | 6 | — | 0060-pro.js |
| reviewNote | 1512 | 1 | — | 0060-pro.js |
| noteUse | 1518 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1523 | 9 | — | 0060-pro.js |
| reviewDone | 1533 | 7 | — | 0060-pro.js |
| decimalsOnly | 1547 | 1 | — | 0060-pro.js |
| withFraction | 1549 | 1 | — | 0060-pro.js |
| optsFor | 1550 | 4 | — | 0060-pro.js |
| addNotes | 1557 | 4 | — | 0060-pro.js |
| exactBeside | 1564 | 4 | — | 0060-pro.js |
| plainerForms | 1568 | 19 | — | 0060-pro.js |
| engineOpts | 1587 | 7 | — | 0060-pro.js |
| timeLimit | 1619 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1637 | 14 | — | 0070-history.js |
| histLineCheck | 1679 | 16 | — | 0070-history.js |
| validAnsNo | 1695 | 1 | — | 0070-history.js |
| histNoOf | 1713 | 1 | — | 0070-history.js |
| numberLines | 1716 | 6 | histNo | 0070-history.js |
| ansSkip | 1731 | 1 | — | 0070-history.js |
| setAnsNos | 1740 | 4 | ansNos | 0070-history.js |
| ansOf | 1746 | 13 | — | 0070-history.js |
| ansFollowHistory | 1761 | 9 | — | 0070-history.js |
| ansOfNow | 1771 | 7 | — | 0070-history.js |
| keepAsAns | 1780 | 15 | — | 0070-history.js |
| ansAgain | 1795 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1818 | 6 | — | 0070-history.js |
| ansNowAt | 1825 | 6 | — | 0070-history.js |
| toAsk | 1846 | 1 | — | 0070-history.js |
| askUses | 1847 | 16 | — | 0070-history.js |
| saveHistoryNow | 1864 | 1 | — | 0070-history.js |
| trimHistory | 1867 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1927 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1933 | 1 | — | 0080-elements-1.js |
| histUser | 1934 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1935 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1961 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1976 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1987 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2009 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2015 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2034 | 1 | — | 0080-elements-1.js |
| pinchApply | 2037 | 9 | — | 0080-elements-1.js |
| freezeLong | 2050 | 9 | — | 0080-elements-1.js |
| thawLong | 2059 | 1 | — | 0080-elements-1.js |
| bindPinch | 2060 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2170 | 1 | — | 0080-elements-1.js |
| makeKey | 2209 | 46 | — | 0080-elements-1.js |
| bindPress | 2258 | 25 | — | 0080-elements-1.js |
| openVarPop | 2286 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2298 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2304 | 1 | — | 0080-elements-1.js |
| symPage | 2308 | 23 | — | 0080-elements-1.js |
| symFields | 2332 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2349 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2395 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2418 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2419 | 12 | — | 0080-elements-1.js |
| foldKeys | 2438 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2454 | 35 | — | 0080-elements-1.js |
| setPage | 2489 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2502 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2515 | 9 | — | 0080-elements-1.js |
| progOn | 2535 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2536 | 4 | — | 0080-elements-1.js |
| progType | 2541 | 7 | — | 0080-elements-1.js |
| progInt | 2549 | 5 | — | 0080-elements-1.js |
| progParts | 2554 | 11 | — | 0080-elements-1.js |
| progBand | 2566 | 10 | progEl | 0080-elements-1.js |
| progSave | 2576 | 1 | — | 0080-elements-1.js |
| rpnClean | 2592 | 10 | — | 0080-elements-1.js |
| rpnItem | 2603 | 8 | — | 0080-elements-1.js |
| rpnLine | 2612 | 1 | — | 0080-elements-1.js |
| rpnFill | 2614 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2621 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2628 | 1 | — | 0080-elements-1.js |
| rpnSave | 2630 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2631 | 1 | — | 0080-elements-1.js |
| rpnKey | 2635 | 7 | — | 0080-elements-1.js |
| rpnArg | 2645 | 14 | — | 0080-elements-1.js |
| rpnWork | 2662 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2672 | 1 | — | 0080-elements-1.js |
| rpnTake | 2673 | 16 | — | 0080-elements-1.js |
| rpnOp | 2689 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2714 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2725 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2736 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2742 | 7 | — | 0080-elements-1.js |
| rpnShown | 2753 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2766 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2795 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2798 | 6 | — | 0080-elements-1.js |
| progRefresh | 2805 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2810 | 37 | — | 0080-elements-1.js |
| offerUndo | 2856 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2861 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2879 | 6 | — | 0080-elements-1.js |
| nfOpts | 2889 | 1 | — | 0080-elements-1.js |
| tgt | 2893 | 1 | — | 0080-elements-1.js |
| boxed | 2893 | 1 | — | 0080-elements-1.js |
| targetChanged | 2896 | 1 | — | 0080-elements-1.js |
| boxSelected | 2898 | 1 | — | 0080-elements-1.js |
| stepOver | 2900 | 1 | — | 0080-elements-1.js |
| insert | 2901 | 34 | — | 0080-elements-1.js |
| naturalKey | 2940 | 17 | — | 0080-elements-1.js |
| naturalMove | 2959 | 11 | — | 0080-elements-1.js |
| mlOn | 2978 | 1 | — | 0080-elements-1.js |
| mlSetup | 2989 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3020 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3022 | 1 | — | 0080-elements-1.js |
| mlFromField | 3026 | 22 | — | 0080-elements-1.js |
| mlPlain | 3048 | 5 | — | 0080-elements-1.js |
| mlChanged | 3055 | 9 | — | 0080-elements-1.js |
| mlText | 3064 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3065 | 2 | — | 0080-elements-1.js |
| mlWords | 3068 | 5 | — | 0080-elements-1.js |
| mlInsert | 3074 | 14 | — | 0080-elements-1.js |
| mlAction | 3089 | 8 | — | 0080-elements-1.js |
| action | 3097 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3187 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3306 | 14 | — | 0080-elements-1.js |
| autosize | 3320 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3342 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3349 | 15 | — | 0080-elements-1.js |
| revealX | 3364 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3387 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3422 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3423 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3459 | 1 | — | 0086-key-modes.js |
| kmParen | 3461 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3467 | 5 | — | 0086-key-modes.js |
| kmBuild | 3472 | 12 | — | 0086-key-modes.js |
| firstModes | 3485 | 5 | — | 0086-key-modes.js |
| kmTitle | 3490 | 1 | — | 0086-key-modes.js |
| kmChoose | 3491 | 5 | — | 0086-key-modes.js |
| kmSet | 3496 | 4 | — | 0086-key-modes.js |
| kmSync | 3501 | 23 | — | 0086-key-modes.js |
| kmLeave | 3525 | 1 | — | 0086-key-modes.js |
| focusExpr | 3526 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3540 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3559 | 9 | — | 0090-elements-2.js |
| givenExpr | 3575 | 32 | — | 0090-elements-2.js |
| normalizeField | 3607 | 7 | — | 0090-elements-2.js |
| noteField | 3624 | 9 | — | 0090-elements-2.js |
| stepField | 3633 | 13 | — | 0090-elements-2.js |
| syncTyping | 3648 | 1 | — | 0090-elements-2.js |
| exprChanged | 3649 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3670 | 1 | — | 0090-elements-2.js |
| asRead | 3671 | 1 | — | 0090-elements-2.js |
| treeProblem | 3673 | 23 | — | 0090-elements-2.js |
| isOpen | 3697 | 1 | — | 0090-elements-2.js |
| updateMathView | 3701 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3734 | 9 | — | 0090-elements-2.js |
| mathMarks | 3746 | 9 | — | 0090-elements-2.js |
| naturalSource | 3761 | 8 | — | 0090-elements-2.js |
| revealAt | 3769 | 10 | — | 0090-elements-2.js |
| revealIn | 3780 | 5 | — | 0090-elements-2.js |
| inputNotes | 3831 | 72 | — | 0090-elements-2.js |
| withNotes | 3905 | 10 | — | 0090-elements-2.js |
| previewFor | 3917 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3942 | 9 | — | 0090-elements-2.js |
| previewRefs | 3954 | 9 | — | 0090-elements-2.js |
| stopPreview | 3965 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3966 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4005 | 17 | — | 0090-elements-2.js |
| resultOf | 4024 | 1 | — | 0090-elements-2.js |
| shownText | 4025 | 6 | — | 0090-elements-2.js |
| displayResult | 4031 | 7 | — | 0090-elements-2.js |
| typedAgain | 4042 | 5 | — | 0090-elements-2.js |
| copyResultText | 4047 | 5 | — | 0090-elements-2.js |
| latexOf | 4055 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4089 | 20 | — | 0090-elements-2.js |
| ungroupText | 4111 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4117 | 4 | — | 0090-elements-2.js |
| resultText | 4121 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4132 | 40 | — | 0090-elements-2.js |
| supText | 4185 | 1 | — | 0090-elements-2.js |
| topApprox | 4187 | 13 | — | 0090-elements-2.js |
| answerWords | 4203 | 6 | — | 0090-elements-2.js |
| resultLines | 4210 | 7 | — | 0090-elements-2.js |
| hasUnits | 4218 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4226 | 7 | — | 0090-elements-2.js |
| numberNodes | 4236 | 41 | — | 0090-elements-2.js |
| plainInto | 4278 | 14 | — | 0090-elements-2.js |
| groupText | 4298 | 14 | — | 0090-elements-2.js |
| mathWords | 4316 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4380 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4411 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4448 | 7 | — | 0090-elements-2.js |
| showResult | 4455 | 20 | — | 0090-elements-2.js |
| showReply | 4475 | 1 | — | 0090-elements-2.js |
| fitLines | 4478 | 34 | — | 0090-elements-2.js |
| isMathWord | 4515 | 1 | — | 0090-elements-2.js |
| mathResult | 4518 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4729 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4730 | 6 | — | 0090-elements-2.js |
| argName | 4816 | 8 | — | 0090-elements-2.js |
| argNames | 4824 | 1 | — | 0090-elements-2.js |
| kindText | 4825 | 7 | — | 0090-elements-2.js |
| localMessage | 4834 | 16 | — | 0090-elements-2.js |
| sayable | 4858 | 1 | — | 0090-elements-2.js |
| POLE | 4859 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4860 | 1 | — | 0090-elements-2.js |
| typedCall | 4862 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4866 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4877 | 1 | — | 0100-giac-1.js |
| casKind | 4881 | 4 | — | 0100-giac-1.js |
| lateReply | 4885 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4887 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4900 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4901 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4911 | 7 | — | 0100-giac-1.js |
| casHint | 4919 | 13 | — | 0100-giac-1.js |
| casLoad | 4935 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4939 | 9 | — | 0100-giac-1.js |
| casFailText | 4950 | 1 | — | 0100-giac-1.js |
| casPlain | 4957 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4958 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4963 | 6 | — | 0100-giac-1.js |
| casChecks | 4972 | 1 | — | 0100-giac-1.js |
| casSame | 4973 | 1 | — | 0100-giac-1.js |
| casClose | 4973 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4974 | 1 | — | 0100-giac-1.js |
| casCheck | 4974 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4981 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5011 | 21 | — | 0100-giac-1.js |
| casAngled | 5037 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5043 | 16 | — | 0100-giac-1.js |
| casSigned | 5062 | 9 | — | 0100-giac-1.js |
| casTry | 5072 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5220 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5243 | 65 | — | 0100-giac-1.js |
| whyNone | 5309 | 6 | — | 0100-giac-1.js |
| topArgs | 5316 | 10 | — | 0100-giac-1.js |
| orderNote | 5328 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5331 | 1 | — | 0100-giac-1.js |
| engineForm | 5332 | 1 | — | 0100-giac-1.js |
| exactAgain | 5343 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5354 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5392 | 15 | — | 0100-giac-1.js |
| quantityName | 5407 | 1 | — | 0100-giac-1.js |
| dimText | 5409 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5421 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5431 | 11 | — | 0100-giac-1.js |
| targetOf | 5443 | 19 | — | 0100-giac-1.js |
| dimSum | 5463 | 1 | — | 0100-giac-1.js |
| powersOf | 5464 | 1 | — | 0100-giac-1.js |
| sourceOf | 5466 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5485 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5486 | 1 | — | 0100-giac-1.js |
| otherKind | 5487 | 1 | — | 0100-giac-1.js |
| nearKind | 5490 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5548 | 25 | — | 0100-giac-1.js |
| showPreview | 5581 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5593 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5594 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5595 | 39 | — | 0100-giac-1.js |
| inchHint | 5637 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5651 | 1 | — | 0100-giac-1.js |
| symbolNote | 5654 | 21 | — | 0100-giac-1.js |
| inNote | 5676 | 4 | — | 0100-giac-1.js |
| inchNote | 5680 | 10 | — | 0100-giac-1.js |
| cutMessage | 5691 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5713 | 1 | — | 0100-giac-1.js |
| fieldStep | 5714 | 1 | — | 0100-giac-1.js |
| later | 5715 | 1 | — | 0100-giac-1.js |
| waits | 5716 | 1 | — | 0100-giac-1.js |
| commit | 5737 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5756 | 5 | — | 0100-giac-1.js |
| unanswered | 5763 | 7 | — | 0100-giac-1.js |
| exactCame | 5773 | 3 | — | 0100-giac-1.js |
| commitWork | 5776 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6061 | 1 | — | 0100-giac-1.js |
| keptStale | 6062 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6066 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6070 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6080 | 12 | — | 0100-giac-1.js |
| keepLine | 6092 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6133 | 20 | — | 0100-giac-1.js |
| releaseKept | 6155 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6187 | 1 | — | 0100-giac-1.js |
| keptCut | 6194 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6245 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6270 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6303 | 16 | — | 0100-giac-1.js |
| definitionKept | 6321 | 23 | — | 0100-giac-1.js |
| definitionMade | 6344 | 11 | — | 0100-giac-1.js |
| setInput | 6355 | 12 | — | 0100-giac-1.js |
| hasAns | 6373 | 1 | — | 0110-giac-2.js |
| ansResolved | 6374 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6395 | 7 | — | 0110-giac-2.js |
| announce | 6427 | 7 | — | 0110-giac-2.js |
| formBoxes | 6460 | 1 | — | 0110-giac-2.js |
| cfRow | 6462 | 1 | — | 0110-giac-2.js |
| cfCol | 6463 | 1 | — | 0110-giac-2.js |
| cfOp | 6464 | 1 | — | 0110-giac-2.js |
| cfBig | 6465 | 1 | — | 0110-giac-2.js |
| cfT | 6466 | 1 | — | 0110-giac-2.js |
| cfLbl | 6467 | 1 | — | 0110-giac-2.js |
| textWidth | 6567 | 1 | — | 0110-giac-2.js |
| cfTeX | 6569 | 1 | — | 0110-giac-2.js |
| renderTeX | 6570 | 4 | — | 0110-giac-2.js |
| scanBox | 6578 | 11 | — | 0110-giac-2.js |
| boxText | 6590 | 5 | — | 0110-giac-2.js |
| asUnknown | 6598 | 5 | — | 0110-giac-2.js |
| formUnknown | 6606 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6608 | 9 | — | 0110-giac-2.js |
| formVar | 6618 | 5 | — | 0110-giac-2.js |
| formValue | 6623 | 10 | — | 0110-giac-2.js |
| eqNames | 6634 | 4 | — | 0110-giac-2.js |
| countEq | 6638 | 1 | — | 0110-giac-2.js |
| formProblems | 6640 | 36 | — | 0110-giac-2.js |
| formMissing | 6677 | 9 | — | 0110-giac-2.js |
| openForm | 6687 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6810 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6872 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6896 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6946 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6950 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6985 | 7 | — | 0110-giac-2.js |
| showCellPos | 6992 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6997 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7026 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7036 | 1 | — | 0110-giac-2.js |
| buildEquations | 7037 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7071 | 2 | — | 0110-giac-2.js |
| removeEquation | 7073 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7084 | 6 | — | 0110-giac-2.js |
| eqSide | 7091 | 5 | — | 0110-giac-2.js |
| solveExpr | 7096 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7110 | 4 | — | 0110-giac-2.js |
| closeForm | 7114 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7126 | 4 | — | 0110-giac-2.js |
| focusBox | 7133 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7142 | 11 | — | 0110-giac-2.js |
| formEnter | 7156 | 17 | — | 0110-giac-2.js |
| formChanged | 7173 | 68 | — | 0110-giac-2.js |
| revealResult | 7245 | 14 | — | 0110-giac-2.js |
| formInsert | 7260 | 17 | — | 0110-giac-2.js |
| formCalculate | 7277 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7310 | 8 | — | 0110-giac-2.js |
| formRestore | 7318 | 8 | — | 0110-giac-2.js |
| formRemember | 7327 | 19 | — | 0110-giac-2.js |
| keepDraft | 7349 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7354 | 5 | — | 0110-giac-2.js |
| formStep | 7360 | 14 | — | 0110-giac-2.js |
| formClear | 7374 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7385 | 23 | — | 0110-giac-2.js |
| matrixCells | 7409 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7419 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7432 | 8 | — | 0110-giac-2.js |
| tableIn | 7449 | 18 | — | 0110-giac-2.js |
| splitRow | 7467 | 1 | — | 0110-giac-2.js |
| pasteValue | 7483 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7491 | 10 | — | 0110-giac-2.js |
| pastedValues | 7502 | 7 | — | 0110-giac-2.js |
| pastedCells | 7510 | 8 | — | 0110-giac-2.js |
| pasteText | 7520 | 6 | — | 0110-giac-2.js |
| clipApi | 7529 | 1 | — | 0110-giac-2.js |
| clipShow | 7532 | 4 | — | 0110-giac-2.js |
| clipLook | 7536 | 8 | — | 0110-giac-2.js |
| clipPaste | 7544 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7557 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7626 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7635 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7664 | 27 | — | 0110-giac-2.js |
| parseBlock | 7692 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7706 | 21 | — | 0110-giac-2.js |
| formPaste | 7727 | 28 | — | 0110-giac-2.js |
| splitTop | 7757 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7768 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7811 | 9 | — | 0110-giac-2.js |
| hasX | 7826 | 1 | — | 0110-giac-2.js |
| r6 | 7827 | 1 | — | 0110-giac-2.js |
| eqVars | 7828 | 4 | — | 0110-giac-2.js |
| formGraphable | 7832 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7852 | 12 | — | 0110-giac-2.js |
| around | 7864 | 1 | — | 0110-giac-2.js |
| pairText | 7866 | 1 | — | 0110-giac-2.js |
| formGraph | 7867 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7951 | 11 | — | 0120-giac-3.js |
| plotSystem | 7963 | 15 | — | 0120-giac-3.js |
| matrixRows | 7989 | 15 | — | 0120-giac-3.js |
| graphRoute | 8004 | 39 | — | 0120-giac-3.js |
| graphOf | 8043 | 23 | — | 0120-giac-3.js |
| graphLabel | 8067 | 2 | — | 0120-giac-3.js |
| plottable | 8074 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8083 | 1 | — | 0120-giac-3.js |
| beforeClose | 8085 | 4 | — | 0120-giac-3.js |
| selectBox | 8091 | 17 | — | 0120-giac-3.js |
| firstPart | 8110 | 1 | — | 0120-giac-3.js |
| referenceParts | 8124 | 1 | — | 0120-giac-3.js |
| referenceText | 8125 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8126 | 1 | — | 0120-giac-3.js |
| lineRefs | 8128 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8129 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8156 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8178 | 1 | — | 0120-giac-3.js |
| asValue | 8181 | 1 | — | 0120-giac-3.js |
| refsPut | 8183 | 23 | — | 0120-giac-3.js |
| putAns | 8212 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8223 | 1 | — | 0120-giac-3.js |
| isOwnName | 8234 | 1 | — | 0120-giac-3.js |
| ansApart | 8235 | 1 | — | 0120-giac-3.js |
| ansFixed | 8236 | 12 | — | 0120-giac-3.js |
| ansNot | 8248 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8262 | 1 | — | 0120-giac-3.js |
| hasConstant | 8295 | 4 | — | 0120-giac-3.js |
| rowValue | 8300 | 9 | — | 0120-giac-3.js |
| insertText | 8313 | 1 | — | 0120-giac-3.js |
| wrapValue | 8314 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8317 | 7 | — | 0120-giac-3.js |
| roundHowText | 8325 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8331 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8337 | 1 | — | 0120-giac-3.js |
| sureZeros | 8342 | 5 | — | 0120-giac-3.js |
| farFrom | 8348 | 8 | — | 0120-giac-3.js |
| halfUlp | 8357 | 1 | — | 0120-giac-3.js |
| keptValue | 8365 | 11 | — | 0120-giac-3.js |
| applyUnc | 8378 | 1 | — | 0120-giac-3.js |
| settlePM | 8383 | 1 | — | 0120-giac-3.js |
| settleUnc | 8388 | 24 | — | 0120-giac-3.js |
| pmRight | 8429 | 1 | — | 0120-giac-3.js |
| lossKind | 8430 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8445 | 1 | — | 0120-giac-3.js |
| lossFound | 8449 | 18 | — | 0120-giac-3.js |
| settleLoss | 8469 | 35 | — | 0120-giac-3.js |
| lossPreview | 8506 | 6 | — | 0120-giac-3.js |
| decParts | 8514 | 1 | — | 0120-giac-3.js |
| sigDigits | 8516 | 1 | — | 0120-giac-3.js |
| roundSig | 8518 | 1 | — | 0120-giac-3.js |
| decAgree | 8520 | 1 | — | 0120-giac-3.js |
| curPrecision | 8522 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8526 | 1 | — | 0120-giac-3.js |
| ansBack | 8542 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8560 | 1 | — | 0120-giac-3.js |
| bigGet | 8566 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8569 | 1 | — | 0120-giac-3.js |
| bigTried | 8570 | 1 | — | 0120-giac-3.js |
| hpGet | 8571 | 1 | — | 0120-giac-3.js |
| selUnc | 8575 | 5 | — | 0120-giac-3.js |
| lineUsable | 8581 | 1 | — | 0120-giac-3.js |
| refApprox | 8583 | 7 | — | 0120-giac-3.js |
| refineRefs | 8594 | 36 | — | 0120-giac-3.js |
| askExact | 8640 | 8 | — | 0120-giac-3.js |
| askValue | 8648 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8664 | 23 | — | 0120-giac-3.js |
| knowSure | 8689 | 26 | — | 0120-giac-3.js |
| sureRefs | 8716 | 6 | — | 0120-giac-3.js |
| lineAgain | 8727 | 1 | — | 0120-giac-3.js |
| ungrouped | 8728 | 1 | — | 0120-giac-3.js |
| bigExact | 8729 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8770 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8782 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8788 | 4 | — | 0120-giac-3.js |
| insertResult | 8793 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8832 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8841 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8843 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8849 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8850 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8858 | 1 | — | 0120-giac-3.js |
| renderHistory | 8866 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8905 | 4 | — | 0120-giac-3.js |
| drawOlder | 8909 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8924 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8928 | 12 | — | 0120-giac-3.js |
| historyItem | 8941 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9004 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9030 | 16 | — | 0120-giac-3.js |
| oneItems | 9053 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9054 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9055 | 11 | — | 0120-giac-3.js |
| oneLines | 9066 | 14 | — | 0120-giac-3.js |
| edgeFade | 9082 | 6 | — | 0120-giac-3.js |
| fadeSel | 9092 | 1 | — | 0120-giac-3.js |
| fadesIn | 9093 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9106 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9118 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9149 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9201 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9202 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9210 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9245 | 1 | — | 0120-giac-3.js |
| historyMenu | 9246 | 93 | — | 0120-giac-3.js |
| functionOfX | 9342 | 8 | — | 0120-giac-3.js |
| outerParens | 9351 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9370 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9429 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9439 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9449 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9462 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9467 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9479 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9481 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9494 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9497 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9517 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9523 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9524 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9531 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9561 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9562 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9566 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9584 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9702 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9750 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9941 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10003 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10038 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10059 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11173 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11187 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11190 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11196 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11197 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11214 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11218 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11219 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11231 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11241 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11303 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11343 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11476 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11518 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11525 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11526 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11538 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11539 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11540 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11541 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11547 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11573 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11587 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11594 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11610 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11679 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11721 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11730 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11739 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11748 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11758 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11774 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11782 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11788 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11804 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11809 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11821 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11822 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11824 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11827 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11833 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11846 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11847 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11849 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11856 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11877 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11888 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11893 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11914 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11924 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11934 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11941 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11949 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11950 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11999 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12003 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12013 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12062 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12080 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12081 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12082 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12083 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12086 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12091 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12098 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12101 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12114 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12116 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12127 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12135 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12163 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12165 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12179 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12195 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12229 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12243 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12250 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12251 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12263 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12268 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12430 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12440 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12458 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12467 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12488 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12494 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12515 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12521 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12531 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12546 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12578 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12583 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12622 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12652 | 4 | — | 0150-a-line-of-the.js |
| layers | 12656 | 17 | — | 0150-a-line-of-the.js |
| panel | 12675 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12720 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12795 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12803 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12820 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12871 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12901 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12928 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12933 | 14 | — | 0160-examples.js |
| runStarter | 12947 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12957 | 1 | — | 0160-examples.js |
| useExample | 13099 | 4 | — | 0160-examples.js |
| openExamples | 13103 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13139 | 8 | — | 0170-catalogs.js |
| readCatalog | 13154 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13220 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13228 | 7 | — | 0170-catalogs.js |
| catName | 13276 | 1 | — | 0170-catalogs.js |
| openCatalog | 13446 | 68 | — | 0170-catalogs.js |
| localName | 13519 | 8 | — | 0170-catalogs.js |
| catalogRow | 13527 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13567 | 6 | — | 0170-catalogs.js |
| argSep | 13575 | 1 | — | 0170-catalogs.js |
| syntaxText | 13576 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13587 | 4 | — | 0170-catalogs.js |
| useItem | 13591 | 5 | — | 0170-catalogs.js |
| unitText | 13634 | 5 | — | 0170-catalogs.js |
| loadSugData | 13639 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13646 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13674 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13690 | 15 | — | 0170-catalogs.js |
| unitsIn | 13707 | 14 | — | 0170-catalogs.js |
| unitNote | 13721 | 1 | — | 0170-catalogs.js |
| conversionChips | 13759 | 13 | — | 0170-catalogs.js |
| nameChips | 13774 | 40 | — | 0170-catalogs.js |
| unitCategory | 13815 | 4 | — | 0170-catalogs.js |
| showSuggest | 13819 | 11 | — | 0170-catalogs.js |
| applySuggest | 13831 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13858 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13900 | 62 | — | 0170-catalogs.js |
| argContext | 13968 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13986 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14023 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14055 | 1 | — | 0180-plot.js |
| topParts | 14057 | 12 | — | 0180-plot.js |
| topEquals | 14070 | 9 | — | 0180-plot.js |
| polarText | 14080 | 1 | — | 0180-plot.js |
| lineItems | 14082 | 28 | — | 0180-plot.js |
| equal2dKey | 14114 | 1 | — | 0180-plot.js |
| equal2dFor | 14115 | 9 | — | 0180-plot.js |
| plotItems | 14124 | 7 | — | 0180-plot.js |
| itemDefines | 14134 | 1 | — | 0180-plot.js |
| boxKind | 14149 | 1 | — | 0180-plot.js |
| tRange | 14151 | 1 | — | 0180-plot.js |
| sampleCurve | 14153 | 28 | — | 0180-plot.js |
| marchCells | 14183 | 48 | — | 0180-plot.js |
| gridAxis | 14231 | 1 | — | 0180-plot.js |
| computeImplicit | 14233 | 50 | — | 0180-plot.js |
| implicitWindow | 14284 | 8 | — | 0180-plot.js |
| shownExpr | 14295 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14307 | 1 | — | 0190-sliders.js |
| fkLetters | 14310 | 4 | — | 0190-sliders.js |
| sliderLetters | 14314 | 10 | — | 0190-sliders.js |
| withSliders | 14325 | 4 | — | 0190-sliders.js |
| sliderOf | 14332 | 9 | — | 0190-sliders.js |
| sliderSet | 14341 | 5 | — | 0190-sliders.js |
| sliderValues | 14346 | 5 | — | 0190-sliders.js |
| sliderShown | 14351 | 1 | — | 0190-sliders.js |
| sliderBox | 14354 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14482 | 22 | — | 0190-sliders.js |
| sliderGif | 14506 | 39 | — | 0190-sliders.js |
| frameWithBand | 14546 | 12 | — | 0190-sliders.js |
| closedCurve | 14560 | 6 | — | 0190-sliders.js |
| selfCrossings | 14572 | 35 | — | 0190-sliders.js |
| crossesItself | 14607 | 40 | — | 0190-sliders.js |
| polarCover | 14656 | 42 | — | 0190-sliders.js |
| overlapShare | 14698 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14738 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14769 | 1 | — | 0190-sliders.js |
| curveValue | 14770 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14791 | 23 | — | 0190-sliders.js |
| computeCurves | 14814 | 12 | — | 0190-sliders.js |
| curvesBox | 14827 | 8 | — | 0190-sliders.js |
| drawCurves | 14835 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14855 | 10 | — | 0190-sliders.js |
| openPlot | 14865 | 213 | — | 0190-sliders.js |
| openPlotWith | 15086 | 30 | — | 0190-sliders.js |
| askEngine | 15121 | 4 | — | 0190-sliders.js |
| askNumber | 15130 | 4 | — | 0190-sliders.js |
| askText | 15136 | 1 | — | 0190-sliders.js |
| withoutC | 15140 | 8 | — | 0190-sliders.js |
| applyPending | 15149 | 45 | — | 0190-sliders.js |
| compute | 15194 | 98 | — | 0190-sliders.js |
| autoView | 15292 | 50 | — | 0190-sliders.js |
| ctlRoom | 15343 | 4 | — | 0190-sliders.js |
| withoutRoom | 15348 | 5 | — | 0190-sliders.js |
| gifRoom | 15354 | 5 | — | 0190-sliders.js |
| niceStep | 15359 | 6 | — | 0190-sliders.js |
| fmt | 15366 | 7 | — | 0190-sliders.js |
| gridValues | 15375 | 8 | — | 0190-sliders.js |
| viewOk | 15384 | 4 | — | 0190-sliders.js |
| draw | 15388 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15499 | 27 | — | 0190-sliders.js |
| shortValue | 15528 | 10 | — | 0190-sliders.js |
| zoom | 15538 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15569 | 134 | — | 0190-sliders.js |
| showPoint | 15703 | 22 | — | 0190-sliders.js |
| setItems | 15726 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15758 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15806 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15807 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15812 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15828 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15832 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15833 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15848 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15877 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15891 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15916 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15978 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15983 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15984 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15986 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15990 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16002 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16016 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16022 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16031 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16057 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16075 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16099 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16111 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16120 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16123 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16125 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16133 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16153 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16176 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16184 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16186 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16200 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16226 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16228 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16234 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16249 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16257 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16259 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16279 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16302 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16308 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16315 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16337 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16368 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16374 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16384 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16416 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16436 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16438 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16448 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16466 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16474 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16481 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16498 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16510 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16523 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16525 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16530 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16536 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16537 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16539 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16540 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16547 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16557 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16565 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16617 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16638 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16643 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16651 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16666 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16698 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16767 | 65 | — | 0230-area.js |
| syncAreaBox | 16833 | 8 | — | 0230-area.js |
| setAreaOpen | 16843 | 11 | — | 0230-area.js |
| revToggled | 16856 | 11 | — | 0230-area.js |
| revFailed | 16875 | 6 | — | 0230-area.js |
| revLit | 16881 | 1 | — | 0230-area.js |
| revTo3d | 16882 | 25 | — | 0230-area.js |
| revHint | 16909 | 13 | — | 0230-area.js |
| revReady | 16924 | 7 | — | 0230-area.js |
| buildShapes | 16935 | 27 | — | 0230-area.js |
| buildShapes2d | 16962 | 1 | — | 0230-area.js |
| drawShape2d | 16965 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16977 | 23 | — | 0230-area.js |
| areaG | 17000 | 1 | — | 0230-area.js |
| areaTyped | 17004 | 1 | — | 0230-area.js |
| areaPairChanged | 17005 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17077 | 16 | — | 0230-area.js |
| findCrossings | 17097 | 44 | — | 0230-area.js |
| crossingsOver | 17144 | 12 | — | 0230-area.js |
| short | 17157 | 1 | — | 0230-area.js |
| splitRoots | 17159 | 8 | — | 0230-area.js |
| computeArea | 17170 | 12 | — | 0230-area.js |
| areaNotDrawn | 17183 | 10 | — | 0230-area.js |
| areaKey | 17194 | 4 | — | 0230-area.js |
| showAreaMode | 17198 | 7 | — | 0230-area.js |
| setAreaMode | 17205 | 11 | — | 0230-area.js |
| revealArea | 17217 | 9 | — | 0230-area.js |
| computeAreaOnly | 17227 | 95 | — | 0230-area.js |
| seriesY | 17324 | 11 | — | 0230-area.js |
| drawArea | 17335 | 88 | — | 0230-area.js |
| fmtK | 17424 | 5 | — | 0230-area.js |
| revState | 17430 | 4 | — | 0230-area.js |
| revUndoable | 17434 | 12 | — | 0230-area.js |
| revRestore | 17446 | 7 | — | 0230-area.js |
| revOpen | 17454 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17473 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17474 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17476 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17481 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17493 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17496 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17509 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17524 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17573 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17580 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17587 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17598 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17621 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17642 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17656 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17666 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17670 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17725 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17727 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17873 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17900 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17991 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18137 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18169 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18182 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18198 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18199 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18201 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18213 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18226 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18233 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18237 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18248 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18454 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18471 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18637 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18655 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18658 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18682 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18702 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18709 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18734 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18747 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18813 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18926 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18961 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18974 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19004 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19026 | 1 | — | 0260-volume.js |
| shapeTo3d | 19028 | 7 | — | 0260-volume.js |
| buildVolume3d | 19035 | 146 | — | 0260-volume.js |
| volumeAuto | 19183 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19195 | 7 | — | 0260-volume.js |
| drawSphere | 19204 | 26 | — | 0260-volume.js |
| clearVolume | 19231 | 8 | — | 0260-volume.js |
| setVolumeShade | 19241 | 15 | — | 0260-volume.js |
| solidNow | 19264 | 7 | — | 0260-volume.js |
| showSolidValues | 19271 | 17 | — | 0260-volume.js |
| solidRefresh | 19289 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19294 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19301 | 30 | — | 0260-volume.js |
| volumeSetup | 19332 | 10 | — | 0260-volume.js |
| realRegion | 19352 | 10 | — | 0260-volume.js |
| findRealRegion | 19362 | 58 | — | 0260-volume.js |
| signChanges | 19421 | 9 | — | 0260-volume.js |
| polar | 19430 | 1 | — | 0260-volume.js |
| regionExpr | 19433 | 6 | — | 0260-volume.js |
| regionNumeric | 19441 | 10 | — | 0260-volume.js |
| regionDigits | 19452 | 1 | — | 0260-volume.js |
| regionExact | 19458 | 1 | — | 0260-volume.js |
| regionIntegral | 19461 | 8 | — | 0260-volume.js |
| aboutValue | 19470 | 1 | — | 0260-volume.js |
| computeVolume | 19473 | 32 | — | 0260-volume.js |
| encOffer | 19508 | 9 | — | 0260-volume.js |
| computeSurface | 19519 | 71 | — | 0260-volume.js |
| encD | 19613 | 1 | — | 0260-volume.js |
| encGrid | 19615 | 5 | — | 0260-volume.js |
| encParts | 19621 | 22 | — | 0260-volume.js |
| encEdge | 19645 | 14 | — | 0260-volume.js |
| nearSimples | 19660 | 12 | — | 0260-volume.js |
| nearSimple | 19672 | 1 | — | 0260-volume.js |
| shiftSq | 19674 | 1 | — | 0260-volume.js |
| encValues | 19676 | 1 | — | 0260-volume.js |
| encRound | 19678 | 39 | — | 0260-volume.js |
| encRect | 19719 | 33 | — | 0260-volume.js |
| encSum | 19754 | 28 | — | 0260-volume.js |
| encNumeric | 19784 | 6 | — | 0260-volume.js |
| encText | 19791 | 12 | — | 0260-volume.js |
| encExpr | 19805 | 13 | — | 0260-volume.js |
| encIntegral | 19820 | 20 | — | 0260-volume.js |
| encRegion | 19843 | 34 | — | 0260-volume.js |
| computeEnclosed | 19878 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19968 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19969 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19982 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19994 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20015 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20017 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20117 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20190 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20207 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20207 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20209 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20217 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20232 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20240 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20246 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20281 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20291 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20303 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20387 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20393 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20402 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20481 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20483 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20492 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20517 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20548 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20614 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20634 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20647 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20658 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20659 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20665 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20723 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20724 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20724 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20725 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20726 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20727 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20728 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20765 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20779 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20780 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20786 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20810 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20819 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20854 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20861 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20864 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20871 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20889 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20896 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20924 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20930 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20931 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21121 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21134 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21184 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21192 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21208 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21242 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21260 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21261 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21268 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21274 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21286 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21291 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21306 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21325 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21346 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21396 | 10 | — | 0290-3d-plot-1.js |
| labText | 21407 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21410 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21411 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21422 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21437 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21442 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21461 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21476 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21505 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21507 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21509 | 1 | — | 0290-3d-plot-1.js |
| digits | 21511 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21521 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21525 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21532 | 29 | — | 0290-3d-plot-1.js |
| digText | 21562 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21571 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21573 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21575 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21579 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21591 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21671 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21680 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21696 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21703 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21876 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21903 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21932 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21953 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21965 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21978 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21991 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22049 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22052 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22081 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22159 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22190 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22231 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22276 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22283 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22289 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22298 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22303 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22309 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22310 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22311 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22315 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22316 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22317 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22325 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22377 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22401 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22458 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22488 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22521 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22545 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22552 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22611 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22618 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22829 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22848 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22891 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22894 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22895 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22897 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22901 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22907 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23022 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23071 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23091 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23226 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23239 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23296 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23417 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23582 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23625 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23826 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23847 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23849 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23860 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23879 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23910 | 1 | — | 0310-3d-plot-3.js |
| pp | 23912 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23915 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23922 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23932 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23939 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23977 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24017 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24025 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24032 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24062 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24064 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24071 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24088 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24102 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24177 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24292 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24362 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24391 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24444 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24469 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24528 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24540 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24792 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24796 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25583 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25596 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25617 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25648 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25868 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25869 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25871 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25880 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25881 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25883 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25886 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25887 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25893 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25904 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25905 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25918 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25951 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25965 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25985 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26008 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26032 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26052 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26069 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26074 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26080 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26094 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26095 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26112 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26138 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26152 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26176 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26189 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26216 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26759 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26765 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26769 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26770 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26771 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26777 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26796 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26854 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26858 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26864 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26872 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26885 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27090 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27147 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27150 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27153 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27154 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27155 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27181 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27188 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27200 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27209 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27229 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27252 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27258 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27262 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27281 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27319 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27363 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27397 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27399 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27400 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27406 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27408 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27420 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27433 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27445 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27456 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27475 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27488 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27510 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27517 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27529 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27534 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27579 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27607 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27622 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27670 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27918 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27943 | 14 | — | 0380-user-definitions.js |
| noteNames | 27958 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27977 | 8 | — | 0380-user-definitions.js |
| noArgument | 27986 | 1 | — | 0380-user-definitions.js |
| savedForm | 27988 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27993 | 30 | — | 0380-user-definitions.js |
| renameDef | 28027 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28038 | 5 | — | 0380-user-definitions.js |
| defsNow | 28076 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28082 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28098 | 1 | — | 0380-user-definitions.js |
| openDefs | 28099 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28254 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28262 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28281 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28309 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28319 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28320 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28329 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28340 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28350 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28394 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28415 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28427 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28440 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28453 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28454 | 28 | — | 0400-history-search-selection.js |
| selKey | 28487 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28488 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28512 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28537 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28545 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28574 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28581 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28595 | 15 | — | 0400-history-search-selection.js |
| selMore | 28610 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28683 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28688 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28700 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28701 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28717 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28726 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28756 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28770 | 7 | — | 0410-memory-keys.js |
| showMemory | 28777 | 11 | — | 0410-memory-keys.js |
| memOp | 28794 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28813 | 1 | — | 0410-memory-keys.js |
| memRecall | 28822 | 3 | — | 0410-memory-keys.js |
| memAdd | 28827 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28897 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28911 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28928 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28933 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28950 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28960 | 5 | — | 0420-what-is-new.js |
| CARDS | 28967 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28975 | 5 | — | 0420-what-is-new.js |
| closeNews | 28982 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28983 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29027 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29050 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29051 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29054 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29065 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29067 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29095 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29101 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29109 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29114 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29123 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29173 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29175 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29191 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29201 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29211 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29219 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29221 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29242 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29264 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29282 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29291 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29308 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29311 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29317 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29326 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29336 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29347 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29372 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29376 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29383 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29404 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29405 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29419 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29425 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29431 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29446 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29550 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29557 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29585 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29591 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29600 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29607 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29614 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29620 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29625 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29630 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29631 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29632 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29641 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29646 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29657 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29664 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29688 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29691 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29708 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29739 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29749 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29754 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29757 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29760 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29764 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29775 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29794 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30016 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30033 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30035 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30043 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30047 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30054 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30063 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30070 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30077 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30100 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30101 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30105 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30117 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30131 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30193 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30226 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30313 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30326 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30363 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30365 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30367 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30370 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30377 | 1 | — | 0440-everyday-calculations.js |
| grown | 30380 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30382 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30461 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30463 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30502 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30509 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30511 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30512 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30514 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30514 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30516 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30518 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30521 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30525 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30525 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30527 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30528 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30529 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30531 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30533 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30546 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30550 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30551 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30555 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30614 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30624 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30634 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30732 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30806 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30855 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30932 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30976 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30986 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31046 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31053 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31055 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31075 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31076 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31077 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31079 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31082 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31083 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31129 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31144 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31148 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31154 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31160 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31207 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31223 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31225 | 5 | — | 0460-statistics-1.js |
| statNum | 31231 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31246 | 5 | — | 0460-statistics-1.js |
| statVal | 31255 | 4 | — | 0460-statistics-1.js |
| statPlain | 31267 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31278 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31290 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31302 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31315 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31322 | 4 | — | 0460-statistics-1.js |
| statMedian | 31332 | 1 | — | 0460-statistics-1.js |
| statSum | 31336 | 5 | — | 0460-statistics-1.js |
| statOne | 31342 | 17 | — | 0460-statistics-1.js |
| allSame | 31362 | 1 | — | 0460-statistics-1.js |
| statLine | 31365 | 17 | — | 0460-statistics-1.js |
| statR2 | 31384 | 10 | — | 0460-statistics-1.js |
| statModels | 31395 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31512 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31526 | 1 | — | 0460-statistics-1.js |
| notePut | 31527 | 1 | — | 0460-statistics-1.js |
| noteSum | 31528 | 1 | — | 0460-statistics-1.js |
| cellPut | 31531 | 1 | — | 0460-statistics-1.js |
| cellSum | 31532 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31533 | 21 | — | 0460-statistics-1.js |
| slipKey | 31582 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31584 | 155 | — | 0460-statistics-1.js |
| importDecode | 31756 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31774 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31795 | 7 | — | 0460-statistics-1.js |
| importParse | 31803 | 33 | — | 0460-statistics-1.js |
| importFailText | 31836 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31850 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31865 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31941 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31965 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31971 | 2 | — | 0460-statistics-1.js |
| noteWord | 31975 | 1 | — | 0460-statistics-1.js |
| noteUses | 31977 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31991 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32681 | 9 | — | 0470-statistics-2.js |
| DISTS | 32691 | 7 | — | 0470-statistics-2.js |
| distCheck | 32700 | 7 | — | 0470-statistics-2.js |
| distPdf | 32708 | 14 | — | 0470-statistics-2.js |
| distMoments | 32743 | 7 | — | 0470-statistics-2.js |
| distRange | 32750 | 8 | — | 0470-statistics-2.js |
| distExpr | 32764 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32779 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32799 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32842 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32870 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32886 | 8 | — | 0470-statistics-2.js |
| tickNum | 32894 | 1 | — | 0470-statistics-2.js |
| binStep | 32898 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32909 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32911 | 1 | — | 0470-statistics-2.js |
| statsNow | 32917 | 1 | — | 0470-statistics-2.js |
| statsWith | 32924 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32936 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32959 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32973 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33727 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33733 | 5 | — | 0470-statistics-2.js |
| unitKind | 33751 | 1 | — | 0470-statistics-2.js |
| convUnits | 33754 | 1 | — | 0470-statistics-2.js |
| unitShort | 33756 | 1 | — | 0470-statistics-2.js |
| unitName | 33758 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33760 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33761 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33763 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33765 | 4 | — | 0470-statistics-2.js |
| plainText | 33775 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33777 | 6 | — | 0470-statistics-2.js |
| currencySign | 33784 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33791 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33793 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33796 | 1 | — | 0470-statistics-2.js |
| unitParts | 33798 | 13 | — | 0470-statistics-2.js |
| unitWords | 33812 | 1 | — | 0470-statistics-2.js |
| unitFind | 33814 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33836 | 33 | — | 0470-statistics-2.js |
| openConverter | 33871 | 5 | — | 0470-statistics-2.js |
| convertPane | 33883 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33890 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34354 | 1 | — | 0480-tools-1.js |
| toolMatches | 34355 | 6 | — | 0480-tools-1.js |
| toolTexts | 34366 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34379 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34388 | 4 | — | 0480-tools-1.js |
| toolMoment | 34397 | 1 | — | 0480-tools-1.js |
| toolCopy | 34398 | 1 | — | 0480-tools-1.js |
| toolKeep | 34399 | 1 | — | 0480-tools-1.js |
| toolMemo | 34401 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34402 | 1 | — | 0480-tools-1.js |
| itApi | 34403 | 8 | — | 0480-tools-1.js |
| loadCAD | 34412 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34418 | 4 | — | 0480-tools-1.js |
| cadApi | 34422 | 12 | — | 0480-tools-1.js |
| openCAD | 34434 | 4 | — | 0480-tools-1.js |
| pickCad | 34440 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34465 | 8 | — | 0480-tools-1.js |
| cadArrived | 34473 | 26 | — | 0480-tools-1.js |
| loadAR | 34500 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34503 | 4 | — | 0480-tools-1.js |
| arApi | 34509 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34516 | 3 | — | 0480-tools-1.js |
| loadTech | 34522 | 4 | — | 0480-tools-1.js |
| jsonOf | 34526 | 1 | — | 0480-tools-1.js |
| techApi | 34527 | 23 | — | 0480-tools-1.js |
| openTech | 34550 | 3 | — | 0480-tools-1.js |
| openToolLine | 34554 | 1 | — | 0480-tools-1.js |
| itKindOf | 34559 | 17 | — | 0480-tools-1.js |
| itWork | 34576 | 4 | — | 0480-tools-1.js |
| itPreview | 34581 | 8 | — | 0480-tools-1.js |
| itCommit | 34590 | 13 | — | 0480-tools-1.js |
| updateItBand | 34606 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34622 | 3 | — | 0480-tools-1.js |
| useTool | 34625 | 11 | — | 0480-tools-1.js |
| toolRow | 34636 | 5 | — | 0480-tools-1.js |
| openTools | 34641 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34707 | 2 | — | 0480-tools-1.js |
| PV | 34710 | 23 | — | 0480-tools-1.js |
| PHYS | 34735 | 146 | — | 0480-tools-1.js |
| typedSig | 34883 | 8 | — | 0480-tools-1.js |
| sigRound | 34895 | 17 | — | 0480-tools-1.js |
| unitShow | 34913 | 1 | — | 0480-tools-1.js |
| supNum | 34914 | 1 | — | 0480-tools-1.js |
| unitDim | 34917 | 8 | — | 0480-tools-1.js |
| closedExpr | 34928 | 1 | — | 0480-tools-1.js |
| physValue | 34929 | 16 | — | 0480-tools-1.js |
| physParse | 34946 | 6 | — | 0480-tools-1.js |
| physAsk | 34965 | 1 | — | 0480-tools-1.js |
| physGate | 34967 | 21 | — | 0480-tools-1.js |
| physSolve | 34988 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35040 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35237 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35238 | 1 | — | 0480-tools-1.js |
| prRng | 35241 | 5 | — | 0480-tools-1.js |
| prGcd | 35246 | 1 | — | 0480-tools-1.js |
| prQ | 35247 | 1 | — | 0480-tools-1.js |
| prQtext | 35248 | 1 | — | 0480-tools-1.js |
| prPoly | 35251 | 9 | — | 0480-tools-1.js |
| prMake | 35261 | 75 | — | 0480-tools-1.js |
| prSteps | 35337 | 1 | — | 0480-tools-1.js |
| prAsk | 35338 | 6 | — | 0480-tools-1.js |
| prAnswer | 35345 | 8 | — | 0480-tools-1.js |
| prParts | 35354 | 7 | — | 0480-tools-1.js |
| prJudge | 35362 | 23 | — | 0480-tools-1.js |
| prHint | 35386 | 11 | — | 0480-tools-1.js |
| prRedo | 35397 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35398 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35399 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35403 | 2 | — | 0480-tools-1.js |
| prIsIT | 35405 | 1 | — | 0480-tools-1.js |
| prSub | 35406 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35407 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35408 | 76 | — | 0480-tools-1.js |
| prAskIT | 35484 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35510 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35522 | 18 | — | 0480-tools-1.js |
| prHintIT | 35541 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35569 | 32 | — | 0480-tools-1.js |
| itGoName | 35717 | 6 | — | 0490-tools-2.js |
| itGo | 35723 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35728 | 23 | — | 0490-tools-2.js |
| openITIndex | 35751 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35765 | 13 | — | 0490-tools-2.js |
| prPrint | 35778 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35788 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35898 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35982 | 1 | — | 0490-tools-2.js |
| cardOf | 35991 | 1 | — | 0490-tools-2.js |
| levelName | 35992 | 1 | — | 0490-tools-2.js |
| openLearn | 35993 | 30 | — | 0490-tools-2.js |
| cardGraph | 36024 | 37 | — | 0490-tools-2.js |
| cardExample | 36065 | 18 | — | 0490-tools-2.js |
| cardSection | 36083 | 1 | — | 0490-tools-2.js |
| symLearned | 36100 | 1 | — | 0490-tools-2.js |
| symDictInto | 36101 | 25 | — | 0490-tools-2.js |
| symExample | 36130 | 7 | — | 0490-tools-2.js |
| symSlider | 36138 | 28 | — | 0490-tools-2.js |
| openSymCard | 36167 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36194 | 33 | — | 0490-tools-2.js |
| openCard | 36228 | 34 | — | 0490-tools-2.js |
| autoArgs | 36263 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36264 | 27 | — | 0490-tools-2.js |
| keyWhere | 36295 | 8 | — | 0490-tools-2.js |
| howShown | 36303 | 1 | — | 0490-tools-2.js |
| howGo | 36304 | 1 | — | 0490-tools-2.js |
| howRow | 36305 | 9 | — | 0490-tools-2.js |
| cardForLine | 36315 | 24 | — | 0490-tools-2.js |
| cardKeys | 36340 | 1 | — | 0490-tools-2.js |
| cardHow | 36345 | 7 | — | 0490-tools-2.js |
| lsE | 36353 | 1 | — | 0490-tools-2.js |
| lsS | 36354 | 1 | — | 0490-tools-2.js |
| ownText | 36356 | 1 | — | 0490-tools-2.js |
| lessonFill | 36367 | 10 | — | 0490-tools-2.js |
| prHow | 36379 | 1 | — | 0490-tools-2.js |
| unitSheet | 36382 | 10 | — | 0490-tools-2.js |
| newestLine | 36395 | 1 | — | 0490-tools-2.js |
| openToolId | 36396 | 1 | — | 0490-tools-2.js |
| open3dTry | 36397 | 7 | — | 0490-tools-2.js |
| needLine | 36404 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36405 | 36 | — | 0490-tools-2.js |
| openAppCard | 36441 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36460 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36465 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36473 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36485 | 8 | — | 0500-lists.js |
| openLists | 36493 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36517 | 2 | — | 0510-result-actions.js |
| copyActs | 36519 | 1 | — | 0510-result-actions.js |
| valueSheet | 36520 | 6 | — | 0510-result-actions.js |
| resultSheet | 36534 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36547 | 7 | — | 0510-result-actions.js |
| keepResult | 36562 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36572 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36748 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36956 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36998 | 1 | — | 0520-settings.js |
| updateChips | 36999 | 12 | — | 0520-settings.js |
| fitBar | 37019 | 6 | — | 0520-settings.js |
| fitEntry | 37044 | 27 | — | 0520-settings.js |
| fieldInSight | 37073 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37083 | 10 | — | 0520-settings.js |
| precisionOther | 37094 | 6 | — | 0520-settings.js |
| cycle | 37100 | 7 | — | 0520-settings.js |
| quickNow | 37111 | 1 | — | 0520-settings.js |
| quickSheet | 37112 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37134 | 6 | — | 0520-settings.js |
| saveSettings | 37145 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37163 | 5 | — | 0530-about.js |
| shareApp | 37169 | 6 | — | 0530-about.js |
| sendFeedback | 37177 | 9 | — | 0530-about.js |
| openAbout | 37186 | 53 | — | 0530-about.js |
| loadLicenses | 37240 | 10 | — | 0530-about.js |
| openLicenses | 37250 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37279 | 1 | — | 0540-pro.js |
| proPrompt | 37285 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37322 | 5 | — | 0540-pro.js |
| openTerms | 37330 | 1 | — | 0540-pro.js |
| cautionLine | 37336 | 4 | — | 0540-pro.js |
| joinSentences | 37341 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37346 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37358 | 1 | — | 0540-pro.js |
| PRO_LINE | 37360 | 24 | — | 0540-pro.js |
| PRO_INFO | 37385 | 32 | — | 0540-pro.js |
| proFeatures | 37421 | 7 | — | 0540-pro.js |
| proIco | 37451 | 6 | — | 0540-pro.js |
| freeFeatures | 37458 | 6 | — | 0540-pro.js |
| openPro | 37464 | 7 | — | 0540-pro.js |
| proStrip | 37475 | 18 | — | 0540-pro.js |
| fillPro | 37493 | 78 | — | 0540-pro.js |
| buyPro | 37571 | 4 | — | 0540-pro.js |
| restorePro | 37575 | 5 | — | 0540-pro.js |
| proChanged | 37581 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37597 | 30 | — | 0550-export.js |
| plainNumber | 37632 | 4 | — | 0550-export.js |
| clearHistImport | 37644 | 4 | histImport | 0550-export.js |
| importHistory | 37648 | 6 | histImport | 0550-export.js |
| csvContext | 37669 | 6 | — | 0550-export.js |
| readContext | 37675 | 13 | — | 0550-export.js |
| mapSnapshot | 37688 | 1 | — | 0550-export.js |
| fitFormOk | 37693 | 1 | — | 0550-export.js |
| histArith | 37694 | 1 | — | 0550-export.js |
| histValueOk | 37695 | 1 | — | 0550-export.js |
| saysExact | 37698 | 1 | — | 0550-export.js |
| keptValueOk | 37699 | 1 | — | 0550-export.js |
| histDec | 37707 | 1 | — | 0550-export.js |
| histKindCell | 37715 | 1 | — | 0550-export.js |
| histValueCell | 37723 | 1 | — | 0550-export.js |
| histSolFits | 37726 | 9 | — | 0550-export.js |
| histValueFits | 37738 | 21 | — | 0550-export.js |
| histToolFromFile | 37763 | 15 | — | 0550-export.js |
| exprForm | 37782 | 1 | — | 0550-export.js |
| histKeyExpr | 37783 | 1 | — | 0550-export.js |
| histFromComma | 37785 | 7 | — | 0550-export.js |
| histFromFile | 37796 | 6 | — | 0550-export.js |
| histExprFromFile | 37805 | 4 | — | 0550-export.js |
| histMinute | 37811 | 1 | — | 0550-export.js |
| histFileSame | 37824 | 23 | — | 0550-export.js |
| histAnswerKey | 37850 | 6 | — | 0550-export.js |
| histSameLine | 37859 | 2 | — | 0550-export.js |
| renumberRead | 37865 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37880 | 6 | — | 0550-export.js |
| parseHistoryFile | 37887 | 98 | — | 0550-export.js |
| histCsvKey | 38010 | 1 | — | 0550-export.js |
| readHistoryFile | 38019 | 85 | histPinned | 0550-export.js |
| historyFileText | 38108 | 1 | — | 0550-export.js |
| exportHistory | 38111 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38135 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38140 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38148 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38158 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38164 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38173 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38191 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38221 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38244 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38256 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38267 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38305 | 7 | — | 0570-back-pause.js |
| resetKeys | 38316 | 5 | — | 0570-back-pause.js |
| resetSheet | 38321 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38346 | 12 | — | 0570-back-pause.js |
| undoReady | 38360 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38364 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38366 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38369 | 7 | — | 0570-back-pause.js |
| resetAll | 38376 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38406 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38415 | 23 | — | 0570-back-pause.js |
| defsOf | 38438 | 1 | — | 0570-back-pause.js |
| namesGone | 38440 | 10 | — | 0570-back-pause.js |
| putBackLater | 38453 | 7 | — | 0570-back-pause.js |
| lostSheet | 38462 | 10 | — | 0570-back-pause.js |
| resetUndo | 38472 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38533 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38542 | 4 | — | 0570-back-pause.js |
| plainObj | 38546 | 1 | — | 0570-back-pause.js |
| keptInner | 38548 | 1 | — | 0570-back-pause.js |
| nameOk | 38550 | 1 | — | 0570-back-pause.js |
| textOk | 38551 | 1 | — | 0570-back-pause.js |
| defVarOk | 38552 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38553 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38556 | 2 | — | 0570-back-pause.js |
| backupValue | 38559 | 57 | — | 0570-back-pause.js |
| backupCheck | 38619 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38668 | 4 | — | 0570-back-pause.js |
| utf8Size | 38693 | 10 | — | 0570-back-pause.js |
| megabytes | 38703 | 1 | — | 0570-back-pause.js |
| groupedInt | 38704 | 1 | — | 0570-back-pause.js |
| backupOver | 38706 | 35 | — | 0570-back-pause.js |
| backupData | 38742 | 24 | — | 0570-back-pause.js |
| backupExport | 38766 | 31 | — | 0570-back-pause.js |
| backupSaved | 38798 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38812 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38830 | 13 | — | 0570-back-pause.js |
| backupArrived | 38844 | 7 | — | 0570-back-pause.js |
| backupSheet | 38852 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38882 | 1 | — | 0570-back-pause.js |
| defineEach | 38884 | 13 | — | 0570-back-pause.js |
| backupApply | 38897 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38948 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38949 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38982 | 3 | — | 0580-boot.js |
| activeSkin | 38985 | 1 | — | 0580-boot.js |
| skinFace | 38987 | 6 | — | 0580-boot.js |
| openSettingAt | 38994 | 8 | — | 0580-boot.js |
| openThemes | 39003 | 5 | — | 0580-boot.js |
| closeSkinTip | 39013 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39014 | 21 | skinTip | 0580-boot.js |
| tellBars | 39038 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39048 | 7 | — | 0580-boot.js |
| addKeyHint | 39056 | 4 | — | 0580-boot.js |
| syncKeyHints | 39060 | 6 | — | 0580-boot.js |
| fitKeyHints | 39068 | 13 | — | 0580-boot.js |
| applyTheme | 39082 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39113 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39138 | 19 | — | 0580-boot.js |
| chooseLanguage | 39160 | 5 | — | 0580-boot.js |
| langAutoLabel | 39166 | 5 | — | 0580-boot.js |
| langAutoNote | 39171 | 1 | — | 0580-boot.js |
| setLanguage | 39172 | 25 | — | 0580-boot.js |
| laterScript | 39225 | 21 | — | 0580-boot.js |
| holdTaps | 39247 | 8 | — | 0580-boot.js |
| boot | 39255 | 33 | — | 0580-boot.js |
| startupMark | 39293 | 8 | — | 0580-boot.js |
| startEngine | 39308 | 44 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39352 | 7 | — | 0580-boot.js |
