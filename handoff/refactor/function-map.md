# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,003、ページの関数の一番上の関数 1,841、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25073 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33450 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32445 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26508 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5933 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34375 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24817 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27963 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30191 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15097 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37307 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18523 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27178 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23902 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9928 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21206 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35535 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22895 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21978 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18746 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12467 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23694 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32038 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28404 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19310 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35226 | 146 | tools | 0480-tools-1.js |
| revShells | 18002 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18266 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5231 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15817 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12637 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2865 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1906 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1727 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11669 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1913 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2423 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28585 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9055 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28724 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32317 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1910 | 63 | 2 | keepLine, releaseKept |
| histSel | 1887 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1915 | 8 | 2 | liveCell, liveCellOff |
| page | 2191 | 8 | 2 | setPage, settingsChanged |
| sugData | 13828 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1889 | 5 | 2 | memAdd, memOp |
| backupTip | 39526 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1887 | 4 | 2 | closeNews, showNews |
| fromBand | 1916 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5855 | 4 | 2 | commit, commitWork |
| stopping | 5855 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39591 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1915 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3675 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5855 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13149 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13828 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38207 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38831 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3675 | 13 | 1 | tryEngine |
| ansNos | 1745 | 10 | 1 | setAnsNos |
| PRO | 1285 | 6 | 1 | proChanged |
| dualKeys | 2423 | 6 | 1 | applyDualKeys |
| rpnKeys | 2378 | 5 | 1 | buildKeypad |
| digitsSeen | 29600 | 4 | 1 | digitsMark |
| histQuery | 1887 | 3 | 1 | closeHistSearch |
| histReveal | 1919 | 3 | 1 | revealHistLine |
| histTouching | 1929 | 3 | 1 | histTouchEnd |
| pinch | 2040 | 3 | 1 | bindPinch |
| engineName | 37719 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2537 | 2 | 1 | progBand |
| rpnEl | 2737 | 2 | 1 | rpnPaint |
| previewTimer | 3675 | 2 | 1 | exprChanged |
| busyTimer | 5855 | 2 | 1 | commitWork |
| flashTimer | 6226 | 2 | 1 | flashRecorded |
| iRad | 16232 | 2 | 1 | computeCurveSolid |
| engineError | 37719 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |
| tapRef | 1913 | 1 | 1 | insertResult |
| liveRes | 1914 | 1 | 1 | showPreview |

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
| digitSpaces | 1218 | 1 | — | 0050-number-format.js |
| barsProblem | 1222 | 5 | — | 0050-number-format.js |
| givenExpr | 1229 | 4 | — | 0050-number-format.js |
| formatProblem | 1234 | 39 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1286 | 8 | — | 0060-pro.js |
| proOffered | 1294 | 1 | — | 0060-pro.js |
| hasPro | 1295 | 1 | — | 0060-pro.js |
| proGate | 1366 | 6 | — | 0060-pro.js |
| maxPrecision | 1372 | 1 | — | 0060-pro.js |
| try3dLeft | 1382 | 4 | — | 0060-pro.js |
| can3d | 1386 | 1 | — | 0060-pro.js |
| may3d | 1388 | 1 | — | 0060-pro.js |
| open3dOk | 1390 | 6 | — | 0060-pro.js |
| startTry3d | 1396 | 6 | — | 0060-pro.js |
| endTry3d | 1403 | 7 | — | 0060-pro.js |
| showTry3d | 1410 | 1 | — | 0060-pro.js |
| trycadLeft | 1415 | 1 | — | 0060-pro.js |
| trycadMark | 1419 | 1 | — | 0060-pro.js |
| trycadWasOn | 1420 | 1 | — | 0060-pro.js |
| cadOk | 1421 | 12 | — | 0060-pro.js |
| endTrycad | 1433 | 6 | — | 0060-pro.js |
| left3d | 1441 | 6 | — | 0060-pro.js |
| reviewApi | 1471 | 4 | — | 0060-pro.js |
| reviewRec | 1475 | 1 | — | 0060-pro.js |
| installTime | 1483 | 6 | — | 0060-pro.js |
| reviewWhy | 1490 | 22 | — | 0060-pro.js |
| reviewMoment | 1513 | 6 | — | 0060-pro.js |
| askReview | 1519 | 6 | — | 0060-pro.js |
| reviewNote | 1525 | 1 | — | 0060-pro.js |
| noteUse | 1531 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1536 | 9 | — | 0060-pro.js |
| reviewDone | 1546 | 7 | — | 0060-pro.js |
| decimalsOnly | 1560 | 1 | — | 0060-pro.js |
| withFraction | 1562 | 1 | — | 0060-pro.js |
| optsFor | 1563 | 4 | — | 0060-pro.js |
| addNotes | 1570 | 4 | — | 0060-pro.js |
| exactBeside | 1577 | 4 | — | 0060-pro.js |
| plainerForms | 1581 | 19 | — | 0060-pro.js |
| engineOpts | 1600 | 7 | — | 0060-pro.js |
| timeLimit | 1632 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1650 | 14 | — | 0070-history.js |
| histLineCheck | 1692 | 16 | — | 0070-history.js |
| validAnsNo | 1708 | 1 | — | 0070-history.js |
| histNoOf | 1726 | 1 | — | 0070-history.js |
| numberLines | 1729 | 6 | histNo | 0070-history.js |
| ansSkip | 1744 | 1 | — | 0070-history.js |
| setAnsNos | 1753 | 4 | ansNos | 0070-history.js |
| ansOf | 1759 | 13 | — | 0070-history.js |
| ansFollowHistory | 1774 | 9 | — | 0070-history.js |
| ansOfNow | 1784 | 7 | — | 0070-history.js |
| keepAsAns | 1793 | 15 | — | 0070-history.js |
| ansAgain | 1808 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1831 | 6 | — | 0070-history.js |
| ansNowAt | 1838 | 6 | — | 0070-history.js |
| toAsk | 1859 | 1 | — | 0070-history.js |
| askUses | 1860 | 16 | — | 0070-history.js |
| saveHistoryNow | 1877 | 1 | — | 0070-history.js |
| trimHistory | 1880 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1939 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1945 | 1 | — | 0080-elements-1.js |
| histUser | 1946 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1947 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1973 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2014 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2020 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2041 | 1 | — | 0080-elements-1.js |
| pinchApply | 2044 | 9 | — | 0080-elements-1.js |
| freezeLong | 2057 | 9 | — | 0080-elements-1.js |
| thawLong | 2066 | 1 | — | 0080-elements-1.js |
| bindPinch | 2067 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2177 | 1 | — | 0080-elements-1.js |
| makeKey | 2216 | 49 | — | 0080-elements-1.js |
| bindPress | 2268 | 25 | — | 0080-elements-1.js |
| openVarPop | 2296 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2309 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2315 | 1 | — | 0080-elements-1.js |
| symPage | 2319 | 23 | — | 0080-elements-1.js |
| symFindKey | 2344 | 1 | — | 0080-elements-1.js |
| openSymFind | 2345 | 14 | — | 0080-elements-1.js |
| symFields | 2361 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2379 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2425 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2448 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2449 | 12 | — | 0080-elements-1.js |
| setPage | 2461 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2474 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2487 | 9 | — | 0080-elements-1.js |
| progOn | 2507 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2508 | 4 | — | 0080-elements-1.js |
| progType | 2513 | 7 | — | 0080-elements-1.js |
| progInt | 2521 | 5 | — | 0080-elements-1.js |
| progParts | 2526 | 11 | — | 0080-elements-1.js |
| progBand | 2538 | 10 | progEl | 0080-elements-1.js |
| progSave | 2548 | 1 | — | 0080-elements-1.js |
| rpnClean | 2564 | 10 | — | 0080-elements-1.js |
| rpnItem | 2575 | 8 | — | 0080-elements-1.js |
| rpnLine | 2584 | 1 | — | 0080-elements-1.js |
| rpnFill | 2586 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2593 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2600 | 1 | — | 0080-elements-1.js |
| rpnSave | 2602 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2603 | 1 | — | 0080-elements-1.js |
| rpnKey | 2607 | 7 | — | 0080-elements-1.js |
| rpnArg | 2617 | 14 | — | 0080-elements-1.js |
| rpnWork | 2634 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2644 | 1 | — | 0080-elements-1.js |
| rpnTake | 2645 | 16 | — | 0080-elements-1.js |
| rpnOp | 2661 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2686 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2697 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2708 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2714 | 7 | — | 0080-elements-1.js |
| rpnShown | 2725 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2738 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2767 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2770 | 6 | — | 0080-elements-1.js |
| progRefresh | 2777 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2782 | 37 | — | 0080-elements-1.js |
| stepArrow | 2822 | 1 | — | 0080-elements-1.js |
| setExpr | 2857 | 5 | — | 0080-elements-1.js |
| nfOpts | 2866 | 1 | — | 0080-elements-1.js |
| tgt | 2870 | 1 | — | 0080-elements-1.js |
| boxed | 2870 | 1 | — | 0080-elements-1.js |
| targetChanged | 2873 | 1 | — | 0080-elements-1.js |
| boxSelected | 2875 | 1 | — | 0080-elements-1.js |
| stepOver | 2877 | 1 | — | 0080-elements-1.js |
| insert | 2878 | 41 | — | 0080-elements-1.js |
| naturalKey | 2924 | 17 | — | 0080-elements-1.js |
| naturalMove | 2943 | 11 | — | 0080-elements-1.js |
| mlOn | 2962 | 1 | — | 0080-elements-1.js |
| mlSetup | 2972 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3003 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3005 | 1 | — | 0080-elements-1.js |
| mlFromField | 3009 | 23 | — | 0080-elements-1.js |
| mlPlain | 3032 | 5 | — | 0080-elements-1.js |
| mlChanged | 3039 | 9 | — | 0080-elements-1.js |
| mlText | 3048 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3049 | 2 | — | 0080-elements-1.js |
| mlWords | 3052 | 5 | — | 0080-elements-1.js |
| mlInsert | 3058 | 15 | — | 0080-elements-1.js |
| mlAction | 3074 | 8 | — | 0080-elements-1.js |
| action | 3082 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3173 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3287 | 14 | — | 0080-elements-1.js |
| autosize | 3301 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3323 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3330 | 15 | — | 0080-elements-1.js |
| revealX | 3345 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3368 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3407 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3408 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3444 | 1 | — | 0086-key-modes.js |
| kmParen | 3446 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3452 | 5 | — | 0086-key-modes.js |
| kmBuild | 3457 | 12 | — | 0086-key-modes.js |
| firstModes | 3478 | 5 | — | 0086-key-modes.js |
| kmTitle | 3491 | 1 | — | 0086-key-modes.js |
| kmChoose | 3492 | 5 | — | 0086-key-modes.js |
| kmSet | 3497 | 5 | — | 0086-key-modes.js |
| kmSync | 3503 | 24 | — | 0086-key-modes.js |
| kmLeave | 3528 | 1 | — | 0086-key-modes.js |
| focusExpr | 3529 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3543 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3563 | 9 | — | 0090-elements-2.js |
| givenRead | 3579 | 61 | — | 0090-elements-2.js |
| stopped | 3641 | 1 | — | 0090-elements-2.js |
| partOnly | 3643 | 14 | — | 0090-elements-2.js |
| leftOver | 3658 | 4 | — | 0090-elements-2.js |
| normalizeField | 3665 | 7 | — | 0090-elements-2.js |
| draftNow | 3677 | 1 | — | 0090-elements-2.js |
| syncTyping | 3718 | 1 | — | 0090-elements-2.js |
| widthsNow | 3723 | 1 | — | 0090-elements-2.js |
| exprChanged | 3726 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3750 | 1 | — | 0090-elements-2.js |
| asRead | 3751 | 1 | — | 0090-elements-2.js |
| treeProblem | 3772 | 30 | — | 0090-elements-2.js |
| isOpen | 3803 | 1 | — | 0090-elements-2.js |
| updateMathView | 3807 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3840 | 9 | — | 0090-elements-2.js |
| mathMarks | 3852 | 9 | — | 0090-elements-2.js |
| naturalSource | 3867 | 8 | — | 0090-elements-2.js |
| revealAt | 3875 | 10 | — | 0090-elements-2.js |
| revealIn | 3886 | 5 | — | 0090-elements-2.js |
| inputNotes | 3937 | 72 | — | 0090-elements-2.js |
| withNotes | 4011 | 10 | — | 0090-elements-2.js |
| previewFor | 4023 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4048 | 9 | — | 0090-elements-2.js |
| previewRefs | 4060 | 9 | — | 0090-elements-2.js |
| stopPreview | 4071 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4072 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4111 | 17 | — | 0090-elements-2.js |
| resultOf | 4130 | 1 | — | 0090-elements-2.js |
| shownText | 4131 | 6 | — | 0090-elements-2.js |
| displayResult | 4137 | 7 | — | 0090-elements-2.js |
| typedAgain | 4148 | 5 | — | 0090-elements-2.js |
| copyResultText | 4153 | 5 | — | 0090-elements-2.js |
| latexOf | 4161 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4195 | 20 | — | 0090-elements-2.js |
| ungroupText | 4217 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4223 | 4 | — | 0090-elements-2.js |
| resultText | 4227 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4238 | 40 | — | 0090-elements-2.js |
| supText | 4291 | 1 | — | 0090-elements-2.js |
| topApprox | 4293 | 13 | — | 0090-elements-2.js |
| answerWords | 4309 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4317 | 1 | — | 0090-elements-2.js |
| solved | 4318 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4321 | 1 | — | 0090-elements-2.js |
| resultLines | 4331 | 7 | — | 0090-elements-2.js |
| hasUnits | 4339 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4347 | 7 | — | 0090-elements-2.js |
| numberNodes | 4357 | 41 | — | 0090-elements-2.js |
| plainInto | 4399 | 14 | — | 0090-elements-2.js |
| groupText | 4419 | 14 | — | 0090-elements-2.js |
| mathWords | 4437 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4501 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4532 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4569 | 13 | — | 0090-elements-2.js |
| showResult | 4583 | 9 | — | 0090-elements-2.js |
| nearFit | 4592 | 12 | — | 0090-elements-2.js |
| showOnly | 4604 | 20 | — | 0090-elements-2.js |
| showReply | 4624 | 1 | — | 0090-elements-2.js |
| fitLines | 4627 | 37 | — | 0090-elements-2.js |
| isMathWord | 4667 | 1 | — | 0090-elements-2.js |
| mathResult | 4670 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4885 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4886 | 6 | — | 0090-elements-2.js |
| argName | 4972 | 8 | — | 0090-elements-2.js |
| argNames | 4980 | 1 | — | 0090-elements-2.js |
| kindText | 4981 | 7 | — | 0090-elements-2.js |
| lineMessage | 4991 | 1 | — | 0090-elements-2.js |
| localMessage | 4992 | 1 | — | 0090-elements-2.js |
| engineMessage | 4993 | 16 | — | 0090-elements-2.js |
| sayable | 5017 | 1 | — | 0090-elements-2.js |
| POLE | 5018 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5019 | 1 | — | 0090-elements-2.js |
| typedCall | 5021 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5025 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5036 | 1 | — | 0100-giac-1.js |
| casKind | 5040 | 4 | — | 0100-giac-1.js |
| lateReply | 5044 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5046 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5059 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5060 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5070 | 7 | — | 0100-giac-1.js |
| casHint | 5078 | 13 | — | 0100-giac-1.js |
| casLoad | 5094 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5098 | 9 | — | 0100-giac-1.js |
| casFailText | 5109 | 1 | — | 0100-giac-1.js |
| casPlain | 5116 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5117 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5122 | 6 | — | 0100-giac-1.js |
| casChecks | 5131 | 1 | — | 0100-giac-1.js |
| casSame | 5132 | 1 | — | 0100-giac-1.js |
| casClose | 5132 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5133 | 1 | — | 0100-giac-1.js |
| casCheck | 5133 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5140 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5170 | 21 | — | 0100-giac-1.js |
| casAngled | 5196 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5202 | 16 | — | 0100-giac-1.js |
| casSigned | 5221 | 9 | — | 0100-giac-1.js |
| casTry | 5231 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5379 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5402 | 65 | — | 0100-giac-1.js |
| whyNone | 5468 | 6 | — | 0100-giac-1.js |
| topArgs | 5475 | 10 | — | 0100-giac-1.js |
| orderNote | 5487 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5490 | 1 | — | 0100-giac-1.js |
| engineForm | 5491 | 1 | — | 0100-giac-1.js |
| exactAgain | 5502 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5513 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5551 | 15 | — | 0100-giac-1.js |
| quantityName | 5566 | 1 | — | 0100-giac-1.js |
| dimText | 5568 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5580 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5590 | 11 | — | 0100-giac-1.js |
| targetOf | 5602 | 19 | — | 0100-giac-1.js |
| dimSum | 5622 | 1 | — | 0100-giac-1.js |
| powersOf | 5623 | 1 | — | 0100-giac-1.js |
| sourceOf | 5625 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5644 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5645 | 1 | — | 0100-giac-1.js |
| otherKind | 5646 | 1 | — | 0100-giac-1.js |
| nearKind | 5649 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5707 | 25 | — | 0100-giac-1.js |
| showPreview | 5740 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5750 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5751 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5752 | 39 | — | 0100-giac-1.js |
| inchHint | 5794 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5808 | 1 | — | 0100-giac-1.js |
| symbolNote | 5811 | 21 | — | 0100-giac-1.js |
| inNote | 5833 | 4 | — | 0100-giac-1.js |
| inchNote | 5837 | 10 | — | 0100-giac-1.js |
| cutMessage | 5848 | 6 | — | 0100-giac-1.js |
| STARTING | 5855 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5870 | 1 | — | 0100-giac-1.js |
| fieldStep | 5871 | 1 | — | 0100-giac-1.js |
| later | 5872 | 1 | — | 0100-giac-1.js |
| waits | 5873 | 1 | — | 0100-giac-1.js |
| commit | 5894 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5913 | 5 | — | 0100-giac-1.js |
| unanswered | 5920 | 7 | — | 0100-giac-1.js |
| exactCame | 5930 | 3 | — | 0100-giac-1.js |
| commitWork | 5933 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6218 | 1 | — | 0100-giac-1.js |
| keptStale | 6219 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6223 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6227 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6238 | 11 | — | 0100-giac-1.js |
| keepLine | 6249 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6290 | 20 | — | 0100-giac-1.js |
| releaseKept | 6312 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6345 | 1 | — | 0100-giac-1.js |
| keptCut | 6352 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6403 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6428 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6461 | 16 | — | 0100-giac-1.js |
| definitionKept | 6479 | 23 | — | 0100-giac-1.js |
| definitionMade | 6502 | 11 | — | 0100-giac-1.js |
| setInput | 6513 | 13 | — | 0100-giac-1.js |
| hasAns | 6532 | 1 | — | 0110-giac-2.js |
| ansResolved | 6533 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6554 | 7 | — | 0110-giac-2.js |
| announce | 6586 | 7 | — | 0110-giac-2.js |
| formBoxes | 6619 | 1 | — | 0110-giac-2.js |
| cfRow | 6621 | 1 | — | 0110-giac-2.js |
| cfCol | 6622 | 1 | — | 0110-giac-2.js |
| cfOp | 6623 | 1 | — | 0110-giac-2.js |
| cfBig | 6624 | 1 | — | 0110-giac-2.js |
| cfT | 6625 | 1 | — | 0110-giac-2.js |
| cfLbl | 6626 | 1 | — | 0110-giac-2.js |
| textWidth | 6726 | 1 | — | 0110-giac-2.js |
| cfTeX | 6728 | 1 | — | 0110-giac-2.js |
| renderTeX | 6729 | 4 | — | 0110-giac-2.js |
| scanBox | 6737 | 11 | — | 0110-giac-2.js |
| boxText | 6749 | 5 | — | 0110-giac-2.js |
| asUnknown | 6757 | 5 | — | 0110-giac-2.js |
| formUnknown | 6765 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6767 | 9 | — | 0110-giac-2.js |
| formVar | 6777 | 5 | — | 0110-giac-2.js |
| formValue | 6782 | 10 | — | 0110-giac-2.js |
| eqNames | 6793 | 4 | — | 0110-giac-2.js |
| countEq | 6797 | 1 | — | 0110-giac-2.js |
| formProblems | 6799 | 36 | — | 0110-giac-2.js |
| formMissing | 6836 | 9 | — | 0110-giac-2.js |
| openForm | 6846 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6969 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7031 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7055 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7105 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7109 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7144 | 7 | — | 0110-giac-2.js |
| showCellPos | 7151 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7156 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7185 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7195 | 1 | — | 0110-giac-2.js |
| buildEquations | 7196 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7230 | 2 | — | 0110-giac-2.js |
| removeEquation | 7232 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7243 | 6 | — | 0110-giac-2.js |
| eqSide | 7250 | 5 | — | 0110-giac-2.js |
| solveExpr | 7255 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7269 | 4 | — | 0110-giac-2.js |
| closeForm | 7273 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7285 | 4 | — | 0110-giac-2.js |
| focusBox | 7292 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7301 | 11 | — | 0110-giac-2.js |
| formEnter | 7315 | 17 | — | 0110-giac-2.js |
| formChanged | 7332 | 68 | — | 0110-giac-2.js |
| revealResult | 7404 | 14 | — | 0110-giac-2.js |
| formInsert | 7419 | 16 | — | 0110-giac-2.js |
| formCalculate | 7435 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7468 | 8 | — | 0110-giac-2.js |
| formRestore | 7476 | 8 | — | 0110-giac-2.js |
| formRemember | 7485 | 19 | — | 0110-giac-2.js |
| keepDraft | 7507 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7512 | 5 | — | 0110-giac-2.js |
| formStep | 7518 | 14 | — | 0110-giac-2.js |
| formClear | 7532 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7543 | 23 | — | 0110-giac-2.js |
| matrixCells | 7567 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7577 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7590 | 8 | — | 0110-giac-2.js |
| tableIn | 7607 | 18 | — | 0110-giac-2.js |
| splitRow | 7625 | 1 | — | 0110-giac-2.js |
| pasteValue | 7641 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7649 | 10 | — | 0110-giac-2.js |
| pastedValues | 7660 | 7 | — | 0110-giac-2.js |
| pastedCells | 7668 | 8 | — | 0110-giac-2.js |
| pasteText | 7678 | 6 | — | 0110-giac-2.js |
| clipApi | 7687 | 1 | — | 0110-giac-2.js |
| clipShow | 7690 | 4 | — | 0110-giac-2.js |
| clipLook | 7694 | 8 | — | 0110-giac-2.js |
| clipPaste | 7702 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7715 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7784 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7793 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7822 | 27 | — | 0110-giac-2.js |
| parseBlock | 7850 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7864 | 21 | — | 0110-giac-2.js |
| formPaste | 7885 | 28 | — | 0110-giac-2.js |
| splitTop | 7915 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7926 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7969 | 9 | — | 0110-giac-2.js |
| hasX | 7984 | 1 | — | 0110-giac-2.js |
| r6 | 7985 | 1 | — | 0110-giac-2.js |
| eqVars | 7986 | 4 | — | 0110-giac-2.js |
| formGraphable | 7990 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8010 | 12 | — | 0110-giac-2.js |
| around | 8022 | 1 | — | 0110-giac-2.js |
| pairText | 8024 | 1 | — | 0110-giac-2.js |
| formGraph | 8025 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8109 | 11 | — | 0120-giac-3.js |
| plotSystem | 8121 | 15 | — | 0120-giac-3.js |
| matrixRows | 8147 | 15 | — | 0120-giac-3.js |
| graphRoute | 8162 | 39 | — | 0120-giac-3.js |
| graphOf | 8201 | 23 | — | 0120-giac-3.js |
| graphLabel | 8225 | 2 | — | 0120-giac-3.js |
| plottable | 8232 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8244 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8261 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8268 | 1 | — | 0120-giac-3.js |
| beforeClose | 8270 | 4 | — | 0120-giac-3.js |
| selectBox | 8276 | 17 | — | 0120-giac-3.js |
| firstPart | 8295 | 1 | — | 0120-giac-3.js |
| referenceParts | 8309 | 1 | — | 0120-giac-3.js |
| referenceText | 8310 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8311 | 1 | — | 0120-giac-3.js |
| lineRefs | 8313 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8314 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8341 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8363 | 1 | — | 0120-giac-3.js |
| asValue | 8366 | 1 | — | 0120-giac-3.js |
| refsPut | 8368 | 23 | — | 0120-giac-3.js |
| putAns | 8397 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8408 | 1 | — | 0120-giac-3.js |
| isOwnName | 8419 | 1 | — | 0120-giac-3.js |
| ansApart | 8420 | 1 | — | 0120-giac-3.js |
| ansFixed | 8421 | 12 | — | 0120-giac-3.js |
| ansNot | 8433 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8447 | 1 | — | 0120-giac-3.js |
| hasConstant | 8480 | 4 | — | 0120-giac-3.js |
| rowValue | 8485 | 9 | — | 0120-giac-3.js |
| wrapValue | 8499 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8502 | 7 | — | 0120-giac-3.js |
| roundHowText | 8510 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8516 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8522 | 1 | — | 0120-giac-3.js |
| sureZeros | 8527 | 6 | — | 0120-giac-3.js |
| endsOf | 8534 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8538 | 1 | — | 0120-giac-3.js |
| farFrom | 8540 | 8 | — | 0120-giac-3.js |
| halfUlp | 8549 | 1 | — | 0120-giac-3.js |
| keptValue | 8557 | 11 | — | 0120-giac-3.js |
| applyUnc | 8570 | 1 | — | 0120-giac-3.js |
| settlePM | 8575 | 1 | — | 0120-giac-3.js |
| settleUnc | 8580 | 24 | — | 0120-giac-3.js |
| pmRight | 8621 | 1 | — | 0120-giac-3.js |
| lossKind | 8622 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8637 | 1 | — | 0120-giac-3.js |
| lossFound | 8641 | 18 | — | 0120-giac-3.js |
| settleLoss | 8661 | 35 | — | 0120-giac-3.js |
| lossPreview | 8698 | 6 | — | 0120-giac-3.js |
| decParts | 8706 | 1 | — | 0120-giac-3.js |
| sigDigits | 8708 | 1 | — | 0120-giac-3.js |
| roundSig | 8710 | 1 | — | 0120-giac-3.js |
| decAgree | 8712 | 1 | — | 0120-giac-3.js |
| curPrecision | 8714 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8718 | 1 | — | 0120-giac-3.js |
| ansBack | 8734 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8751 | 1 | — | 0120-giac-3.js |
| bigGet | 8757 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8760 | 1 | — | 0120-giac-3.js |
| bigTried | 8761 | 1 | — | 0120-giac-3.js |
| hpGet | 8762 | 1 | — | 0120-giac-3.js |
| selUnc | 8766 | 5 | — | 0120-giac-3.js |
| lineUsable | 8772 | 1 | — | 0120-giac-3.js |
| refApprox | 8774 | 7 | — | 0120-giac-3.js |
| refineRefs | 8785 | 36 | — | 0120-giac-3.js |
| askExact | 8831 | 8 | — | 0120-giac-3.js |
| askValue | 8839 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8855 | 23 | — | 0120-giac-3.js |
| knowSure | 8880 | 26 | — | 0120-giac-3.js |
| sureRefs | 8907 | 6 | — | 0120-giac-3.js |
| lineAgain | 8918 | 1 | — | 0120-giac-3.js |
| ungrouped | 8919 | 1 | — | 0120-giac-3.js |
| bigExact | 8920 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8961 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8973 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8979 | 4 | — | 0120-giac-3.js |
| insertResult | 8984 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9022 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9031 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9033 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9039 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9040 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9048 | 1 | — | 0120-giac-3.js |
| renderHistory | 9056 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9095 | 6 | — | 0120-giac-3.js |
| drawOlder | 9101 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9118 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9122 | 12 | — | 0120-giac-3.js |
| seenExpr | 9135 | 1 | — | 0120-giac-3.js |
| historyItem | 9137 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9202 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9228 | 16 | — | 0120-giac-3.js |
| oneItems | 9251 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9252 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9253 | 11 | — | 0120-giac-3.js |
| oneLines | 9264 | 19 | — | 0120-giac-3.js |
| edgeFade | 9285 | 6 | — | 0120-giac-3.js |
| fadeSel | 9295 | 1 | — | 0120-giac-3.js |
| fadesIn | 9296 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9309 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9322 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9356 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9378 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9379 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9387 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9422 | 1 | — | 0120-giac-3.js |
| historyMenu | 9423 | 93 | — | 0120-giac-3.js |
| functionOfX | 9518 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9527 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9542 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9601 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9611 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9623 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9638 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9643 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9656 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9658 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9671 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9674 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9695 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9701 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9702 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9709 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9739 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9740 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9744 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9762 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9880 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9928 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10117 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10180 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10215 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10236 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11350 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11364 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11367 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11373 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11374 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11391 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11395 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11396 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11408 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11418 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11480 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11520 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11653 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11690 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11697 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11698 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11710 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11711 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11712 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11713 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11719 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11748 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11760 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11770 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11786 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11840 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11881 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11890 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11899 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11908 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11918 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11934 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11942 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11948 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11964 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11968 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11980 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11981 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11983 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11986 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11992 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12008 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12009 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12011 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12018 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12039 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12050 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12061 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12084 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12094 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12104 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12111 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12119 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12120 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12169 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12173 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12185 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12239 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12251 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12269 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12270 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12271 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12271 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12271 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12275 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12286 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12287 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12293 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12310 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12317 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12328 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12336 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12364 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12366 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12380 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12395 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12428 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12442 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12449 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12450 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12462 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12467 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12629 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12640 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12658 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12667 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12688 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12694 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12715 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12721 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12731 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12746 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12779 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12784 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12823 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12851 | 4 | — | 0150-a-line-of-the.js |
| layers | 12855 | 17 | — | 0150-a-line-of-the.js |
| panel | 12874 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12919 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12994 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13025 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13042 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13093 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13123 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13150 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13155 | 14 | — | 0160-examples.js |
| runStarter | 13169 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13179 | 1 | — | 0160-examples.js |
| useExample | 13321 | 4 | — | 0160-examples.js |
| openExamples | 13325 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13361 | 8 | — | 0170-catalogs.js |
| readCatalog | 13376 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13442 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13450 | 7 | — | 0170-catalogs.js |
| catName | 13498 | 1 | — | 0170-catalogs.js |
| openCatalog | 13668 | 67 | — | 0170-catalogs.js |
| localName | 13740 | 8 | — | 0170-catalogs.js |
| catalogRow | 13748 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13788 | 6 | — | 0170-catalogs.js |
| argSep | 13796 | 1 | — | 0170-catalogs.js |
| syntaxText | 13797 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13808 | 4 | — | 0170-catalogs.js |
| useItem | 13812 | 5 | — | 0170-catalogs.js |
| unitText | 13855 | 5 | — | 0170-catalogs.js |
| loadSugData | 13860 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13867 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13895 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13911 | 15 | — | 0170-catalogs.js |
| unitsIn | 13928 | 14 | — | 0170-catalogs.js |
| unitNote | 13942 | 1 | — | 0170-catalogs.js |
| conversionChips | 13982 | 13 | — | 0170-catalogs.js |
| nameChips | 13997 | 40 | — | 0170-catalogs.js |
| ownChips | 14038 | 7 | — | 0170-catalogs.js |
| unitCategory | 14046 | 4 | — | 0170-catalogs.js |
| showSuggest | 14050 | 11 | — | 0170-catalogs.js |
| applySuggest | 14062 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14088 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14130 | 62 | — | 0170-catalogs.js |
| argContext | 14198 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14216 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14253 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14287 | 1 | — | 0180-plot.js |
| topParts | 14289 | 12 | — | 0180-plot.js |
| topEquals | 14302 | 9 | — | 0180-plot.js |
| polarText | 14312 | 1 | — | 0180-plot.js |
| lineItems | 14314 | 28 | — | 0180-plot.js |
| equal2dKey | 14346 | 1 | — | 0180-plot.js |
| equal2dFor | 14347 | 9 | — | 0180-plot.js |
| plotItems | 14356 | 7 | — | 0180-plot.js |
| itemDefines | 14366 | 1 | — | 0180-plot.js |
| boxKind | 14381 | 1 | — | 0180-plot.js |
| tRange | 14383 | 1 | — | 0180-plot.js |
| sampleCurve | 14385 | 28 | — | 0180-plot.js |
| marchCells | 14415 | 48 | — | 0180-plot.js |
| gridAxis | 14463 | 1 | — | 0180-plot.js |
| computeImplicit | 14465 | 50 | — | 0180-plot.js |
| implicitWindow | 14516 | 8 | — | 0180-plot.js |
| shownExpr | 14527 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14539 | 1 | — | 0190-sliders.js |
| fkLetters | 14542 | 4 | — | 0190-sliders.js |
| sliderLetters | 14546 | 10 | — | 0190-sliders.js |
| withSliders | 14557 | 4 | — | 0190-sliders.js |
| sliderOf | 14564 | 9 | — | 0190-sliders.js |
| sliderSet | 14573 | 5 | — | 0190-sliders.js |
| sliderValues | 14578 | 5 | — | 0190-sliders.js |
| sliderShown | 14583 | 1 | — | 0190-sliders.js |
| sliderBox | 14586 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14714 | 22 | — | 0190-sliders.js |
| sliderGif | 14738 | 39 | — | 0190-sliders.js |
| frameWithBand | 14778 | 12 | — | 0190-sliders.js |
| closedCurve | 14792 | 6 | — | 0190-sliders.js |
| selfCrossings | 14804 | 35 | — | 0190-sliders.js |
| crossesItself | 14839 | 40 | — | 0190-sliders.js |
| polarCover | 14888 | 42 | — | 0190-sliders.js |
| overlapShare | 14930 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14970 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15001 | 1 | — | 0190-sliders.js |
| curveValue | 15002 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15023 | 23 | — | 0190-sliders.js |
| computeCurves | 15046 | 12 | — | 0190-sliders.js |
| curvesBox | 15059 | 8 | — | 0190-sliders.js |
| drawCurves | 15067 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15087 | 10 | — | 0190-sliders.js |
| openPlot | 15097 | 213 | — | 0190-sliders.js |
| openPlotWith | 15318 | 30 | — | 0190-sliders.js |
| askEngine | 15353 | 4 | — | 0190-sliders.js |
| askNumber | 15362 | 4 | — | 0190-sliders.js |
| askText | 15368 | 1 | — | 0190-sliders.js |
| withoutC | 15372 | 8 | — | 0190-sliders.js |
| applyPending | 15381 | 45 | — | 0190-sliders.js |
| compute | 15440 | 100 | — | 0190-sliders.js |
| autoView | 15540 | 50 | — | 0190-sliders.js |
| ctlRoom | 15591 | 4 | — | 0190-sliders.js |
| withoutRoom | 15596 | 5 | — | 0190-sliders.js |
| gifRoom | 15602 | 5 | — | 0190-sliders.js |
| niceStep | 15607 | 6 | — | 0190-sliders.js |
| fmt | 15614 | 7 | — | 0190-sliders.js |
| gridValues | 15623 | 8 | — | 0190-sliders.js |
| viewOk | 15632 | 4 | — | 0190-sliders.js |
| draw | 15636 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15747 | 27 | — | 0190-sliders.js |
| shortValue | 15776 | 10 | — | 0190-sliders.js |
| zoom | 15786 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15817 | 134 | — | 0190-sliders.js |
| showPoint | 15951 | 22 | — | 0190-sliders.js |
| setItems | 15974 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16006 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16054 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16055 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16060 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16079 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16083 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16084 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16099 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16128 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16142 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16167 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16230 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16235 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16236 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16238 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16242 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16254 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16268 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16274 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16283 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16309 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16327 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16351 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16363 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16372 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16375 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16377 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16385 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16405 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16428 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16436 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16438 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16452 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16478 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16480 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16486 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16508 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16510 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16530 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16553 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16559 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16567 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16589 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16620 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16626 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16636 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16668 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16688 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16690 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16700 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16718 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16726 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16735 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16765 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16777 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16790 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16792 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16797 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16803 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16804 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16806 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16807 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16814 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16824 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16832 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16884 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16905 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16910 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16918 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16933 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16965 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17034 | 65 | — | 0230-area.js |
| syncAreaBox | 17100 | 8 | — | 0230-area.js |
| setAreaOpen | 17110 | 11 | — | 0230-area.js |
| revToggled | 17123 | 11 | — | 0230-area.js |
| revFailed | 17142 | 6 | — | 0230-area.js |
| revLit | 17148 | 1 | — | 0230-area.js |
| revTo3d | 17149 | 25 | — | 0230-area.js |
| revHint | 17176 | 13 | — | 0230-area.js |
| revReady | 17191 | 7 | — | 0230-area.js |
| buildShapes | 17202 | 27 | — | 0230-area.js |
| buildShapes2d | 17229 | 1 | — | 0230-area.js |
| drawShape2d | 17232 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17244 | 23 | — | 0230-area.js |
| areaG | 17267 | 1 | — | 0230-area.js |
| areaTyped | 17271 | 1 | — | 0230-area.js |
| areaPairChanged | 17272 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17344 | 16 | — | 0230-area.js |
| findCrossings | 17364 | 52 | — | 0230-area.js |
| crossingsOver | 17419 | 12 | — | 0230-area.js |
| short | 17432 | 1 | — | 0230-area.js |
| splitRoots | 17434 | 8 | — | 0230-area.js |
| computeArea | 17445 | 12 | — | 0230-area.js |
| areaNotDrawn | 17458 | 10 | — | 0230-area.js |
| areaKey | 17469 | 4 | — | 0230-area.js |
| showAreaMode | 17473 | 7 | — | 0230-area.js |
| setAreaMode | 17480 | 11 | — | 0230-area.js |
| revealArea | 17492 | 9 | — | 0230-area.js |
| computeAreaOnly | 17502 | 95 | — | 0230-area.js |
| seriesY | 17599 | 11 | — | 0230-area.js |
| drawArea | 17610 | 88 | — | 0230-area.js |
| fmtK | 17699 | 5 | — | 0230-area.js |
| revState | 17705 | 4 | — | 0230-area.js |
| revUndoable | 17709 | 12 | — | 0230-area.js |
| revRestore | 17721 | 7 | — | 0230-area.js |
| revOpen | 17729 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17748 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17749 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17751 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17756 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17768 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17771 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17784 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17799 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17848 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17855 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17862 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17873 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17896 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17917 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17931 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17941 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17945 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18000 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18002 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18148 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18175 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18266 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18412 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18444 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18457 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18473 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18474 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18476 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18488 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18501 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18508 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18512 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18523 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18729 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18746 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18912 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18930 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18933 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18957 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18977 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18984 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19009 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19022 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19088 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19201 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19236 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19249 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19279 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19301 | 1 | — | 0260-volume.js |
| shapeTo3d | 19303 | 7 | — | 0260-volume.js |
| buildVolume3d | 19310 | 146 | — | 0260-volume.js |
| volumeAuto | 19458 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19470 | 7 | — | 0260-volume.js |
| drawSphere | 19479 | 26 | — | 0260-volume.js |
| clearVolume | 19506 | 8 | — | 0260-volume.js |
| setVolumeShade | 19516 | 15 | — | 0260-volume.js |
| solidNow | 19539 | 7 | — | 0260-volume.js |
| showSolidValues | 19546 | 17 | — | 0260-volume.js |
| solidRefresh | 19564 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19569 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19576 | 30 | — | 0260-volume.js |
| volumeSetup | 19607 | 10 | — | 0260-volume.js |
| realRegion | 19627 | 10 | — | 0260-volume.js |
| findRealRegion | 19637 | 58 | — | 0260-volume.js |
| signChanges | 19696 | 9 | — | 0260-volume.js |
| polar | 19705 | 1 | — | 0260-volume.js |
| regionExpr | 19708 | 6 | — | 0260-volume.js |
| regionNumeric | 19716 | 10 | — | 0260-volume.js |
| regionDigits | 19727 | 1 | — | 0260-volume.js |
| regionExact | 19733 | 1 | — | 0260-volume.js |
| regionIntegral | 19736 | 8 | — | 0260-volume.js |
| aboutValue | 19745 | 1 | — | 0260-volume.js |
| computeVolume | 19748 | 32 | — | 0260-volume.js |
| encOffer | 19783 | 9 | — | 0260-volume.js |
| computeSurface | 19794 | 71 | — | 0260-volume.js |
| encD | 19888 | 1 | — | 0260-volume.js |
| encGrid | 19890 | 5 | — | 0260-volume.js |
| encParts | 19896 | 22 | — | 0260-volume.js |
| encEdge | 19920 | 14 | — | 0260-volume.js |
| nearSimples | 19935 | 12 | — | 0260-volume.js |
| nearSimple | 19947 | 1 | — | 0260-volume.js |
| shiftSq | 19949 | 1 | — | 0260-volume.js |
| encValues | 19951 | 1 | — | 0260-volume.js |
| encRound | 19953 | 39 | — | 0260-volume.js |
| encRect | 19994 | 33 | — | 0260-volume.js |
| encSum | 20029 | 28 | — | 0260-volume.js |
| encNumeric | 20059 | 6 | — | 0260-volume.js |
| encText | 20066 | 12 | — | 0260-volume.js |
| encExpr | 20080 | 13 | — | 0260-volume.js |
| encIntegral | 20095 | 20 | — | 0260-volume.js |
| encRegion | 20118 | 34 | — | 0260-volume.js |
| computeEnclosed | 20153 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20243 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20244 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20257 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20269 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20290 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20292 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20392 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20465 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20482 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20482 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20484 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20492 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20507 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20515 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20521 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20556 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20566 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20578 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20662 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20668 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20677 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20756 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20758 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20767 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20792 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20823 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20889 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20909 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20922 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20933 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20934 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20940 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20998 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20999 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20999 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21000 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21001 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21002 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21003 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21040 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21054 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21055 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21061 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21085 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21094 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21129 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21136 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21139 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21146 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21164 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21171 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21199 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21205 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21206 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21396 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21409 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21459 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21467 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21483 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21517 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21535 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21536 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21543 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21549 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21561 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21566 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21581 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21600 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21621 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21671 | 10 | — | 0290-3d-plot-1.js |
| labText | 21682 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21685 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21686 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21697 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21712 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21717 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21736 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21751 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21780 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21782 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21784 | 1 | — | 0290-3d-plot-1.js |
| digits | 21786 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21796 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21800 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21807 | 29 | — | 0290-3d-plot-1.js |
| digText | 21837 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21846 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21848 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21850 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21854 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21866 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21946 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21955 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21971 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21978 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22153 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22180 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22209 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22230 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22242 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22255 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22268 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22326 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22329 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22358 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22436 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22467 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22508 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22553 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22560 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22566 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22575 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22580 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22586 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22587 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22588 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22592 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22593 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22594 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22602 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22654 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22678 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22735 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22765 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22798 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22822 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22829 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22888 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22895 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23106 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23125 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23168 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23171 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23172 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23174 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23178 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23184 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23299 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23348 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23368 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23503 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23516 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23573 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23694 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23859 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23902 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24103 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24124 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24126 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24137 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24156 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24187 | 1 | — | 0310-3d-plot-3.js |
| pp | 24189 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24192 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24199 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24209 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24216 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24254 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24294 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24302 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24309 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24339 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24341 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24348 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24365 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24379 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24454 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24569 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24639 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24668 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24721 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24746 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24805 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24817 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25069 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25073 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25860 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25873 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25894 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25925 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26145 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26146 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26148 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26157 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26158 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26162 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26170 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26171 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26177 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26188 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26189 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26202 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26235 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26249 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26269 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26292 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26316 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26336 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26353 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26358 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26364 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26378 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26379 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26404 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26430 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26444 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26468 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26481 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26508 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27052 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27058 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27062 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27063 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27064 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27070 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27089 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27147 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27151 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27157 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27165 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27178 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27383 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27440 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27443 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27446 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27447 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27448 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27474 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27481 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27493 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27502 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27522 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27545 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27551 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27555 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27574 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27612 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27656 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27690 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27692 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27693 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27699 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27701 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27713 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27726 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27738 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27749 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27768 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27781 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27803 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27810 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27822 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27827 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27872 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27900 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27915 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27963 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28211 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28236 | 14 | — | 0380-user-definitions.js |
| noteNames | 28251 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28270 | 8 | — | 0380-user-definitions.js |
| noArgument | 28279 | 1 | — | 0380-user-definitions.js |
| savedForm | 28281 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28286 | 30 | — | 0380-user-definitions.js |
| renameDef | 28320 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28331 | 5 | — | 0380-user-definitions.js |
| defsNow | 28381 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28387 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28403 | 1 | — | 0380-user-definitions.js |
| openDefs | 28404 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28559 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28567 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28586 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28621 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28632 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28633 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28645 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28652 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28661 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28665 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28713 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28725 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28746 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28758 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28771 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28784 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28785 | 31 | — | 0400-history-search-selection.js |
| selKey | 28821 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28822 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28846 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28871 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28879 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28908 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28915 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28929 | 15 | — | 0400-history-search-selection.js |
| putSum | 28945 | 35 | — | 0400-history-search-selection.js |
| selMore | 28980 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29018 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29023 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29035 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29036 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29052 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29061 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29098 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29112 | 7 | — | 0410-memory-keys.js |
| showMemory | 29119 | 12 | — | 0410-memory-keys.js |
| memOp | 29137 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29157 | 1 | — | 0410-memory-keys.js |
| memRecall | 29166 | 3 | — | 0410-memory-keys.js |
| memAdd | 29171 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29245 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29250 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29265 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29283 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29298 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29315 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29320 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29337 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29347 | 5 | — | 0420-what-is-new.js |
| CARDS | 29354 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29365 | 5 | — | 0420-what-is-new.js |
| closeNews | 29372 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29373 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29417 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29440 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29441 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29444 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29455 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29457 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29485 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29491 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29499 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29504 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29513 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29563 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29565 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29581 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29591 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29601 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29609 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29611 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29632 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29654 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29672 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29681 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29698 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29701 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29707 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29716 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29726 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29737 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29762 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29766 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29773 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29794 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29795 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29809 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29815 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29821 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29836 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29940 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29947 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29975 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29981 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29990 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29997 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30004 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30010 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30015 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30020 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30021 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30022 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30031 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30036 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30047 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30054 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30078 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30081 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30095 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30096 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30105 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30136 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30146 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30151 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30154 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30157 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30161 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30172 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30191 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30432 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30449 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30451 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30459 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30463 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30470 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30479 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30486 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30493 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30516 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30517 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30521 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30533 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30547 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30609 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30642 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30729 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30746 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30751 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30757 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30795 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30797 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30799 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30802 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30809 | 1 | — | 0440-everyday-calculations.js |
| grown | 30812 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30814 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30894 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30896 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30936 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30943 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30945 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30946 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30948 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30948 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30950 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30952 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30955 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30959 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30959 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30961 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30962 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30963 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30965 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30967 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30980 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30984 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30985 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30989 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31048 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31060 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31070 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31168 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31242 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31293 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31370 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31414 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31424 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31486 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31493 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31495 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31515 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31516 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31517 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31519 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31522 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31523 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31569 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31584 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31588 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31594 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31600 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31647 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31663 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31665 | 5 | — | 0460-statistics-1.js |
| statNum | 31671 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31686 | 5 | — | 0460-statistics-1.js |
| statVal | 31695 | 4 | — | 0460-statistics-1.js |
| statPlain | 31707 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31718 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31730 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31742 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31755 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31762 | 4 | — | 0460-statistics-1.js |
| statMedian | 31772 | 1 | — | 0460-statistics-1.js |
| statSum | 31776 | 5 | — | 0460-statistics-1.js |
| statDevs | 31783 | 4 | — | 0460-statistics-1.js |
| statOne | 31788 | 17 | — | 0460-statistics-1.js |
| allSame | 31808 | 1 | — | 0460-statistics-1.js |
| statLine | 31811 | 17 | — | 0460-statistics-1.js |
| statR2 | 31831 | 9 | — | 0460-statistics-1.js |
| statModels | 31841 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31966 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31980 | 1 | — | 0460-statistics-1.js |
| notePut | 31981 | 1 | — | 0460-statistics-1.js |
| noteSum | 31982 | 1 | — | 0460-statistics-1.js |
| cellPut | 31985 | 1 | — | 0460-statistics-1.js |
| cellSum | 31986 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31987 | 21 | — | 0460-statistics-1.js |
| slipKey | 32036 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32038 | 155 | — | 0460-statistics-1.js |
| importDecode | 32210 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32228 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32249 | 7 | — | 0460-statistics-1.js |
| importParse | 32257 | 33 | — | 0460-statistics-1.js |
| importFailText | 32290 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32304 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32319 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32395 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32419 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32425 | 2 | — | 0460-statistics-1.js |
| noteWord | 32429 | 1 | — | 0460-statistics-1.js |
| noteUses | 32431 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32445 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33158 | 9 | — | 0470-statistics-2.js |
| DISTS | 33168 | 7 | — | 0470-statistics-2.js |
| distCheck | 33177 | 7 | — | 0470-statistics-2.js |
| distPdf | 33185 | 14 | — | 0470-statistics-2.js |
| distMoments | 33220 | 7 | — | 0470-statistics-2.js |
| distRange | 33227 | 8 | — | 0470-statistics-2.js |
| distExpr | 33241 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33256 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33276 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33319 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33347 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33363 | 8 | — | 0470-statistics-2.js |
| tickNum | 33371 | 1 | — | 0470-statistics-2.js |
| binStep | 33375 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33386 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33388 | 1 | — | 0470-statistics-2.js |
| statsNow | 33394 | 1 | — | 0470-statistics-2.js |
| statsWith | 33401 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33413 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33436 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33450 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34206 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34212 | 5 | — | 0470-statistics-2.js |
| unitKind | 34230 | 1 | — | 0470-statistics-2.js |
| convUnits | 34233 | 1 | — | 0470-statistics-2.js |
| unitShort | 34235 | 1 | — | 0470-statistics-2.js |
| unitName | 34237 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34239 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34240 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34242 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34244 | 4 | — | 0470-statistics-2.js |
| plainText | 34254 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34256 | 6 | — | 0470-statistics-2.js |
| currencySign | 34263 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34270 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34276 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34278 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34281 | 1 | — | 0470-statistics-2.js |
| unitParts | 34283 | 13 | — | 0470-statistics-2.js |
| unitWords | 34297 | 1 | — | 0470-statistics-2.js |
| unitFind | 34299 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34321 | 33 | — | 0470-statistics-2.js |
| openConverter | 34356 | 5 | — | 0470-statistics-2.js |
| convertPane | 34368 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34375 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34839 | 7 | — | 0480-tools-1.js |
| toolTexts | 34851 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34864 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34873 | 4 | — | 0480-tools-1.js |
| toolMoment | 34882 | 1 | — | 0480-tools-1.js |
| toolCopy | 34883 | 1 | — | 0480-tools-1.js |
| toolKeep | 34884 | 1 | — | 0480-tools-1.js |
| toolMemo | 34886 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34887 | 1 | — | 0480-tools-1.js |
| itApi | 34888 | 8 | — | 0480-tools-1.js |
| loadCAD | 34897 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34903 | 4 | — | 0480-tools-1.js |
| cadApi | 34907 | 12 | — | 0480-tools-1.js |
| openCAD | 34919 | 4 | — | 0480-tools-1.js |
| pickCad | 34925 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34950 | 8 | — | 0480-tools-1.js |
| cadArrived | 34958 | 26 | — | 0480-tools-1.js |
| loadAR | 34985 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34988 | 4 | — | 0480-tools-1.js |
| arApi | 34994 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35001 | 3 | — | 0480-tools-1.js |
| loadTech | 35007 | 4 | — | 0480-tools-1.js |
| jsonOf | 35011 | 1 | — | 0480-tools-1.js |
| techApi | 35012 | 23 | — | 0480-tools-1.js |
| openTech | 35035 | 3 | — | 0480-tools-1.js |
| openToolLine | 35039 | 1 | — | 0480-tools-1.js |
| itKindOf | 35044 | 17 | — | 0480-tools-1.js |
| itWork | 35061 | 4 | — | 0480-tools-1.js |
| itPreview | 35066 | 8 | — | 0480-tools-1.js |
| itCommit | 35075 | 13 | — | 0480-tools-1.js |
| updateItBand | 35091 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35107 | 3 | — | 0480-tools-1.js |
| useTool | 35110 | 12 | — | 0480-tools-1.js |
| toolRow | 35122 | 5 | — | 0480-tools-1.js |
| openTools | 35128 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35198 | 2 | — | 0480-tools-1.js |
| PV | 35201 | 23 | — | 0480-tools-1.js |
| PHYS | 35226 | 146 | — | 0480-tools-1.js |
| typedSig | 35374 | 8 | — | 0480-tools-1.js |
| sigRound | 35386 | 17 | — | 0480-tools-1.js |
| unitShow | 35404 | 1 | — | 0480-tools-1.js |
| supNum | 35405 | 1 | — | 0480-tools-1.js |
| unitDim | 35408 | 8 | — | 0480-tools-1.js |
| closedExpr | 35419 | 1 | — | 0480-tools-1.js |
| physValue | 35420 | 16 | — | 0480-tools-1.js |
| physParse | 35437 | 6 | — | 0480-tools-1.js |
| physAsk | 35456 | 1 | — | 0480-tools-1.js |
| physGate | 35458 | 25 | — | 0480-tools-1.js |
| physSolve | 35483 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35535 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35732 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35733 | 1 | — | 0480-tools-1.js |
| prRng | 35736 | 5 | — | 0480-tools-1.js |
| prGcd | 35741 | 1 | — | 0480-tools-1.js |
| prQ | 35742 | 1 | — | 0480-tools-1.js |
| prQtext | 35743 | 1 | — | 0480-tools-1.js |
| prPoly | 35746 | 9 | — | 0480-tools-1.js |
| prMake | 35756 | 75 | — | 0480-tools-1.js |
| prSteps | 35832 | 1 | — | 0480-tools-1.js |
| prAsk | 35833 | 6 | — | 0480-tools-1.js |
| prAnswer | 35840 | 8 | — | 0480-tools-1.js |
| prParts | 35849 | 7 | — | 0480-tools-1.js |
| prJudge | 35857 | 23 | — | 0480-tools-1.js |
| prHint | 35881 | 11 | — | 0480-tools-1.js |
| prRedo | 35892 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35893 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35894 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35898 | 2 | — | 0480-tools-1.js |
| prIsIT | 35900 | 1 | — | 0480-tools-1.js |
| prSub | 35901 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35902 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35903 | 76 | — | 0480-tools-1.js |
| prAskIT | 35979 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36005 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36017 | 18 | — | 0480-tools-1.js |
| prHintIT | 36036 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36064 | 32 | — | 0480-tools-1.js |
| itGoName | 36212 | 6 | — | 0490-tools-2.js |
| itGo | 36218 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36223 | 23 | — | 0490-tools-2.js |
| openITIndex | 36246 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36260 | 13 | — | 0490-tools-2.js |
| prPrint | 36273 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36283 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36393 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36477 | 1 | — | 0490-tools-2.js |
| cardOf | 36486 | 1 | — | 0490-tools-2.js |
| levelName | 36487 | 1 | — | 0490-tools-2.js |
| openLearn | 36488 | 31 | — | 0490-tools-2.js |
| cardGraph | 36520 | 37 | — | 0490-tools-2.js |
| cardExample | 36561 | 18 | — | 0490-tools-2.js |
| cardSection | 36579 | 1 | — | 0490-tools-2.js |
| symLearned | 36596 | 1 | — | 0490-tools-2.js |
| symDictInto | 36597 | 25 | — | 0490-tools-2.js |
| symExample | 36626 | 7 | — | 0490-tools-2.js |
| symSlider | 36634 | 28 | — | 0490-tools-2.js |
| openSymCard | 36663 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36690 | 33 | — | 0490-tools-2.js |
| openCard | 36724 | 35 | — | 0490-tools-2.js |
| autoArgs | 36760 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36761 | 27 | — | 0490-tools-2.js |
| keyWhere | 36792 | 8 | — | 0490-tools-2.js |
| howShown | 36800 | 1 | — | 0490-tools-2.js |
| howGo | 36801 | 1 | — | 0490-tools-2.js |
| howRow | 36802 | 9 | — | 0490-tools-2.js |
| cardForLine | 36812 | 24 | — | 0490-tools-2.js |
| cardKeys | 36837 | 1 | — | 0490-tools-2.js |
| cardHow | 36842 | 7 | — | 0490-tools-2.js |
| lsE | 36850 | 1 | — | 0490-tools-2.js |
| lsS | 36851 | 1 | — | 0490-tools-2.js |
| ownText | 36853 | 1 | — | 0490-tools-2.js |
| lessonFill | 36864 | 10 | — | 0490-tools-2.js |
| prHow | 36876 | 1 | — | 0490-tools-2.js |
| unitSheet | 36879 | 10 | — | 0490-tools-2.js |
| newestLine | 36892 | 1 | — | 0490-tools-2.js |
| openToolId | 36893 | 1 | — | 0490-tools-2.js |
| open3dTry | 36895 | 7 | — | 0490-tools-2.js |
| needLine | 36902 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36903 | 36 | — | 0490-tools-2.js |
| openAppCard | 36939 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36958 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36963 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36971 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 36981 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37015 | 8 | — | 0500-lists.js |
| openLists | 37023 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37047 | 2 | — | 0510-result-actions.js |
| copyActs | 37049 | 1 | — | 0510-result-actions.js |
| valueSheet | 37050 | 6 | — | 0510-result-actions.js |
| resultSheet | 37064 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37077 | 7 | — | 0510-result-actions.js |
| keepResult | 37092 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37102 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37283 | 24 | — | 0520-settings.js |
| openSettings | 37307 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37516 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37558 | 1 | — | 0520-settings.js |
| updateChips | 37559 | 12 | — | 0520-settings.js |
| fitBar | 37579 | 6 | — | 0520-settings.js |
| fitEntry | 37604 | 33 | — | 0520-settings.js |
| fieldInSight | 37639 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37649 | 10 | — | 0520-settings.js |
| precisionOther | 37660 | 6 | — | 0520-settings.js |
| cycle | 37666 | 7 | — | 0520-settings.js |
| quickNow | 37677 | 1 | — | 0520-settings.js |
| quickSheet | 37678 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37700 | 6 | — | 0520-settings.js |
| saveSettings | 37711 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37729 | 5 | — | 0530-about.js |
| shareApp | 37735 | 6 | — | 0530-about.js |
| sendFeedback | 37743 | 9 | — | 0530-about.js |
| openAbout | 37752 | 53 | — | 0530-about.js |
| loadLicenses | 37806 | 10 | — | 0530-about.js |
| openLicenses | 37816 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37845 | 1 | — | 0540-pro.js |
| proPrompt | 37851 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37888 | 5 | — | 0540-pro.js |
| openTerms | 37896 | 1 | — | 0540-pro.js |
| cautionLine | 37902 | 4 | — | 0540-pro.js |
| joinSentences | 37907 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37912 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37924 | 1 | — | 0540-pro.js |
| PRO_LINE | 37926 | 24 | — | 0540-pro.js |
| PRO_INFO | 37951 | 32 | — | 0540-pro.js |
| proFeatures | 37987 | 7 | — | 0540-pro.js |
| proIco | 38017 | 6 | — | 0540-pro.js |
| freeFeatures | 38024 | 6 | — | 0540-pro.js |
| openPro | 38030 | 7 | — | 0540-pro.js |
| proStrip | 38041 | 18 | — | 0540-pro.js |
| fillPro | 38059 | 78 | — | 0540-pro.js |
| buyPro | 38137 | 4 | — | 0540-pro.js |
| restorePro | 38141 | 5 | — | 0540-pro.js |
| proChanged | 38147 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38163 | 30 | — | 0550-export.js |
| plainNumber | 38198 | 4 | — | 0550-export.js |
| clearHistImport | 38210 | 4 | histImport | 0550-export.js |
| importHistory | 38214 | 6 | histImport | 0550-export.js |
| csvContext | 38235 | 6 | — | 0550-export.js |
| readContext | 38241 | 13 | — | 0550-export.js |
| mapSnapshot | 38254 | 1 | — | 0550-export.js |
| fitFormOk | 38259 | 1 | — | 0550-export.js |
| histArith | 38260 | 1 | — | 0550-export.js |
| histValueOk | 38261 | 1 | — | 0550-export.js |
| saysExact | 38264 | 1 | — | 0550-export.js |
| keptValueOk | 38265 | 1 | — | 0550-export.js |
| histDec | 38273 | 1 | — | 0550-export.js |
| histStale | 38284 | 1 | — | 0550-export.js |
| histOwn | 38286 | 1 | — | 0550-export.js |
| histKindCell | 38287 | 1 | — | 0550-export.js |
| histValueCell | 38295 | 1 | — | 0550-export.js |
| histSolFits | 38298 | 9 | — | 0550-export.js |
| histValueFits | 38310 | 21 | — | 0550-export.js |
| histToolFromFile | 38335 | 15 | — | 0550-export.js |
| exprForm | 38354 | 1 | — | 0550-export.js |
| histKeyExpr | 38355 | 1 | — | 0550-export.js |
| histFromComma | 38357 | 7 | — | 0550-export.js |
| histFromFile | 38368 | 6 | — | 0550-export.js |
| histExprFromFile | 38377 | 4 | — | 0550-export.js |
| histMinute | 38383 | 1 | — | 0550-export.js |
| histFileSame | 38396 | 23 | — | 0550-export.js |
| histAnswerKey | 38422 | 6 | — | 0550-export.js |
| histSameLine | 38431 | 2 | — | 0550-export.js |
| renumberRead | 38437 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38452 | 6 | — | 0550-export.js |
| parseHistoryFile | 38459 | 102 | — | 0550-export.js |
| histCsvKey | 38586 | 1 | — | 0550-export.js |
| readHistoryFile | 38595 | 85 | histPinned | 0550-export.js |
| historyFileText | 38684 | 1 | — | 0550-export.js |
| exportHistory | 38687 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38711 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38716 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38724 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38734 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38740 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38749 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38767 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38797 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38820 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38832 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38843 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38884 | 7 | — | 0570-back-pause.js |
| resetKeys | 38895 | 5 | — | 0570-back-pause.js |
| resetSheet | 38900 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38925 | 12 | — | 0570-back-pause.js |
| undoReady | 38939 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38943 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38945 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38948 | 7 | — | 0570-back-pause.js |
| resetAll | 38955 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38985 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38994 | 23 | — | 0570-back-pause.js |
| defsOf | 39017 | 1 | — | 0570-back-pause.js |
| namesGone | 39019 | 10 | — | 0570-back-pause.js |
| putBackLater | 39032 | 7 | — | 0570-back-pause.js |
| lostSheet | 39041 | 10 | — | 0570-back-pause.js |
| resetUndo | 39051 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39112 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39121 | 4 | — | 0570-back-pause.js |
| plainObj | 39125 | 1 | — | 0570-back-pause.js |
| keptInner | 39127 | 1 | — | 0570-back-pause.js |
| nameOk | 39129 | 1 | — | 0570-back-pause.js |
| textOk | 39130 | 1 | — | 0570-back-pause.js |
| defVarOk | 39131 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39132 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39135 | 2 | — | 0570-back-pause.js |
| backupValue | 39138 | 57 | — | 0570-back-pause.js |
| backupCheck | 39198 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39247 | 4 | — | 0570-back-pause.js |
| utf8Size | 39272 | 10 | — | 0570-back-pause.js |
| megabytes | 39282 | 1 | — | 0570-back-pause.js |
| groupedInt | 39283 | 1 | — | 0570-back-pause.js |
| backupOver | 39285 | 35 | — | 0570-back-pause.js |
| backupData | 39321 | 24 | — | 0570-back-pause.js |
| backupExport | 39345 | 31 | — | 0570-back-pause.js |
| backupSaved | 39377 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39391 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39409 | 13 | — | 0570-back-pause.js |
| backupArrived | 39423 | 7 | — | 0570-back-pause.js |
| backupSheet | 39431 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39461 | 1 | — | 0570-back-pause.js |
| defineEach | 39463 | 13 | — | 0570-back-pause.js |
| backupApply | 39476 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39527 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39528 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39561 | 3 | — | 0580-boot.js |
| activeSkin | 39564 | 1 | — | 0580-boot.js |
| skinFace | 39566 | 6 | — | 0580-boot.js |
| openSettingAt | 39573 | 8 | — | 0580-boot.js |
| openThemes | 39582 | 5 | — | 0580-boot.js |
| closeSkinTip | 39592 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39593 | 21 | skinTip | 0580-boot.js |
| tellBars | 39617 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39627 | 7 | — | 0580-boot.js |
| addKeyHint | 39635 | 4 | — | 0580-boot.js |
| syncKeyHints | 39639 | 6 | — | 0580-boot.js |
| fitKeyHints | 39647 | 13 | — | 0580-boot.js |
| applyTheme | 39661 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39692 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39717 | 18 | — | 0580-boot.js |
| chooseLanguage | 39738 | 5 | — | 0580-boot.js |
| langAutoLabel | 39744 | 5 | — | 0580-boot.js |
| langAutoNote | 39749 | 1 | — | 0580-boot.js |
| setLanguage | 39750 | 27 | — | 0580-boot.js |
| laterScript | 39806 | 23 | — | 0580-boot.js |
| holdTaps | 39831 | 18 | — | 0580-boot.js |
| readKatex | 39850 | 19 | — | 0580-boot.js |
| wordsMoved | 39873 | 7 | — | 0580-boot.js |
| afterStart | 39880 | 1 | — | 0580-boot.js |
| boot | 39881 | 38 | — | 0580-boot.js |
| startEngine | 39921 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39923 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39970 | 7 | — | 0580-boot.js |
