# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,758、ページの関数の一番上の関数 1,824、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25070 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33299 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32294 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26490 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6004 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34222 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24814 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27945 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30079 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15137 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37084 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18522 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27160 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23899 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9991 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21205 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35373 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22892 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21977 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18745 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12515 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23691 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31887 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28381 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19309 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35068 | 146 | tools | 0480-tools-1.js |
| revShells | 18001 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18265 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5300 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15841 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12685 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1947 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2942 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1768 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11733 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1954 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2447 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28562 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9099 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2909 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28675 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32166 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1951 | 61 | 2 | keepLine, releaseKept |
| histSel | 1928 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1956 | 8 | 2 | liveCell, liveCellOff |
| page | 2238 | 8 | 2 | setPage, settingsChanged |
| sugData | 13877 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1930 | 5 | 2 | memAdd, memOp |
| backupTip | 39284 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1928 | 4 | 2 | closeNews, showNews |
| fromBand | 1957 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5926 | 4 | 2 | commit, commitWork |
| stopping | 5926 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39349 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1928 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1956 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2027 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| livePending | 1955 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3741 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5926 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13198 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13877 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37978 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38592 | 1 | 2 | fileSaved, saveText |
| S | 966 | 81 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 31 | 1 | applyNumFmt |
| engineReady | 3741 | 13 | 1 | tryEngine |
| ansNos | 1786 | 10 | 1 | setAnsNos |
| PRO | 1326 | 6 | 1 | proChanged |
| dualKeys | 2447 | 6 | 1 | applyDualKeys |
| keysFolded | 2491 | 6 | 1 | foldKeys |
| rpnKeys | 2402 | 5 | 1 | buildKeypad |
| histTouching | 1970 | 4 | 1 | histTouchEnd |
| digitsSeen | 29495 | 4 | 1 | digitsMark |
| histReveal | 1960 | 3 | 1 | revealHistLine |
| pinch | 2087 | 3 | 1 | bindPinch |
| engineName | 37490 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| liveRes | 1955 | 2 | 1 | showPreview |
| progEl | 2619 | 2 | 1 | progBand |
| rpnEl | 2819 | 2 | 1 | rpnPaint |
| previewTimer | 3741 | 2 | 1 | exprChanged |
| busyTimer | 5926 | 2 | 1 | commitWork |
| flashTimer | 6297 | 2 | 1 | flashRecorded |
| iRad | 16255 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 600 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 895 | 1 | — | 0040-settings.js |
| clampText | 896 | 1 | — | 0040-settings.js |
| textFactor | 897 | 1 | — | 0040-settings.js |
| textScale | 898 | 1 | — | 0040-settings.js |
| histScale | 899 | 1 | — | 0040-settings.js |
| wrapMode | 907 | 1 | — | 0040-settings.js |
| wrapChars | 908 | 1 | — | 0040-settings.js |
| applyWrap | 909 | 5 | — | 0040-settings.js |
| applyTextSize | 918 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 934 | 5 | refitT | 0040-settings.js |
| setTextFactor | 941 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1017 | 4 | — | 0050-number-format.js |
| localeFormat | 1024 | 11 | — | 0050-number-format.js |
| groupLike | 1042 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1057 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1099 | 14 | — | 0050-number-format.js |
| isDigit | 1113 | 1 | — | 0050-number-format.js |
| dotInComma | 1115 | 1 | — | 0050-number-format.js |
| ungroupDots | 1121 | 5 | — | 0050-number-format.js |
| unApart | 1129 | 1 | — | 0050-number-format.js |
| toInternal | 1130 | 12 | — | 0050-number-format.js |
| basedPoint | 1143 | 1 | — | 0050-number-format.js |
| toDisplay | 1148 | 1 | — | 0050-number-format.js |
| answerDisplay | 1150 | 1 | — | 0050-number-format.js |
| withSigns | 1151 | 7 | — | 0050-number-format.js |
| displayed | 1158 | 8 | — | 0050-number-format.js |
| mathSource | 1183 | 13 | — | 0050-number-format.js |
| commaMath | 1197 | 17 | — | 0050-number-format.js |
| decSign | 1215 | 1 | — | 0050-number-format.js |
| digitSpaces | 1227 | 27 | — | 0050-number-format.js |
| groupedRun | 1257 | 11 | — | 0050-number-format.js |
| barsProblem | 1271 | 5 | — | 0050-number-format.js |
| formatProblem | 1277 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1327 | 8 | — | 0060-pro.js |
| proOffered | 1335 | 1 | — | 0060-pro.js |
| hasPro | 1336 | 1 | — | 0060-pro.js |
| proGate | 1407 | 6 | — | 0060-pro.js |
| maxPrecision | 1413 | 1 | — | 0060-pro.js |
| try3dLeft | 1423 | 4 | — | 0060-pro.js |
| can3d | 1427 | 1 | — | 0060-pro.js |
| may3d | 1429 | 1 | — | 0060-pro.js |
| open3dOk | 1431 | 6 | — | 0060-pro.js |
| startTry3d | 1437 | 6 | — | 0060-pro.js |
| endTry3d | 1444 | 7 | — | 0060-pro.js |
| showTry3d | 1451 | 1 | — | 0060-pro.js |
| trycadLeft | 1456 | 1 | — | 0060-pro.js |
| trycadMark | 1460 | 1 | — | 0060-pro.js |
| trycadWasOn | 1461 | 1 | — | 0060-pro.js |
| cadOk | 1462 | 12 | — | 0060-pro.js |
| endTrycad | 1474 | 6 | — | 0060-pro.js |
| left3d | 1482 | 6 | — | 0060-pro.js |
| reviewApi | 1512 | 4 | — | 0060-pro.js |
| reviewRec | 1516 | 1 | — | 0060-pro.js |
| installTime | 1524 | 6 | — | 0060-pro.js |
| reviewWhy | 1531 | 22 | — | 0060-pro.js |
| reviewMoment | 1554 | 6 | — | 0060-pro.js |
| askReview | 1560 | 6 | — | 0060-pro.js |
| reviewNote | 1566 | 1 | — | 0060-pro.js |
| noteUse | 1572 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1577 | 9 | — | 0060-pro.js |
| reviewDone | 1587 | 7 | — | 0060-pro.js |
| decimalsOnly | 1601 | 1 | — | 0060-pro.js |
| withFraction | 1603 | 1 | — | 0060-pro.js |
| optsFor | 1604 | 4 | — | 0060-pro.js |
| addNotes | 1611 | 4 | — | 0060-pro.js |
| exactBeside | 1618 | 4 | — | 0060-pro.js |
| plainerForms | 1622 | 19 | — | 0060-pro.js |
| engineOpts | 1641 | 7 | — | 0060-pro.js |
| timeLimit | 1673 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1691 | 14 | — | 0070-history.js |
| histLineCheck | 1733 | 16 | — | 0070-history.js |
| validAnsNo | 1749 | 1 | — | 0070-history.js |
| histNoOf | 1767 | 1 | — | 0070-history.js |
| numberLines | 1770 | 6 | histNo | 0070-history.js |
| ansSkip | 1785 | 1 | — | 0070-history.js |
| setAnsNos | 1794 | 4 | ansNos | 0070-history.js |
| ansOf | 1800 | 13 | — | 0070-history.js |
| ansFollowHistory | 1815 | 9 | — | 0070-history.js |
| ansOfNow | 1825 | 7 | — | 0070-history.js |
| keepAsAns | 1834 | 15 | — | 0070-history.js |
| ansAgain | 1849 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1872 | 6 | — | 0070-history.js |
| ansNowAt | 1879 | 6 | — | 0070-history.js |
| toAsk | 1900 | 1 | — | 0070-history.js |
| askUses | 1901 | 16 | — | 0070-history.js |
| saveHistoryNow | 1918 | 1 | — | 0070-history.js |
| trimHistory | 1921 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1981 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1987 | 1 | — | 0080-elements-1.js |
| histUser | 1988 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1989 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2015 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2030 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2041 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2063 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2069 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2088 | 1 | — | 0080-elements-1.js |
| pinchApply | 2091 | 9 | — | 0080-elements-1.js |
| freezeLong | 2104 | 9 | — | 0080-elements-1.js |
| thawLong | 2113 | 1 | — | 0080-elements-1.js |
| bindPinch | 2114 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2224 | 1 | — | 0080-elements-1.js |
| makeKey | 2263 | 46 | — | 0080-elements-1.js |
| bindPress | 2312 | 25 | — | 0080-elements-1.js |
| openVarPop | 2340 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2352 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2358 | 1 | — | 0080-elements-1.js |
| symPage | 2362 | 23 | — | 0080-elements-1.js |
| symFields | 2386 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2403 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2449 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2472 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2473 | 12 | — | 0080-elements-1.js |
| foldKeys | 2492 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2508 | 35 | — | 0080-elements-1.js |
| setPage | 2543 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2556 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2569 | 9 | — | 0080-elements-1.js |
| progOn | 2589 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2590 | 4 | — | 0080-elements-1.js |
| progType | 2595 | 7 | — | 0080-elements-1.js |
| progInt | 2603 | 5 | — | 0080-elements-1.js |
| progParts | 2608 | 11 | — | 0080-elements-1.js |
| progBand | 2620 | 10 | progEl | 0080-elements-1.js |
| progSave | 2630 | 1 | — | 0080-elements-1.js |
| rpnClean | 2646 | 10 | — | 0080-elements-1.js |
| rpnItem | 2657 | 8 | — | 0080-elements-1.js |
| rpnLine | 2666 | 1 | — | 0080-elements-1.js |
| rpnFill | 2668 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2675 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2682 | 1 | — | 0080-elements-1.js |
| rpnSave | 2684 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2685 | 1 | — | 0080-elements-1.js |
| rpnKey | 2689 | 7 | — | 0080-elements-1.js |
| rpnArg | 2699 | 14 | — | 0080-elements-1.js |
| rpnWork | 2716 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2726 | 1 | — | 0080-elements-1.js |
| rpnTake | 2727 | 16 | — | 0080-elements-1.js |
| rpnOp | 2743 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2768 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2779 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2790 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2796 | 7 | — | 0080-elements-1.js |
| rpnShown | 2807 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2820 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2849 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2852 | 6 | — | 0080-elements-1.js |
| progRefresh | 2859 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2864 | 37 | — | 0080-elements-1.js |
| offerUndo | 2910 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2915 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2933 | 6 | — | 0080-elements-1.js |
| nfOpts | 2943 | 1 | — | 0080-elements-1.js |
| tgt | 2947 | 1 | — | 0080-elements-1.js |
| boxed | 2947 | 1 | — | 0080-elements-1.js |
| targetChanged | 2950 | 1 | — | 0080-elements-1.js |
| boxSelected | 2952 | 1 | — | 0080-elements-1.js |
| stepOver | 2954 | 1 | — | 0080-elements-1.js |
| insert | 2955 | 34 | — | 0080-elements-1.js |
| naturalKey | 2994 | 17 | — | 0080-elements-1.js |
| naturalMove | 3013 | 11 | — | 0080-elements-1.js |
| mlOn | 3032 | 1 | — | 0080-elements-1.js |
| mlSetup | 3043 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3074 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3076 | 1 | — | 0080-elements-1.js |
| mlFromField | 3080 | 22 | — | 0080-elements-1.js |
| mlPlain | 3102 | 5 | — | 0080-elements-1.js |
| mlChanged | 3109 | 9 | — | 0080-elements-1.js |
| mlText | 3118 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3119 | 2 | — | 0080-elements-1.js |
| mlWords | 3122 | 5 | — | 0080-elements-1.js |
| mlInsert | 3128 | 14 | — | 0080-elements-1.js |
| mlAction | 3143 | 8 | — | 0080-elements-1.js |
| action | 3151 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3241 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3360 | 14 | — | 0080-elements-1.js |
| autosize | 3374 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3396 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3403 | 15 | — | 0080-elements-1.js |
| revealX | 3418 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3441 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3476 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3477 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3513 | 1 | — | 0086-key-modes.js |
| kmParen | 3515 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3521 | 5 | — | 0086-key-modes.js |
| kmBuild | 3526 | 12 | — | 0086-key-modes.js |
| firstModes | 3547 | 5 | — | 0086-key-modes.js |
| kmTitle | 3560 | 1 | — | 0086-key-modes.js |
| kmChoose | 3561 | 5 | — | 0086-key-modes.js |
| kmSet | 3566 | 4 | — | 0086-key-modes.js |
| kmSync | 3571 | 23 | — | 0086-key-modes.js |
| kmLeave | 3595 | 1 | — | 0086-key-modes.js |
| focusExpr | 3596 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3610 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3630 | 9 | — | 0090-elements-2.js |
| givenExpr | 3646 | 60 | — | 0090-elements-2.js |
| stopped | 3707 | 1 | — | 0090-elements-2.js |
| partOnly | 3709 | 14 | — | 0090-elements-2.js |
| leftOver | 3724 | 4 | — | 0090-elements-2.js |
| normalizeField | 3731 | 7 | — | 0090-elements-2.js |
| draftNow | 3743 | 1 | — | 0090-elements-2.js |
| noteField | 3748 | 9 | — | 0090-elements-2.js |
| stepField | 3757 | 13 | — | 0090-elements-2.js |
| syncTyping | 3809 | 1 | — | 0090-elements-2.js |
| widthsNow | 3814 | 1 | — | 0090-elements-2.js |
| exprChanged | 3817 | 22 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3841 | 1 | — | 0090-elements-2.js |
| asRead | 3842 | 1 | — | 0090-elements-2.js |
| treeProblem | 3850 | 28 | — | 0090-elements-2.js |
| isOpen | 3879 | 1 | — | 0090-elements-2.js |
| updateMathView | 3883 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3916 | 9 | — | 0090-elements-2.js |
| mathMarks | 3928 | 9 | — | 0090-elements-2.js |
| naturalSource | 3943 | 8 | — | 0090-elements-2.js |
| revealAt | 3951 | 10 | — | 0090-elements-2.js |
| revealIn | 3962 | 5 | — | 0090-elements-2.js |
| inputNotes | 4013 | 72 | — | 0090-elements-2.js |
| withNotes | 4087 | 10 | — | 0090-elements-2.js |
| previewFor | 4099 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4124 | 9 | — | 0090-elements-2.js |
| previewRefs | 4136 | 9 | — | 0090-elements-2.js |
| stopPreview | 4147 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4148 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4187 | 17 | — | 0090-elements-2.js |
| resultOf | 4206 | 1 | — | 0090-elements-2.js |
| shownText | 4207 | 6 | — | 0090-elements-2.js |
| displayResult | 4213 | 7 | — | 0090-elements-2.js |
| typedAgain | 4224 | 5 | — | 0090-elements-2.js |
| copyResultText | 4229 | 5 | — | 0090-elements-2.js |
| latexOf | 4237 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4271 | 20 | — | 0090-elements-2.js |
| ungroupText | 4293 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4299 | 4 | — | 0090-elements-2.js |
| resultText | 4303 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4314 | 40 | — | 0090-elements-2.js |
| supText | 4367 | 1 | — | 0090-elements-2.js |
| topApprox | 4369 | 13 | — | 0090-elements-2.js |
| answerWords | 4385 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4393 | 1 | — | 0090-elements-2.js |
| solved | 4394 | 1 | — | 0090-elements-2.js |
| resultLines | 4403 | 7 | — | 0090-elements-2.js |
| hasUnits | 4411 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4419 | 7 | — | 0090-elements-2.js |
| numberNodes | 4429 | 41 | — | 0090-elements-2.js |
| plainInto | 4471 | 14 | — | 0090-elements-2.js |
| groupText | 4491 | 14 | — | 0090-elements-2.js |
| mathWords | 4509 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4573 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4604 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4641 | 13 | — | 0090-elements-2.js |
| showResult | 4655 | 9 | — | 0090-elements-2.js |
| nearFit | 4664 | 12 | — | 0090-elements-2.js |
| showOnly | 4676 | 20 | — | 0090-elements-2.js |
| showReply | 4696 | 1 | — | 0090-elements-2.js |
| fitLines | 4699 | 37 | — | 0090-elements-2.js |
| isMathWord | 4739 | 1 | — | 0090-elements-2.js |
| mathResult | 4742 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4957 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4958 | 6 | — | 0090-elements-2.js |
| argName | 5044 | 8 | — | 0090-elements-2.js |
| argNames | 5052 | 1 | — | 0090-elements-2.js |
| kindText | 5053 | 7 | — | 0090-elements-2.js |
| localMessage | 5062 | 16 | — | 0090-elements-2.js |
| sayable | 5086 | 1 | — | 0090-elements-2.js |
| POLE | 5087 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5088 | 1 | — | 0090-elements-2.js |
| typedCall | 5090 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5094 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5105 | 1 | — | 0100-giac-1.js |
| casKind | 5109 | 4 | — | 0100-giac-1.js |
| lateReply | 5113 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5115 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5128 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5129 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5139 | 7 | — | 0100-giac-1.js |
| casHint | 5147 | 13 | — | 0100-giac-1.js |
| casLoad | 5163 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5167 | 9 | — | 0100-giac-1.js |
| casFailText | 5178 | 1 | — | 0100-giac-1.js |
| casPlain | 5185 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5186 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5191 | 6 | — | 0100-giac-1.js |
| casChecks | 5200 | 1 | — | 0100-giac-1.js |
| casSame | 5201 | 1 | — | 0100-giac-1.js |
| casClose | 5201 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5202 | 1 | — | 0100-giac-1.js |
| casCheck | 5202 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5209 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5239 | 21 | — | 0100-giac-1.js |
| casAngled | 5265 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5271 | 16 | — | 0100-giac-1.js |
| casSigned | 5290 | 9 | — | 0100-giac-1.js |
| casTry | 5300 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5448 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5471 | 65 | — | 0100-giac-1.js |
| whyNone | 5537 | 6 | — | 0100-giac-1.js |
| topArgs | 5544 | 10 | — | 0100-giac-1.js |
| orderNote | 5556 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5559 | 1 | — | 0100-giac-1.js |
| engineForm | 5560 | 1 | — | 0100-giac-1.js |
| exactAgain | 5571 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5582 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5620 | 15 | — | 0100-giac-1.js |
| quantityName | 5635 | 1 | — | 0100-giac-1.js |
| dimText | 5637 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5649 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5659 | 11 | — | 0100-giac-1.js |
| targetOf | 5671 | 19 | — | 0100-giac-1.js |
| dimSum | 5691 | 1 | — | 0100-giac-1.js |
| powersOf | 5692 | 1 | — | 0100-giac-1.js |
| sourceOf | 5694 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5713 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5714 | 1 | — | 0100-giac-1.js |
| otherKind | 5715 | 1 | — | 0100-giac-1.js |
| nearKind | 5718 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5776 | 25 | — | 0100-giac-1.js |
| showPreview | 5809 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5821 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5822 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5823 | 39 | — | 0100-giac-1.js |
| inchHint | 5865 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5879 | 1 | — | 0100-giac-1.js |
| symbolNote | 5882 | 21 | — | 0100-giac-1.js |
| inNote | 5904 | 4 | — | 0100-giac-1.js |
| inchNote | 5908 | 10 | — | 0100-giac-1.js |
| cutMessage | 5919 | 6 | — | 0100-giac-1.js |
| STARTING | 5926 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5941 | 1 | — | 0100-giac-1.js |
| fieldStep | 5942 | 1 | — | 0100-giac-1.js |
| later | 5943 | 1 | — | 0100-giac-1.js |
| waits | 5944 | 1 | — | 0100-giac-1.js |
| commit | 5965 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5984 | 5 | — | 0100-giac-1.js |
| unanswered | 5991 | 7 | — | 0100-giac-1.js |
| exactCame | 6001 | 3 | — | 0100-giac-1.js |
| commitWork | 6004 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6289 | 1 | — | 0100-giac-1.js |
| keptStale | 6290 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6294 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6298 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6309 | 11 | — | 0100-giac-1.js |
| keepLine | 6320 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6361 | 20 | — | 0100-giac-1.js |
| releaseKept | 6383 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6415 | 1 | — | 0100-giac-1.js |
| keptCut | 6422 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6473 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6498 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6531 | 16 | — | 0100-giac-1.js |
| definitionKept | 6549 | 23 | — | 0100-giac-1.js |
| definitionMade | 6572 | 11 | — | 0100-giac-1.js |
| setInput | 6583 | 12 | — | 0100-giac-1.js |
| hasAns | 6601 | 1 | — | 0110-giac-2.js |
| ansResolved | 6602 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6623 | 7 | — | 0110-giac-2.js |
| announce | 6655 | 7 | — | 0110-giac-2.js |
| formBoxes | 6688 | 1 | — | 0110-giac-2.js |
| cfRow | 6690 | 1 | — | 0110-giac-2.js |
| cfCol | 6691 | 1 | — | 0110-giac-2.js |
| cfOp | 6692 | 1 | — | 0110-giac-2.js |
| cfBig | 6693 | 1 | — | 0110-giac-2.js |
| cfT | 6694 | 1 | — | 0110-giac-2.js |
| cfLbl | 6695 | 1 | — | 0110-giac-2.js |
| textWidth | 6795 | 1 | — | 0110-giac-2.js |
| cfTeX | 6797 | 1 | — | 0110-giac-2.js |
| renderTeX | 6798 | 4 | — | 0110-giac-2.js |
| scanBox | 6806 | 11 | — | 0110-giac-2.js |
| boxText | 6818 | 5 | — | 0110-giac-2.js |
| asUnknown | 6826 | 5 | — | 0110-giac-2.js |
| formUnknown | 6834 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6836 | 9 | — | 0110-giac-2.js |
| formVar | 6846 | 5 | — | 0110-giac-2.js |
| formValue | 6851 | 10 | — | 0110-giac-2.js |
| eqNames | 6862 | 4 | — | 0110-giac-2.js |
| countEq | 6866 | 1 | — | 0110-giac-2.js |
| formProblems | 6868 | 36 | — | 0110-giac-2.js |
| formMissing | 6905 | 9 | — | 0110-giac-2.js |
| openForm | 6915 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7038 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7100 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7124 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7174 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7178 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7213 | 7 | — | 0110-giac-2.js |
| showCellPos | 7220 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7225 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7254 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7264 | 1 | — | 0110-giac-2.js |
| buildEquations | 7265 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7299 | 2 | — | 0110-giac-2.js |
| removeEquation | 7301 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7312 | 6 | — | 0110-giac-2.js |
| eqSide | 7319 | 5 | — | 0110-giac-2.js |
| solveExpr | 7324 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7338 | 4 | — | 0110-giac-2.js |
| closeForm | 7342 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7354 | 4 | — | 0110-giac-2.js |
| focusBox | 7361 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7370 | 11 | — | 0110-giac-2.js |
| formEnter | 7384 | 17 | — | 0110-giac-2.js |
| formChanged | 7401 | 68 | — | 0110-giac-2.js |
| revealResult | 7473 | 14 | — | 0110-giac-2.js |
| formInsert | 7488 | 17 | — | 0110-giac-2.js |
| formCalculate | 7505 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7538 | 8 | — | 0110-giac-2.js |
| formRestore | 7546 | 8 | — | 0110-giac-2.js |
| formRemember | 7555 | 19 | — | 0110-giac-2.js |
| keepDraft | 7577 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7582 | 5 | — | 0110-giac-2.js |
| formStep | 7588 | 14 | — | 0110-giac-2.js |
| formClear | 7602 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7613 | 23 | — | 0110-giac-2.js |
| matrixCells | 7637 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7647 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7660 | 8 | — | 0110-giac-2.js |
| tableIn | 7677 | 18 | — | 0110-giac-2.js |
| splitRow | 7695 | 1 | — | 0110-giac-2.js |
| pasteValue | 7711 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7719 | 10 | — | 0110-giac-2.js |
| pastedValues | 7730 | 7 | — | 0110-giac-2.js |
| pastedCells | 7738 | 8 | — | 0110-giac-2.js |
| pasteText | 7748 | 6 | — | 0110-giac-2.js |
| clipApi | 7757 | 1 | — | 0110-giac-2.js |
| clipShow | 7760 | 4 | — | 0110-giac-2.js |
| clipLook | 7764 | 8 | — | 0110-giac-2.js |
| clipPaste | 7772 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7785 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7854 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7863 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7892 | 27 | — | 0110-giac-2.js |
| parseBlock | 7920 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7934 | 21 | — | 0110-giac-2.js |
| formPaste | 7955 | 28 | — | 0110-giac-2.js |
| splitTop | 7985 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7996 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8039 | 9 | — | 0110-giac-2.js |
| hasX | 8054 | 1 | — | 0110-giac-2.js |
| r6 | 8055 | 1 | — | 0110-giac-2.js |
| eqVars | 8056 | 4 | — | 0110-giac-2.js |
| formGraphable | 8060 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8080 | 12 | — | 0110-giac-2.js |
| around | 8092 | 1 | — | 0110-giac-2.js |
| pairText | 8094 | 1 | — | 0110-giac-2.js |
| formGraph | 8095 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8179 | 11 | — | 0120-giac-3.js |
| plotSystem | 8191 | 15 | — | 0120-giac-3.js |
| matrixRows | 8217 | 15 | — | 0120-giac-3.js |
| graphRoute | 8232 | 39 | — | 0120-giac-3.js |
| graphOf | 8271 | 23 | — | 0120-giac-3.js |
| graphLabel | 8295 | 2 | — | 0120-giac-3.js |
| plottable | 8302 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8311 | 1 | — | 0120-giac-3.js |
| beforeClose | 8313 | 4 | — | 0120-giac-3.js |
| selectBox | 8319 | 17 | — | 0120-giac-3.js |
| firstPart | 8338 | 1 | — | 0120-giac-3.js |
| referenceParts | 8352 | 1 | — | 0120-giac-3.js |
| referenceText | 8353 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8354 | 1 | — | 0120-giac-3.js |
| lineRefs | 8356 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8357 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8384 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8406 | 1 | — | 0120-giac-3.js |
| asValue | 8409 | 1 | — | 0120-giac-3.js |
| refsPut | 8411 | 23 | — | 0120-giac-3.js |
| putAns | 8440 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8451 | 1 | — | 0120-giac-3.js |
| isOwnName | 8462 | 1 | — | 0120-giac-3.js |
| ansApart | 8463 | 1 | — | 0120-giac-3.js |
| ansFixed | 8464 | 12 | — | 0120-giac-3.js |
| ansNot | 8476 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8490 | 1 | — | 0120-giac-3.js |
| hasConstant | 8523 | 4 | — | 0120-giac-3.js |
| rowValue | 8528 | 9 | — | 0120-giac-3.js |
| wrapValue | 8542 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8545 | 7 | — | 0120-giac-3.js |
| roundHowText | 8553 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8559 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8565 | 1 | — | 0120-giac-3.js |
| sureZeros | 8570 | 6 | — | 0120-giac-3.js |
| endsOf | 8577 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8581 | 1 | — | 0120-giac-3.js |
| farFrom | 8583 | 8 | — | 0120-giac-3.js |
| halfUlp | 8592 | 1 | — | 0120-giac-3.js |
| keptValue | 8600 | 11 | — | 0120-giac-3.js |
| applyUnc | 8613 | 1 | — | 0120-giac-3.js |
| settlePM | 8618 | 1 | — | 0120-giac-3.js |
| settleUnc | 8623 | 24 | — | 0120-giac-3.js |
| pmRight | 8664 | 1 | — | 0120-giac-3.js |
| lossKind | 8665 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8680 | 1 | — | 0120-giac-3.js |
| lossFound | 8684 | 18 | — | 0120-giac-3.js |
| settleLoss | 8704 | 35 | — | 0120-giac-3.js |
| lossPreview | 8741 | 6 | — | 0120-giac-3.js |
| decParts | 8749 | 1 | — | 0120-giac-3.js |
| sigDigits | 8751 | 1 | — | 0120-giac-3.js |
| roundSig | 8753 | 1 | — | 0120-giac-3.js |
| decAgree | 8755 | 1 | — | 0120-giac-3.js |
| curPrecision | 8757 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8761 | 1 | — | 0120-giac-3.js |
| ansBack | 8777 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8794 | 1 | — | 0120-giac-3.js |
| bigGet | 8800 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8803 | 1 | — | 0120-giac-3.js |
| bigTried | 8804 | 1 | — | 0120-giac-3.js |
| hpGet | 8805 | 1 | — | 0120-giac-3.js |
| selUnc | 8809 | 5 | — | 0120-giac-3.js |
| lineUsable | 8815 | 1 | — | 0120-giac-3.js |
| refApprox | 8817 | 7 | — | 0120-giac-3.js |
| refineRefs | 8828 | 36 | — | 0120-giac-3.js |
| askExact | 8874 | 8 | — | 0120-giac-3.js |
| askValue | 8882 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8898 | 23 | — | 0120-giac-3.js |
| knowSure | 8923 | 26 | — | 0120-giac-3.js |
| sureRefs | 8950 | 6 | — | 0120-giac-3.js |
| lineAgain | 8961 | 1 | — | 0120-giac-3.js |
| ungrouped | 8962 | 1 | — | 0120-giac-3.js |
| bigExact | 8963 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9004 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9016 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9022 | 4 | — | 0120-giac-3.js |
| insertResult | 9027 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 9066 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9075 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9077 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9083 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9084 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9092 | 1 | — | 0120-giac-3.js |
| renderHistory | 9100 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9139 | 6 | — | 0120-giac-3.js |
| drawOlder | 9145 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9163 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9167 | 12 | — | 0120-giac-3.js |
| historyItem | 9180 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9243 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9269 | 16 | — | 0120-giac-3.js |
| oneItems | 9292 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9293 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9294 | 11 | — | 0120-giac-3.js |
| oneLines | 9305 | 14 | — | 0120-giac-3.js |
| edgeFade | 9321 | 6 | — | 0120-giac-3.js |
| fadeSel | 9331 | 1 | — | 0120-giac-3.js |
| fadesIn | 9332 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9345 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9358 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9389 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9441 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9442 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9450 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9485 | 1 | — | 0120-giac-3.js |
| historyMenu | 9486 | 93 | — | 0120-giac-3.js |
| functionOfX | 9581 | 8 | — | 0120-giac-3.js |
| outerParens | 9590 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9605 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9664 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9674 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9686 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9701 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9706 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9719 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9721 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9734 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9737 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9758 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9764 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9765 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9772 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9802 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9803 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9807 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9825 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9943 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9991 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10182 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10244 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10279 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10300 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11414 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11428 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11431 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11437 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11438 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11455 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11459 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11460 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11472 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11482 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11544 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11584 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11717 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11759 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11766 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11767 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11779 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11780 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11781 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11782 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11788 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11814 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11828 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11835 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11851 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11920 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11962 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11971 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11980 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11989 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11999 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12015 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12023 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12029 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12045 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 12050 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12062 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12063 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12065 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12068 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12074 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12087 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12088 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12090 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12097 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12118 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12129 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12140 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12161 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12171 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12181 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12188 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12196 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12197 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12246 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12250 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12260 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12309 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12327 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12328 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12329 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12330 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12333 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12338 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12345 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12348 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12361 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12363 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12374 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12382 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12410 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12412 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12426 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12442 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12476 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12490 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12497 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12498 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12510 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12515 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12677 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12687 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12705 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12714 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12735 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12741 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12762 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12768 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12778 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12793 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12826 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12831 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12870 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12900 | 4 | — | 0150-a-line-of-the.js |
| layers | 12904 | 17 | — | 0150-a-line-of-the.js |
| panel | 12923 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12968 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13043 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13074 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13091 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13142 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13172 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13199 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13204 | 14 | — | 0160-examples.js |
| runStarter | 13218 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13228 | 1 | — | 0160-examples.js |
| useExample | 13370 | 4 | — | 0160-examples.js |
| openExamples | 13374 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13410 | 8 | — | 0170-catalogs.js |
| readCatalog | 13425 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13491 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13499 | 7 | — | 0170-catalogs.js |
| catName | 13547 | 1 | — | 0170-catalogs.js |
| openCatalog | 13717 | 67 | — | 0170-catalogs.js |
| localName | 13789 | 8 | — | 0170-catalogs.js |
| catalogRow | 13797 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13837 | 6 | — | 0170-catalogs.js |
| argSep | 13845 | 1 | — | 0170-catalogs.js |
| syntaxText | 13846 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13857 | 4 | — | 0170-catalogs.js |
| useItem | 13861 | 5 | — | 0170-catalogs.js |
| unitText | 13904 | 5 | — | 0170-catalogs.js |
| loadSugData | 13909 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13916 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13944 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13960 | 15 | — | 0170-catalogs.js |
| unitsIn | 13977 | 14 | — | 0170-catalogs.js |
| unitNote | 13991 | 1 | — | 0170-catalogs.js |
| conversionChips | 14031 | 13 | — | 0170-catalogs.js |
| nameChips | 14046 | 40 | — | 0170-catalogs.js |
| unitCategory | 14087 | 4 | — | 0170-catalogs.js |
| showSuggest | 14091 | 11 | — | 0170-catalogs.js |
| applySuggest | 14103 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14130 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14172 | 62 | — | 0170-catalogs.js |
| argContext | 14240 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14258 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14295 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14327 | 1 | — | 0180-plot.js |
| topParts | 14329 | 12 | — | 0180-plot.js |
| topEquals | 14342 | 9 | — | 0180-plot.js |
| polarText | 14352 | 1 | — | 0180-plot.js |
| lineItems | 14354 | 28 | — | 0180-plot.js |
| equal2dKey | 14386 | 1 | — | 0180-plot.js |
| equal2dFor | 14387 | 9 | — | 0180-plot.js |
| plotItems | 14396 | 7 | — | 0180-plot.js |
| itemDefines | 14406 | 1 | — | 0180-plot.js |
| boxKind | 14421 | 1 | — | 0180-plot.js |
| tRange | 14423 | 1 | — | 0180-plot.js |
| sampleCurve | 14425 | 28 | — | 0180-plot.js |
| marchCells | 14455 | 48 | — | 0180-plot.js |
| gridAxis | 14503 | 1 | — | 0180-plot.js |
| computeImplicit | 14505 | 50 | — | 0180-plot.js |
| implicitWindow | 14556 | 8 | — | 0180-plot.js |
| shownExpr | 14567 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14579 | 1 | — | 0190-sliders.js |
| fkLetters | 14582 | 4 | — | 0190-sliders.js |
| sliderLetters | 14586 | 10 | — | 0190-sliders.js |
| withSliders | 14597 | 4 | — | 0190-sliders.js |
| sliderOf | 14604 | 9 | — | 0190-sliders.js |
| sliderSet | 14613 | 5 | — | 0190-sliders.js |
| sliderValues | 14618 | 5 | — | 0190-sliders.js |
| sliderShown | 14623 | 1 | — | 0190-sliders.js |
| sliderBox | 14626 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14754 | 22 | — | 0190-sliders.js |
| sliderGif | 14778 | 39 | — | 0190-sliders.js |
| frameWithBand | 14818 | 12 | — | 0190-sliders.js |
| closedCurve | 14832 | 6 | — | 0190-sliders.js |
| selfCrossings | 14844 | 35 | — | 0190-sliders.js |
| crossesItself | 14879 | 40 | — | 0190-sliders.js |
| polarCover | 14928 | 42 | — | 0190-sliders.js |
| overlapShare | 14970 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15010 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15041 | 1 | — | 0190-sliders.js |
| curveValue | 15042 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15063 | 23 | — | 0190-sliders.js |
| computeCurves | 15086 | 12 | — | 0190-sliders.js |
| curvesBox | 15099 | 8 | — | 0190-sliders.js |
| drawCurves | 15107 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15127 | 10 | — | 0190-sliders.js |
| openPlot | 15137 | 213 | — | 0190-sliders.js |
| openPlotWith | 15358 | 30 | — | 0190-sliders.js |
| askEngine | 15393 | 4 | — | 0190-sliders.js |
| askNumber | 15402 | 4 | — | 0190-sliders.js |
| askText | 15408 | 1 | — | 0190-sliders.js |
| withoutC | 15412 | 8 | — | 0190-sliders.js |
| applyPending | 15421 | 45 | — | 0190-sliders.js |
| compute | 15466 | 98 | — | 0190-sliders.js |
| autoView | 15564 | 50 | — | 0190-sliders.js |
| ctlRoom | 15615 | 4 | — | 0190-sliders.js |
| withoutRoom | 15620 | 5 | — | 0190-sliders.js |
| gifRoom | 15626 | 5 | — | 0190-sliders.js |
| niceStep | 15631 | 6 | — | 0190-sliders.js |
| fmt | 15638 | 7 | — | 0190-sliders.js |
| gridValues | 15647 | 8 | — | 0190-sliders.js |
| viewOk | 15656 | 4 | — | 0190-sliders.js |
| draw | 15660 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15771 | 27 | — | 0190-sliders.js |
| shortValue | 15800 | 10 | — | 0190-sliders.js |
| zoom | 15810 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15841 | 134 | — | 0190-sliders.js |
| showPoint | 15975 | 22 | — | 0190-sliders.js |
| setItems | 15998 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16030 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16078 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16079 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16084 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16103 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16107 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16108 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16123 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16152 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16166 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16191 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16253 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16258 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16259 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16261 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16265 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16277 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16291 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16297 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16306 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16332 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16350 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16374 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16386 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16395 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16398 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16400 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16408 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16428 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16451 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16459 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16461 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16475 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16501 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16503 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16509 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16531 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16533 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16553 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16576 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16582 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16589 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16611 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16642 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16648 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16658 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16690 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16710 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16712 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16722 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16740 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16748 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16755 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16772 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16784 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16797 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16799 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16804 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16810 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16811 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16813 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16814 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16821 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16831 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16839 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16891 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16912 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16917 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16925 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16940 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16972 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17041 | 65 | — | 0230-area.js |
| syncAreaBox | 17107 | 8 | — | 0230-area.js |
| setAreaOpen | 17117 | 11 | — | 0230-area.js |
| revToggled | 17130 | 11 | — | 0230-area.js |
| revFailed | 17149 | 6 | — | 0230-area.js |
| revLit | 17155 | 1 | — | 0230-area.js |
| revTo3d | 17156 | 25 | — | 0230-area.js |
| revHint | 17183 | 13 | — | 0230-area.js |
| revReady | 17198 | 7 | — | 0230-area.js |
| buildShapes | 17209 | 27 | — | 0230-area.js |
| buildShapes2d | 17236 | 1 | — | 0230-area.js |
| drawShape2d | 17239 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17251 | 23 | — | 0230-area.js |
| areaG | 17274 | 1 | — | 0230-area.js |
| areaTyped | 17278 | 1 | — | 0230-area.js |
| areaPairChanged | 17279 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17351 | 16 | — | 0230-area.js |
| findCrossings | 17371 | 44 | — | 0230-area.js |
| crossingsOver | 17418 | 12 | — | 0230-area.js |
| short | 17431 | 1 | — | 0230-area.js |
| splitRoots | 17433 | 8 | — | 0230-area.js |
| computeArea | 17444 | 12 | — | 0230-area.js |
| areaNotDrawn | 17457 | 10 | — | 0230-area.js |
| areaKey | 17468 | 4 | — | 0230-area.js |
| showAreaMode | 17472 | 7 | — | 0230-area.js |
| setAreaMode | 17479 | 11 | — | 0230-area.js |
| revealArea | 17491 | 9 | — | 0230-area.js |
| computeAreaOnly | 17501 | 95 | — | 0230-area.js |
| seriesY | 17598 | 11 | — | 0230-area.js |
| drawArea | 17609 | 88 | — | 0230-area.js |
| fmtK | 17698 | 5 | — | 0230-area.js |
| revState | 17704 | 4 | — | 0230-area.js |
| revUndoable | 17708 | 12 | — | 0230-area.js |
| revRestore | 17720 | 7 | — | 0230-area.js |
| revOpen | 17728 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17747 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17748 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17750 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17755 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17767 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17770 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17783 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17798 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17847 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17854 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17861 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17872 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17895 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17916 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17930 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17940 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17944 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17999 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18001 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18147 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18174 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18265 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18411 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18443 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18456 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18472 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18473 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18475 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18487 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18500 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18507 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18511 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18522 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18728 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18745 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18911 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18929 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18932 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18956 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18976 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18983 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19008 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19021 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19087 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19200 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19235 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19248 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19278 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19300 | 1 | — | 0260-volume.js |
| shapeTo3d | 19302 | 7 | — | 0260-volume.js |
| buildVolume3d | 19309 | 146 | — | 0260-volume.js |
| volumeAuto | 19457 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19469 | 7 | — | 0260-volume.js |
| drawSphere | 19478 | 26 | — | 0260-volume.js |
| clearVolume | 19505 | 8 | — | 0260-volume.js |
| setVolumeShade | 19515 | 15 | — | 0260-volume.js |
| solidNow | 19538 | 7 | — | 0260-volume.js |
| showSolidValues | 19545 | 17 | — | 0260-volume.js |
| solidRefresh | 19563 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19568 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19575 | 30 | — | 0260-volume.js |
| volumeSetup | 19606 | 10 | — | 0260-volume.js |
| realRegion | 19626 | 10 | — | 0260-volume.js |
| findRealRegion | 19636 | 58 | — | 0260-volume.js |
| signChanges | 19695 | 9 | — | 0260-volume.js |
| polar | 19704 | 1 | — | 0260-volume.js |
| regionExpr | 19707 | 6 | — | 0260-volume.js |
| regionNumeric | 19715 | 10 | — | 0260-volume.js |
| regionDigits | 19726 | 1 | — | 0260-volume.js |
| regionExact | 19732 | 1 | — | 0260-volume.js |
| regionIntegral | 19735 | 8 | — | 0260-volume.js |
| aboutValue | 19744 | 1 | — | 0260-volume.js |
| computeVolume | 19747 | 32 | — | 0260-volume.js |
| encOffer | 19782 | 9 | — | 0260-volume.js |
| computeSurface | 19793 | 71 | — | 0260-volume.js |
| encD | 19887 | 1 | — | 0260-volume.js |
| encGrid | 19889 | 5 | — | 0260-volume.js |
| encParts | 19895 | 22 | — | 0260-volume.js |
| encEdge | 19919 | 14 | — | 0260-volume.js |
| nearSimples | 19934 | 12 | — | 0260-volume.js |
| nearSimple | 19946 | 1 | — | 0260-volume.js |
| shiftSq | 19948 | 1 | — | 0260-volume.js |
| encValues | 19950 | 1 | — | 0260-volume.js |
| encRound | 19952 | 39 | — | 0260-volume.js |
| encRect | 19993 | 33 | — | 0260-volume.js |
| encSum | 20028 | 28 | — | 0260-volume.js |
| encNumeric | 20058 | 6 | — | 0260-volume.js |
| encText | 20065 | 12 | — | 0260-volume.js |
| encExpr | 20079 | 13 | — | 0260-volume.js |
| encIntegral | 20094 | 20 | — | 0260-volume.js |
| encRegion | 20117 | 34 | — | 0260-volume.js |
| computeEnclosed | 20152 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20242 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20243 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20256 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20268 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20289 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20291 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20391 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20464 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20481 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20481 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20483 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20491 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20506 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20514 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20520 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20555 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20565 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20577 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20661 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20667 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20676 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20755 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20757 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20766 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20791 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20822 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20888 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20908 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20921 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20932 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20933 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20939 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20997 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20998 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20998 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20999 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21000 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21001 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21002 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21039 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21053 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21054 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21060 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21084 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21093 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21128 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21135 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21138 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21145 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21163 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21170 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21198 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21204 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21205 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21395 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21408 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21458 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21466 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21482 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21516 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21534 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21535 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21542 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21548 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21560 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21565 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21580 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21599 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21620 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21670 | 10 | — | 0290-3d-plot-1.js |
| labText | 21681 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21684 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21685 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21696 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21711 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21716 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21735 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21750 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21779 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21781 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21783 | 1 | — | 0290-3d-plot-1.js |
| digits | 21785 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21795 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21799 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21806 | 29 | — | 0290-3d-plot-1.js |
| digText | 21836 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21845 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21847 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21849 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21853 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21865 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21945 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21954 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21970 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21977 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22150 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22177 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22206 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22227 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22239 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22252 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22265 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22323 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22326 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22355 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22433 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22464 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22505 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22550 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22557 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22563 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22572 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22577 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22583 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22584 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22585 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22589 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22590 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22591 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22599 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22651 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22675 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22732 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22762 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22795 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22819 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22826 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22885 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22892 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23103 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23122 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23165 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23168 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23169 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23171 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23175 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23181 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23296 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23345 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23365 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23500 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23513 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23570 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23691 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23856 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23899 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24100 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24121 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24123 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24134 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24153 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24184 | 1 | — | 0310-3d-plot-3.js |
| pp | 24186 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24189 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24196 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24206 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24213 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24251 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24291 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24299 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24306 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24336 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24338 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24345 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24362 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24376 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24451 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24566 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24636 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24665 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24718 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24743 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24802 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24814 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25066 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25070 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25857 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25870 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25891 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25922 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26142 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26143 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26145 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26154 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26155 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26157 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26160 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26161 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26167 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26178 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26179 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26192 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26225 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26239 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26259 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26282 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26306 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26326 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26343 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26348 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26354 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26368 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26369 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26386 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26412 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26426 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26450 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26463 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26490 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27034 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27040 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27044 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27045 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27046 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27052 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27071 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27129 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27133 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27139 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27147 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27160 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27365 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27422 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27425 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27428 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27429 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27430 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27456 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27463 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27475 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27484 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27504 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27527 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27533 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27537 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27556 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27594 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27638 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27672 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27674 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27675 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27681 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27683 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27695 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27708 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27720 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27731 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27750 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27763 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27785 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27792 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27804 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27809 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27854 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27882 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27897 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27945 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28193 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28218 | 14 | — | 0380-user-definitions.js |
| noteNames | 28233 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28252 | 8 | — | 0380-user-definitions.js |
| noArgument | 28261 | 1 | — | 0380-user-definitions.js |
| savedForm | 28263 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28268 | 30 | — | 0380-user-definitions.js |
| renameDef | 28302 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28313 | 5 | — | 0380-user-definitions.js |
| defsNow | 28358 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28364 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28380 | 1 | — | 0380-user-definitions.js |
| openDefs | 28381 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28536 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28544 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28563 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28591 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28601 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28602 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28611 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28622 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28632 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28676 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28697 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28709 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28722 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28735 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28736 | 28 | — | 0400-history-search-selection.js |
| selKey | 28769 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28770 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28794 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28819 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28827 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28856 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28863 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28877 | 15 | — | 0400-history-search-selection.js |
| selMore | 28892 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28965 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28970 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28982 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28983 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28999 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29008 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29038 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29052 | 7 | — | 0410-memory-keys.js |
| showMemory | 29059 | 12 | — | 0410-memory-keys.js |
| memOp | 29077 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29097 | 1 | — | 0410-memory-keys.js |
| memRecall | 29106 | 3 | — | 0410-memory-keys.js |
| memAdd | 29111 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29181 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29196 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29213 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29218 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29235 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29245 | 5 | — | 0420-what-is-new.js |
| CARDS | 29252 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29260 | 5 | — | 0420-what-is-new.js |
| closeNews | 29267 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29268 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29312 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29335 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29336 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29339 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29350 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29352 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29380 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29386 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29394 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29399 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29408 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29458 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29460 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29476 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29486 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29496 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29504 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29506 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29527 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29549 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29567 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29576 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29593 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29596 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29602 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29611 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29621 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29632 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29657 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29661 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29668 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29689 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29690 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29704 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29710 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29716 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29731 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29835 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29842 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29870 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29876 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29885 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29892 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29899 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29905 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29910 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29915 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29916 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29917 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29926 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29931 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29942 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29949 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29973 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29976 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29993 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30024 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30034 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30039 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30042 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30045 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30049 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30060 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30079 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30301 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30318 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30320 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30328 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30332 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30339 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30348 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30355 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30362 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30385 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30386 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30390 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30402 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30416 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30478 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30511 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30598 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30615 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30620 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30626 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30664 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30666 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30668 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30671 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30678 | 1 | — | 0440-everyday-calculations.js |
| grown | 30681 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30683 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30763 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30765 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30805 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30812 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30814 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30815 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30817 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30817 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30819 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30821 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30824 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30828 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30828 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30830 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30831 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30832 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30834 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30836 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30849 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30853 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30854 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30858 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30917 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30927 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30937 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31035 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31109 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31158 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31235 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31279 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31289 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31349 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31356 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31358 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31378 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31379 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31380 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31382 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31385 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31386 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31432 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31447 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31451 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31457 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31463 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31510 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31526 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31528 | 5 | — | 0460-statistics-1.js |
| statNum | 31534 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31549 | 5 | — | 0460-statistics-1.js |
| statVal | 31558 | 4 | — | 0460-statistics-1.js |
| statPlain | 31570 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31581 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31593 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31605 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31618 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31625 | 4 | — | 0460-statistics-1.js |
| statMedian | 31635 | 1 | — | 0460-statistics-1.js |
| statSum | 31639 | 5 | — | 0460-statistics-1.js |
| statOne | 31645 | 17 | — | 0460-statistics-1.js |
| allSame | 31665 | 1 | — | 0460-statistics-1.js |
| statLine | 31668 | 17 | — | 0460-statistics-1.js |
| statR2 | 31687 | 10 | — | 0460-statistics-1.js |
| statModels | 31698 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31815 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31829 | 1 | — | 0460-statistics-1.js |
| notePut | 31830 | 1 | — | 0460-statistics-1.js |
| noteSum | 31831 | 1 | — | 0460-statistics-1.js |
| cellPut | 31834 | 1 | — | 0460-statistics-1.js |
| cellSum | 31835 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31836 | 21 | — | 0460-statistics-1.js |
| slipKey | 31885 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31887 | 155 | — | 0460-statistics-1.js |
| importDecode | 32059 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32077 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32098 | 7 | — | 0460-statistics-1.js |
| importParse | 32106 | 33 | — | 0460-statistics-1.js |
| importFailText | 32139 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32153 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32168 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32244 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32268 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32274 | 2 | — | 0460-statistics-1.js |
| noteWord | 32278 | 1 | — | 0460-statistics-1.js |
| noteUses | 32280 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32294 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33007 | 9 | — | 0470-statistics-2.js |
| DISTS | 33017 | 7 | — | 0470-statistics-2.js |
| distCheck | 33026 | 7 | — | 0470-statistics-2.js |
| distPdf | 33034 | 14 | — | 0470-statistics-2.js |
| distMoments | 33069 | 7 | — | 0470-statistics-2.js |
| distRange | 33076 | 8 | — | 0470-statistics-2.js |
| distExpr | 33090 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33105 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33125 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33168 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33196 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33212 | 8 | — | 0470-statistics-2.js |
| tickNum | 33220 | 1 | — | 0470-statistics-2.js |
| binStep | 33224 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33235 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33237 | 1 | — | 0470-statistics-2.js |
| statsNow | 33243 | 1 | — | 0470-statistics-2.js |
| statsWith | 33250 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33262 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33285 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33299 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34053 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34059 | 5 | — | 0470-statistics-2.js |
| unitKind | 34077 | 1 | — | 0470-statistics-2.js |
| convUnits | 34080 | 1 | — | 0470-statistics-2.js |
| unitShort | 34082 | 1 | — | 0470-statistics-2.js |
| unitName | 34084 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34086 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34087 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34089 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34091 | 4 | — | 0470-statistics-2.js |
| plainText | 34101 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34103 | 6 | — | 0470-statistics-2.js |
| currencySign | 34110 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34117 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34123 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34125 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34128 | 1 | — | 0470-statistics-2.js |
| unitParts | 34130 | 13 | — | 0470-statistics-2.js |
| unitWords | 34144 | 1 | — | 0470-statistics-2.js |
| unitFind | 34146 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34168 | 33 | — | 0470-statistics-2.js |
| openConverter | 34203 | 5 | — | 0470-statistics-2.js |
| convertPane | 34215 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34222 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34684 | 6 | — | 0480-tools-1.js |
| toolTexts | 34695 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34708 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34717 | 4 | — | 0480-tools-1.js |
| toolMoment | 34726 | 1 | — | 0480-tools-1.js |
| toolCopy | 34727 | 1 | — | 0480-tools-1.js |
| toolKeep | 34728 | 1 | — | 0480-tools-1.js |
| toolMemo | 34730 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34731 | 1 | — | 0480-tools-1.js |
| itApi | 34732 | 8 | — | 0480-tools-1.js |
| loadCAD | 34741 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34747 | 4 | — | 0480-tools-1.js |
| cadApi | 34751 | 12 | — | 0480-tools-1.js |
| openCAD | 34763 | 4 | — | 0480-tools-1.js |
| pickCad | 34769 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34794 | 8 | — | 0480-tools-1.js |
| cadArrived | 34802 | 26 | — | 0480-tools-1.js |
| loadAR | 34829 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34832 | 4 | — | 0480-tools-1.js |
| arApi | 34838 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34845 | 3 | — | 0480-tools-1.js |
| loadTech | 34851 | 4 | — | 0480-tools-1.js |
| jsonOf | 34855 | 1 | — | 0480-tools-1.js |
| techApi | 34856 | 23 | — | 0480-tools-1.js |
| openTech | 34879 | 3 | — | 0480-tools-1.js |
| openToolLine | 34883 | 1 | — | 0480-tools-1.js |
| itKindOf | 34888 | 17 | — | 0480-tools-1.js |
| itWork | 34905 | 4 | — | 0480-tools-1.js |
| itPreview | 34910 | 8 | — | 0480-tools-1.js |
| itCommit | 34919 | 13 | — | 0480-tools-1.js |
| updateItBand | 34935 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34951 | 3 | — | 0480-tools-1.js |
| useTool | 34954 | 12 | — | 0480-tools-1.js |
| toolRow | 34966 | 5 | — | 0480-tools-1.js |
| openTools | 34972 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35040 | 2 | — | 0480-tools-1.js |
| PV | 35043 | 23 | — | 0480-tools-1.js |
| PHYS | 35068 | 146 | — | 0480-tools-1.js |
| typedSig | 35216 | 8 | — | 0480-tools-1.js |
| sigRound | 35228 | 17 | — | 0480-tools-1.js |
| unitShow | 35246 | 1 | — | 0480-tools-1.js |
| supNum | 35247 | 1 | — | 0480-tools-1.js |
| unitDim | 35250 | 8 | — | 0480-tools-1.js |
| closedExpr | 35261 | 1 | — | 0480-tools-1.js |
| physValue | 35262 | 16 | — | 0480-tools-1.js |
| physParse | 35279 | 6 | — | 0480-tools-1.js |
| physAsk | 35298 | 1 | — | 0480-tools-1.js |
| physGate | 35300 | 21 | — | 0480-tools-1.js |
| physSolve | 35321 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35373 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35570 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35571 | 1 | — | 0480-tools-1.js |
| prRng | 35574 | 5 | — | 0480-tools-1.js |
| prGcd | 35579 | 1 | — | 0480-tools-1.js |
| prQ | 35580 | 1 | — | 0480-tools-1.js |
| prQtext | 35581 | 1 | — | 0480-tools-1.js |
| prPoly | 35584 | 9 | — | 0480-tools-1.js |
| prMake | 35594 | 75 | — | 0480-tools-1.js |
| prSteps | 35670 | 1 | — | 0480-tools-1.js |
| prAsk | 35671 | 6 | — | 0480-tools-1.js |
| prAnswer | 35678 | 8 | — | 0480-tools-1.js |
| prParts | 35687 | 7 | — | 0480-tools-1.js |
| prJudge | 35695 | 23 | — | 0480-tools-1.js |
| prHint | 35719 | 11 | — | 0480-tools-1.js |
| prRedo | 35730 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35731 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35732 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35736 | 2 | — | 0480-tools-1.js |
| prIsIT | 35738 | 1 | — | 0480-tools-1.js |
| prSub | 35739 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35740 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35741 | 76 | — | 0480-tools-1.js |
| prAskIT | 35817 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35843 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35855 | 18 | — | 0480-tools-1.js |
| prHintIT | 35874 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35902 | 32 | — | 0480-tools-1.js |
| itGoName | 36050 | 6 | — | 0490-tools-2.js |
| itGo | 36056 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36061 | 23 | — | 0490-tools-2.js |
| openITIndex | 36084 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36098 | 13 | — | 0490-tools-2.js |
| prPrint | 36111 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36121 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36231 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36315 | 1 | — | 0490-tools-2.js |
| cardOf | 36324 | 1 | — | 0490-tools-2.js |
| levelName | 36325 | 1 | — | 0490-tools-2.js |
| openLearn | 36326 | 31 | — | 0490-tools-2.js |
| cardGraph | 36358 | 37 | — | 0490-tools-2.js |
| cardExample | 36399 | 18 | — | 0490-tools-2.js |
| cardSection | 36417 | 1 | — | 0490-tools-2.js |
| symLearned | 36434 | 1 | — | 0490-tools-2.js |
| symDictInto | 36435 | 25 | — | 0490-tools-2.js |
| symExample | 36464 | 7 | — | 0490-tools-2.js |
| symSlider | 36472 | 28 | — | 0490-tools-2.js |
| openSymCard | 36501 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36528 | 33 | — | 0490-tools-2.js |
| openCard | 36562 | 35 | — | 0490-tools-2.js |
| autoArgs | 36598 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36599 | 27 | — | 0490-tools-2.js |
| keyWhere | 36630 | 8 | — | 0490-tools-2.js |
| howShown | 36638 | 1 | — | 0490-tools-2.js |
| howGo | 36639 | 1 | — | 0490-tools-2.js |
| howRow | 36640 | 9 | — | 0490-tools-2.js |
| cardForLine | 36650 | 24 | — | 0490-tools-2.js |
| cardKeys | 36675 | 1 | — | 0490-tools-2.js |
| cardHow | 36680 | 7 | — | 0490-tools-2.js |
| lsE | 36688 | 1 | — | 0490-tools-2.js |
| lsS | 36689 | 1 | — | 0490-tools-2.js |
| ownText | 36691 | 1 | — | 0490-tools-2.js |
| lessonFill | 36702 | 10 | — | 0490-tools-2.js |
| prHow | 36714 | 1 | — | 0490-tools-2.js |
| unitSheet | 36717 | 10 | — | 0490-tools-2.js |
| newestLine | 36730 | 1 | — | 0490-tools-2.js |
| openToolId | 36731 | 1 | — | 0490-tools-2.js |
| open3dTry | 36733 | 7 | — | 0490-tools-2.js |
| needLine | 36740 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36741 | 36 | — | 0490-tools-2.js |
| openAppCard | 36777 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36796 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36801 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36809 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36821 | 8 | — | 0500-lists.js |
| openLists | 36829 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36853 | 2 | — | 0510-result-actions.js |
| copyActs | 36855 | 1 | — | 0510-result-actions.js |
| valueSheet | 36856 | 6 | — | 0510-result-actions.js |
| resultSheet | 36870 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36883 | 7 | — | 0510-result-actions.js |
| keepResult | 36898 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36908 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37084 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37292 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37334 | 1 | — | 0520-settings.js |
| updateChips | 37335 | 12 | — | 0520-settings.js |
| fitBar | 37355 | 6 | — | 0520-settings.js |
| fitEntry | 37380 | 28 | — | 0520-settings.js |
| fieldInSight | 37410 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37420 | 10 | — | 0520-settings.js |
| precisionOther | 37431 | 6 | — | 0520-settings.js |
| cycle | 37437 | 7 | — | 0520-settings.js |
| quickNow | 37448 | 1 | — | 0520-settings.js |
| quickSheet | 37449 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37471 | 6 | — | 0520-settings.js |
| saveSettings | 37482 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37500 | 5 | — | 0530-about.js |
| shareApp | 37506 | 6 | — | 0530-about.js |
| sendFeedback | 37514 | 9 | — | 0530-about.js |
| openAbout | 37523 | 53 | — | 0530-about.js |
| loadLicenses | 37577 | 10 | — | 0530-about.js |
| openLicenses | 37587 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37616 | 1 | — | 0540-pro.js |
| proPrompt | 37622 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37659 | 5 | — | 0540-pro.js |
| openTerms | 37667 | 1 | — | 0540-pro.js |
| cautionLine | 37673 | 4 | — | 0540-pro.js |
| joinSentences | 37678 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37683 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37695 | 1 | — | 0540-pro.js |
| PRO_LINE | 37697 | 24 | — | 0540-pro.js |
| PRO_INFO | 37722 | 32 | — | 0540-pro.js |
| proFeatures | 37758 | 7 | — | 0540-pro.js |
| proIco | 37788 | 6 | — | 0540-pro.js |
| freeFeatures | 37795 | 6 | — | 0540-pro.js |
| openPro | 37801 | 7 | — | 0540-pro.js |
| proStrip | 37812 | 18 | — | 0540-pro.js |
| fillPro | 37830 | 78 | — | 0540-pro.js |
| buyPro | 37908 | 4 | — | 0540-pro.js |
| restorePro | 37912 | 5 | — | 0540-pro.js |
| proChanged | 37918 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37934 | 30 | — | 0550-export.js |
| plainNumber | 37969 | 4 | — | 0550-export.js |
| clearHistImport | 37981 | 4 | histImport | 0550-export.js |
| importHistory | 37985 | 6 | histImport | 0550-export.js |
| csvContext | 38006 | 6 | — | 0550-export.js |
| readContext | 38012 | 13 | — | 0550-export.js |
| mapSnapshot | 38025 | 1 | — | 0550-export.js |
| fitFormOk | 38030 | 1 | — | 0550-export.js |
| histArith | 38031 | 1 | — | 0550-export.js |
| histValueOk | 38032 | 1 | — | 0550-export.js |
| saysExact | 38035 | 1 | — | 0550-export.js |
| keptValueOk | 38036 | 1 | — | 0550-export.js |
| histDec | 38044 | 1 | — | 0550-export.js |
| histKindCell | 38052 | 1 | — | 0550-export.js |
| histValueCell | 38060 | 1 | — | 0550-export.js |
| histSolFits | 38063 | 9 | — | 0550-export.js |
| histValueFits | 38075 | 21 | — | 0550-export.js |
| histToolFromFile | 38100 | 15 | — | 0550-export.js |
| exprForm | 38119 | 1 | — | 0550-export.js |
| histKeyExpr | 38120 | 1 | — | 0550-export.js |
| histFromComma | 38122 | 7 | — | 0550-export.js |
| histFromFile | 38133 | 6 | — | 0550-export.js |
| histExprFromFile | 38142 | 4 | — | 0550-export.js |
| histMinute | 38148 | 1 | — | 0550-export.js |
| histFileSame | 38161 | 23 | — | 0550-export.js |
| histAnswerKey | 38187 | 6 | — | 0550-export.js |
| histSameLine | 38196 | 2 | — | 0550-export.js |
| renumberRead | 38202 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38217 | 6 | — | 0550-export.js |
| parseHistoryFile | 38224 | 98 | — | 0550-export.js |
| histCsvKey | 38347 | 1 | — | 0550-export.js |
| readHistoryFile | 38356 | 85 | histPinned | 0550-export.js |
| historyFileText | 38445 | 1 | — | 0550-export.js |
| exportHistory | 38448 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38472 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38477 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38485 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38495 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38501 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38510 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38528 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38558 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38581 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38593 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38604 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38642 | 7 | — | 0570-back-pause.js |
| resetKeys | 38653 | 5 | — | 0570-back-pause.js |
| resetSheet | 38658 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38683 | 12 | — | 0570-back-pause.js |
| undoReady | 38697 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38701 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38703 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38706 | 7 | — | 0570-back-pause.js |
| resetAll | 38713 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38743 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38752 | 23 | — | 0570-back-pause.js |
| defsOf | 38775 | 1 | — | 0570-back-pause.js |
| namesGone | 38777 | 10 | — | 0570-back-pause.js |
| putBackLater | 38790 | 7 | — | 0570-back-pause.js |
| lostSheet | 38799 | 10 | — | 0570-back-pause.js |
| resetUndo | 38809 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38870 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38879 | 4 | — | 0570-back-pause.js |
| plainObj | 38883 | 1 | — | 0570-back-pause.js |
| keptInner | 38885 | 1 | — | 0570-back-pause.js |
| nameOk | 38887 | 1 | — | 0570-back-pause.js |
| textOk | 38888 | 1 | — | 0570-back-pause.js |
| defVarOk | 38889 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38890 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38893 | 2 | — | 0570-back-pause.js |
| backupValue | 38896 | 57 | — | 0570-back-pause.js |
| backupCheck | 38956 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39005 | 4 | — | 0570-back-pause.js |
| utf8Size | 39030 | 10 | — | 0570-back-pause.js |
| megabytes | 39040 | 1 | — | 0570-back-pause.js |
| groupedInt | 39041 | 1 | — | 0570-back-pause.js |
| backupOver | 39043 | 35 | — | 0570-back-pause.js |
| backupData | 39079 | 24 | — | 0570-back-pause.js |
| backupExport | 39103 | 31 | — | 0570-back-pause.js |
| backupSaved | 39135 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39149 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39167 | 13 | — | 0570-back-pause.js |
| backupArrived | 39181 | 7 | — | 0570-back-pause.js |
| backupSheet | 39189 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39219 | 1 | — | 0570-back-pause.js |
| defineEach | 39221 | 13 | — | 0570-back-pause.js |
| backupApply | 39234 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39285 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39286 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39319 | 3 | — | 0580-boot.js |
| activeSkin | 39322 | 1 | — | 0580-boot.js |
| skinFace | 39324 | 6 | — | 0580-boot.js |
| openSettingAt | 39331 | 8 | — | 0580-boot.js |
| openThemes | 39340 | 5 | — | 0580-boot.js |
| closeSkinTip | 39350 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39351 | 21 | skinTip | 0580-boot.js |
| tellBars | 39375 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39385 | 7 | — | 0580-boot.js |
| addKeyHint | 39393 | 4 | — | 0580-boot.js |
| syncKeyHints | 39397 | 6 | — | 0580-boot.js |
| fitKeyHints | 39405 | 13 | — | 0580-boot.js |
| applyTheme | 39419 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39450 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39475 | 19 | — | 0580-boot.js |
| chooseLanguage | 39497 | 5 | — | 0580-boot.js |
| langAutoLabel | 39503 | 5 | — | 0580-boot.js |
| langAutoNote | 39508 | 1 | — | 0580-boot.js |
| setLanguage | 39509 | 27 | — | 0580-boot.js |
| laterScript | 39565 | 23 | — | 0580-boot.js |
| holdTaps | 39590 | 18 | — | 0580-boot.js |
| readKatex | 39609 | 19 | — | 0580-boot.js |
| wordsMoved | 39632 | 7 | — | 0580-boot.js |
| afterStart | 39639 | 1 | — | 0580-boot.js |
| boot | 39640 | 34 | — | 0580-boot.js |
| startEngine | 39676 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39678 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39725 | 7 | — | 0580-boot.js |
