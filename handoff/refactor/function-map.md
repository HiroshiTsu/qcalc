# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,850、ページの関数の一番上の関数 1,701、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23730 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31788 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30819 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25146 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5476 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23474 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 32544 | 224 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 26588 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28638 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14237 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35297 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17194 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25801 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22559 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9353 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33602 | 189 | tools | 0480-tools-1.js |
| build3d | 19867 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21552 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20637 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17417 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22351 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11770 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30419 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26957 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33351 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16937 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17980 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4931 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16689 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14940 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11939 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1818 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28872 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11094 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1825 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27138 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8470 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27278 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30692 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1822 | 53 | 2 | keepLine, releaseKept |
| histSel | 1800 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1827 | 8 | 2 | liveCell, liveCellOff |
| page | 2109 | 7 | 2 | setPage, settingsChanged |
| sugData | 12986 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1802 | 5 | 2 | memAdd, memOp |
| backupTip | 37477 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1800 | 4 | 2 | closeNews, showNews |
| fromBand | 1828 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5424 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5424 | 3 | 2 | commit, commitWork |
| skinTip | 37542 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1800 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1827 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1898 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1826 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5424 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12377 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12986 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36180 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3521 | 11 | 1 | startEngine |
| ansNos | 1658 | 10 | 1 | setAnsNos |
| PRO | 1204 | 6 | 1 | proChanged |
| keysFolded | 2362 | 6 | 1 | foldKeys |
| dualKeys | 2318 | 5 | 1 | applyDualKeys |
| histTouching | 1841 | 4 | 1 | histTouchEnd |
| rpnKeys | 2273 | 4 | 1 | buildKeypad |
| digitsSeen | 28064 | 4 | 1 | digitsMark |
| histReveal | 1831 | 3 | 1 | revealHistLine |
| pinch | 1958 | 3 | 1 | bindPinch |
| engineName | 35694 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1826 | 2 | 1 | showPreview |
| progEl | 2490 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3521 | 2 | 1 | exprChanged |
| busyTimer | 5424 | 2 | 1 | commitWork |
| flashTimer | 5769 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 807 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 577 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 785 | 1 | — | 0040-settings.js |
| clampText | 786 | 1 | — | 0040-settings.js |
| textFactor | 787 | 1 | — | 0040-settings.js |
| textScale | 788 | 1 | — | 0040-settings.js |
| histScale | 789 | 1 | — | 0040-settings.js |
| wrapMode | 797 | 1 | — | 0040-settings.js |
| wrapChars | 798 | 1 | — | 0040-settings.js |
| applyWrap | 799 | 5 | — | 0040-settings.js |
| applyTextSize | 808 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 824 | 5 | refitT | 0040-settings.js |
| setTextFactor | 831 | 8 | — | 0040-settings.js |
| saveSettings | 889 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 909 | 4 | — | 0050-number-format.js |
| localeFormat | 916 | 11 | — | 0050-number-format.js |
| groupLike | 934 | 14 | — | 0050-number-format.js |
| applyNumFmt | 949 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 981 | 14 | — | 0050-number-format.js |
| isDigit | 995 | 1 | — | 0050-number-format.js |
| ungroupDots | 1001 | 5 | — | 0050-number-format.js |
| unApart | 1009 | 1 | — | 0050-number-format.js |
| toInternal | 1010 | 12 | — | 0050-number-format.js |
| basedPoint | 1023 | 1 | — | 0050-number-format.js |
| toDisplay | 1028 | 1 | — | 0050-number-format.js |
| answerDisplay | 1030 | 1 | — | 0050-number-format.js |
| withSigns | 1031 | 7 | — | 0050-number-format.js |
| displayed | 1038 | 8 | — | 0050-number-format.js |
| mathSource | 1063 | 13 | — | 0050-number-format.js |
| commaMath | 1077 | 17 | — | 0050-number-format.js |
| decSign | 1095 | 1 | — | 0050-number-format.js |
| digitSpaces | 1107 | 27 | — | 0050-number-format.js |
| groupedRun | 1137 | 11 | — | 0050-number-format.js |
| barsProblem | 1151 | 5 | — | 0050-number-format.js |
| formatProblem | 1157 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1205 | 8 | — | 0060-pro.js |
| proOffered | 1213 | 1 | — | 0060-pro.js |
| hasPro | 1214 | 1 | — | 0060-pro.js |
| proGate | 1285 | 6 | — | 0060-pro.js |
| maxPrecision | 1291 | 1 | — | 0060-pro.js |
| try3dLeft | 1301 | 4 | — | 0060-pro.js |
| can3d | 1305 | 1 | — | 0060-pro.js |
| may3d | 1307 | 1 | — | 0060-pro.js |
| open3dOk | 1309 | 6 | — | 0060-pro.js |
| startTry3d | 1315 | 6 | — | 0060-pro.js |
| endTry3d | 1322 | 7 | — | 0060-pro.js |
| showTry3d | 1329 | 1 | — | 0060-pro.js |
| trycadLeft | 1334 | 1 | — | 0060-pro.js |
| trycadMark | 1338 | 1 | — | 0060-pro.js |
| trycadWasOn | 1339 | 1 | — | 0060-pro.js |
| cadOk | 1340 | 12 | — | 0060-pro.js |
| endTrycad | 1352 | 6 | — | 0060-pro.js |
| left3d | 1360 | 6 | — | 0060-pro.js |
| reviewApi | 1390 | 4 | — | 0060-pro.js |
| reviewRec | 1394 | 1 | — | 0060-pro.js |
| installTime | 1402 | 6 | — | 0060-pro.js |
| reviewWhy | 1409 | 22 | — | 0060-pro.js |
| reviewMoment | 1432 | 6 | — | 0060-pro.js |
| askReview | 1438 | 6 | — | 0060-pro.js |
| reviewNote | 1444 | 1 | — | 0060-pro.js |
| noteUse | 1450 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1455 | 9 | — | 0060-pro.js |
| reviewDone | 1465 | 7 | — | 0060-pro.js |
| decimalsOnly | 1479 | 1 | — | 0060-pro.js |
| optsFor | 1480 | 4 | — | 0060-pro.js |
| addNotes | 1487 | 4 | — | 0060-pro.js |
| exactBeside | 1494 | 4 | — | 0060-pro.js |
| plainerForms | 1498 | 17 | — | 0060-pro.js |
| engineOpts | 1515 | 7 | — | 0060-pro.js |
| timeLimit | 1545 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1563 | 14 | — | 0070-history.js |
| histLineCheck | 1605 | 16 | — | 0070-history.js |
| validAnsNo | 1621 | 1 | — | 0070-history.js |
| histNoOf | 1639 | 1 | — | 0070-history.js |
| numberLines | 1642 | 6 | histNo | 0070-history.js |
| ansSkip | 1657 | 1 | — | 0070-history.js |
| setAnsNos | 1666 | 4 | ansNos | 0070-history.js |
| ansOf | 1672 | 13 | — | 0070-history.js |
| ansFollowHistory | 1687 | 9 | — | 0070-history.js |
| ansOfNow | 1697 | 7 | — | 0070-history.js |
| keepAsAns | 1706 | 15 | — | 0070-history.js |
| ansAgain | 1721 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1744 | 6 | — | 0070-history.js |
| ansNowAt | 1751 | 6 | — | 0070-history.js |
| toAsk | 1772 | 1 | — | 0070-history.js |
| askUses | 1773 | 16 | — | 0070-history.js |
| saveHistoryNow | 1790 | 1 | — | 0070-history.js |
| trimHistory | 1793 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1852 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1858 | 1 | — | 0080-elements-1.js |
| histUser | 1859 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1860 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1886 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1901 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1912 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1934 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1940 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1959 | 1 | — | 0080-elements-1.js |
| pinchApply | 1962 | 9 | — | 0080-elements-1.js |
| freezeLong | 1975 | 9 | — | 0080-elements-1.js |
| thawLong | 1984 | 1 | — | 0080-elements-1.js |
| bindPinch | 1985 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2095 | 1 | — | 0080-elements-1.js |
| makeKey | 2134 | 46 | — | 0080-elements-1.js |
| bindPress | 2183 | 25 | — | 0080-elements-1.js |
| openVarPop | 2211 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2223 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2229 | 1 | — | 0080-elements-1.js |
| symPage | 2233 | 23 | — | 0080-elements-1.js |
| symFields | 2257 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2274 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2320 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2343 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2344 | 12 | — | 0080-elements-1.js |
| foldKeys | 2363 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2379 | 35 | — | 0080-elements-1.js |
| setPage | 2414 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2427 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2440 | 9 | — | 0080-elements-1.js |
| progOn | 2460 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2461 | 4 | — | 0080-elements-1.js |
| progType | 2466 | 7 | — | 0080-elements-1.js |
| progInt | 2474 | 5 | — | 0080-elements-1.js |
| progParts | 2479 | 11 | — | 0080-elements-1.js |
| progBand | 2491 | 10 | progEl | 0080-elements-1.js |
| progSave | 2501 | 1 | — | 0080-elements-1.js |
| rpnClean | 2517 | 10 | — | 0080-elements-1.js |
| rpnItem | 2528 | 8 | — | 0080-elements-1.js |
| rpnLine | 2537 | 1 | — | 0080-elements-1.js |
| rpnFill | 2539 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2546 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2553 | 1 | — | 0080-elements-1.js |
| rpnSave | 2555 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2556 | 1 | — | 0080-elements-1.js |
| rpnKey | 2560 | 7 | — | 0080-elements-1.js |
| rpnArg | 2570 | 14 | — | 0080-elements-1.js |
| rpnWork | 2587 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2597 | 1 | — | 0080-elements-1.js |
| rpnTake | 2598 | 16 | — | 0080-elements-1.js |
| rpnOp | 2614 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2639 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2650 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2661 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2667 | 7 | — | 0080-elements-1.js |
| rpnShown | 2678 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2691 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2720 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2723 | 6 | — | 0080-elements-1.js |
| progRefresh | 2730 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2735 | 37 | — | 0080-elements-1.js |
| offerUndo | 2781 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2786 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2804 | 8 | — | 0080-elements-1.js |
| nfOpts | 2816 | 1 | — | 0080-elements-1.js |
| tgt | 2820 | 1 | — | 0080-elements-1.js |
| boxed | 2820 | 1 | — | 0080-elements-1.js |
| targetChanged | 2821 | 1 | — | 0080-elements-1.js |
| boxSelected | 2823 | 1 | — | 0080-elements-1.js |
| insert | 2826 | 34 | — | 0080-elements-1.js |
| naturalKey | 2865 | 17 | — | 0080-elements-1.js |
| naturalMove | 2884 | 11 | — | 0080-elements-1.js |
| mlOn | 2903 | 1 | — | 0080-elements-1.js |
| mlSetup | 2914 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2945 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2947 | 1 | — | 0080-elements-1.js |
| mlFromField | 2951 | 22 | — | 0080-elements-1.js |
| mlPlain | 2973 | 5 | — | 0080-elements-1.js |
| mlChanged | 2980 | 9 | — | 0080-elements-1.js |
| mlText | 2989 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2990 | 2 | — | 0080-elements-1.js |
| mlWords | 2993 | 5 | — | 0080-elements-1.js |
| mlInsert | 2999 | 14 | — | 0080-elements-1.js |
| mlAction | 3014 | 8 | — | 0080-elements-1.js |
| action | 3022 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3112 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3231 | 14 | — | 0080-elements-1.js |
| autosize | 3245 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3267 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3274 | 15 | — | 0080-elements-1.js |
| revealX | 3289 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3312 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3347 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3348 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3382 | 1 | — | 0086-key-modes.js |
| kmParen | 3384 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3390 | 5 | — | 0086-key-modes.js |
| kmBuild | 3395 | 12 | — | 0086-key-modes.js |
| kmTitle | 3407 | 1 | — | 0086-key-modes.js |
| kmChoose | 3408 | 5 | — | 0086-key-modes.js |
| kmSet | 3413 | 4 | — | 0086-key-modes.js |
| kmSync | 3418 | 22 | — | 0086-key-modes.js |
| kmLeave | 3441 | 1 | — | 0086-key-modes.js |
| focusExpr | 3442 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3455 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3474 | 9 | — | 0090-elements-2.js |
| givenExpr | 3490 | 21 | — | 0090-elements-2.js |
| normalizeField | 3511 | 7 | — | 0090-elements-2.js |
| noteField | 3528 | 9 | — | 0090-elements-2.js |
| stepField | 3537 | 13 | — | 0090-elements-2.js |
| syncTyping | 3552 | 1 | — | 0090-elements-2.js |
| exprChanged | 3553 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3574 | 1 | — | 0090-elements-2.js |
| asRead | 3575 | 1 | — | 0090-elements-2.js |
| treeProblem | 3577 | 17 | — | 0090-elements-2.js |
| isOpen | 3595 | 1 | — | 0090-elements-2.js |
| updateMathView | 3599 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3632 | 9 | — | 0090-elements-2.js |
| mathMarks | 3644 | 9 | — | 0090-elements-2.js |
| naturalSource | 3657 | 8 | — | 0090-elements-2.js |
| revealAt | 3665 | 10 | — | 0090-elements-2.js |
| revealIn | 3676 | 5 | — | 0090-elements-2.js |
| inputNotes | 3713 | 75 | — | 0090-elements-2.js |
| withNotes | 3790 | 10 | — | 0090-elements-2.js |
| previewFor | 3802 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3827 | 9 | — | 0090-elements-2.js |
| previewRefs | 3839 | 9 | — | 0090-elements-2.js |
| runPreview | 3848 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3885 | 16 | — | 0090-elements-2.js |
| resultOf | 3903 | 1 | — | 0090-elements-2.js |
| shownText | 3904 | 6 | — | 0090-elements-2.js |
| displayResult | 3910 | 6 | — | 0090-elements-2.js |
| copyResultText | 3918 | 5 | — | 0090-elements-2.js |
| latexOf | 3926 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3960 | 20 | — | 0090-elements-2.js |
| ungroupText | 3982 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3988 | 4 | — | 0090-elements-2.js |
| resultText | 3992 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4003 | 40 | — | 0090-elements-2.js |
| supText | 4056 | 1 | — | 0090-elements-2.js |
| topApprox | 4058 | 13 | — | 0090-elements-2.js |
| resultLines | 4072 | 7 | — | 0090-elements-2.js |
| hasUnits | 4080 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4086 | 7 | — | 0090-elements-2.js |
| numberNodes | 4096 | 41 | — | 0090-elements-2.js |
| plainInto | 4138 | 14 | — | 0090-elements-2.js |
| groupText | 4158 | 14 | — | 0090-elements-2.js |
| mathWords | 4176 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4240 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4271 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4308 | 7 | — | 0090-elements-2.js |
| showResult | 4315 | 20 | — | 0090-elements-2.js |
| showReply | 4335 | 1 | — | 0090-elements-2.js |
| fitLines | 4338 | 33 | — | 0090-elements-2.js |
| isMathWord | 4374 | 1 | — | 0090-elements-2.js |
| mathResult | 4377 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4588 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4589 | 6 | — | 0090-elements-2.js |
| argName | 4675 | 8 | — | 0090-elements-2.js |
| argNames | 4683 | 1 | — | 0090-elements-2.js |
| kindText | 4684 | 7 | — | 0090-elements-2.js |
| localMessage | 4693 | 16 | — | 0090-elements-2.js |
| sayable | 4717 | 1 | — | 0090-elements-2.js |
| POLE | 4718 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4719 | 1 | — | 0090-elements-2.js |
| typedCall | 4721 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4725 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4736 | 1 | — | 0100-giac-1.js |
| casKind | 4740 | 4 | — | 0100-giac-1.js |
| lateReply | 4744 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4746 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4759 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4760 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4770 | 7 | — | 0100-giac-1.js |
| casHint | 4778 | 13 | — | 0100-giac-1.js |
| casLoad | 4794 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4798 | 9 | — | 0100-giac-1.js |
| casFailText | 4809 | 1 | — | 0100-giac-1.js |
| casPlain | 4816 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4817 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4822 | 6 | — | 0100-giac-1.js |
| casChecks | 4831 | 1 | — | 0100-giac-1.js |
| casSame | 4832 | 1 | — | 0100-giac-1.js |
| casClose | 4832 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4833 | 1 | — | 0100-giac-1.js |
| casCheck | 4833 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4840 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4870 | 21 | — | 0100-giac-1.js |
| casAngled | 4896 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4902 | 16 | — | 0100-giac-1.js |
| casSigned | 4921 | 9 | — | 0100-giac-1.js |
| casTry | 4931 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5079 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5102 | 64 | — | 0100-giac-1.js |
| whyNone | 5167 | 6 | — | 0100-giac-1.js |
| topArgs | 5174 | 10 | — | 0100-giac-1.js |
| orderNote | 5186 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5189 | 1 | — | 0100-giac-1.js |
| engineForm | 5190 | 1 | — | 0100-giac-1.js |
| exactAgain | 5201 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5212 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5250 | 15 | — | 0100-giac-1.js |
| quantityName | 5265 | 1 | — | 0100-giac-1.js |
| dimText | 5267 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5279 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5284 | 25 | — | 0100-giac-1.js |
| showPreview | 5317 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5329 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5330 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5331 | 36 | — | 0100-giac-1.js |
| inchHint | 5370 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5381 | 1 | — | 0100-giac-1.js |
| symbolNote | 5384 | 21 | — | 0100-giac-1.js |
| inchNote | 5405 | 11 | — | 0100-giac-1.js |
| cutMessage | 5417 | 6 | — | 0100-giac-1.js |
| later | 5437 | 1 | — | 0100-giac-1.js |
| typedIn | 5438 | 1 | — | 0100-giac-1.js |
| commit | 5453 | 17 | committing, stopping | 0100-giac-1.js |
| exactCame | 5473 | 3 | — | 0100-giac-1.js |
| commitWork | 5476 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5761 | 1 | — | 0100-giac-1.js |
| keptStale | 5762 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5766 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5770 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5780 | 12 | — | 0100-giac-1.js |
| keepLine | 5792 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5833 | 20 | — | 0100-giac-1.js |
| releaseKept | 5855 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5887 | 1 | — | 0100-giac-1.js |
| keptCut | 5894 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5945 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5970 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5998 | 16 | — | 0100-giac-1.js |
| definitionMade | 6014 | 26 | — | 0100-giac-1.js |
| setInput | 6040 | 12 | — | 0100-giac-1.js |
| hasAns | 6058 | 1 | — | 0110-giac-2.js |
| ansResolved | 6059 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6080 | 7 | — | 0110-giac-2.js |
| announce | 6112 | 7 | — | 0110-giac-2.js |
| formBoxes | 6145 | 1 | — | 0110-giac-2.js |
| cfRow | 6147 | 1 | — | 0110-giac-2.js |
| cfCol | 6148 | 1 | — | 0110-giac-2.js |
| cfOp | 6149 | 1 | — | 0110-giac-2.js |
| cfBig | 6150 | 1 | — | 0110-giac-2.js |
| cfT | 6151 | 1 | — | 0110-giac-2.js |
| cfLbl | 6152 | 1 | — | 0110-giac-2.js |
| textWidth | 6252 | 1 | — | 0110-giac-2.js |
| cfTeX | 6254 | 1 | — | 0110-giac-2.js |
| renderTeX | 6255 | 4 | — | 0110-giac-2.js |
| scanBox | 6263 | 11 | — | 0110-giac-2.js |
| boxText | 6275 | 5 | — | 0110-giac-2.js |
| asUnknown | 6283 | 5 | — | 0110-giac-2.js |
| formUnknown | 6291 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6293 | 9 | — | 0110-giac-2.js |
| formVar | 6303 | 5 | — | 0110-giac-2.js |
| formValue | 6308 | 10 | — | 0110-giac-2.js |
| eqNames | 6319 | 4 | — | 0110-giac-2.js |
| countEq | 6323 | 1 | — | 0110-giac-2.js |
| formProblems | 6325 | 36 | — | 0110-giac-2.js |
| formMissing | 6362 | 9 | — | 0110-giac-2.js |
| openForm | 6372 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6495 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6557 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6581 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6631 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6635 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6670 | 7 | — | 0110-giac-2.js |
| showCellPos | 6677 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6682 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6711 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6721 | 1 | — | 0110-giac-2.js |
| buildEquations | 6722 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6756 | 2 | — | 0110-giac-2.js |
| removeEquation | 6758 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6769 | 6 | — | 0110-giac-2.js |
| eqSide | 6776 | 5 | — | 0110-giac-2.js |
| solveExpr | 6781 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6795 | 4 | — | 0110-giac-2.js |
| closeForm | 6799 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6811 | 4 | — | 0110-giac-2.js |
| focusBox | 6818 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6827 | 11 | — | 0110-giac-2.js |
| formEnter | 6841 | 17 | — | 0110-giac-2.js |
| formChanged | 6858 | 68 | — | 0110-giac-2.js |
| revealResult | 6930 | 14 | — | 0110-giac-2.js |
| formInsert | 6945 | 17 | — | 0110-giac-2.js |
| formCalculate | 6962 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6995 | 8 | — | 0110-giac-2.js |
| formRestore | 7003 | 8 | — | 0110-giac-2.js |
| formRemember | 7012 | 19 | — | 0110-giac-2.js |
| keepDraft | 7034 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7039 | 5 | — | 0110-giac-2.js |
| formStep | 7045 | 14 | — | 0110-giac-2.js |
| formClear | 7059 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7070 | 23 | — | 0110-giac-2.js |
| matrixCells | 7094 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7104 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7117 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7134 | 11 | — | 0110-giac-2.js |
| pasteValue | 7147 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7155 | 10 | — | 0110-giac-2.js |
| pastedValues | 7166 | 12 | — | 0110-giac-2.js |
| pasteText | 7180 | 6 | — | 0110-giac-2.js |
| clipApi | 7189 | 1 | — | 0110-giac-2.js |
| clipShow | 7192 | 4 | — | 0110-giac-2.js |
| clipLook | 7196 | 8 | — | 0110-giac-2.js |
| clipPaste | 7204 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7217 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7284 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7293 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7322 | 27 | — | 0110-giac-2.js |
| parseBlock | 7349 | 17 | — | 0110-giac-2.js |
| formPaste | 7366 | 42 | — | 0110-giac-2.js |
| splitTop | 7410 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7421 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7464 | 9 | — | 0110-giac-2.js |
| hasX | 7479 | 1 | — | 0110-giac-2.js |
| r6 | 7480 | 1 | — | 0110-giac-2.js |
| eqVars | 7481 | 4 | — | 0110-giac-2.js |
| formGraphable | 7485 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7505 | 12 | — | 0110-giac-2.js |
| around | 7517 | 1 | — | 0110-giac-2.js |
| pairText | 7518 | 1 | — | 0110-giac-2.js |
| formGraph | 7519 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7603 | 11 | — | 0120-giac-3.js |
| plotSystem | 7615 | 15 | — | 0120-giac-3.js |
| matrixRows | 7641 | 15 | — | 0120-giac-3.js |
| graphRoute | 7656 | 39 | — | 0120-giac-3.js |
| graphOf | 7695 | 23 | — | 0120-giac-3.js |
| graphLabel | 7719 | 2 | — | 0120-giac-3.js |
| plottable | 7726 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7735 | 1 | — | 0120-giac-3.js |
| beforeClose | 7737 | 4 | — | 0120-giac-3.js |
| selectBox | 7743 | 17 | — | 0120-giac-3.js |
| firstPart | 7762 | 1 | — | 0120-giac-3.js |
| referenceParts | 7776 | 1 | — | 0120-giac-3.js |
| referenceText | 7777 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7778 | 1 | — | 0120-giac-3.js |
| lineRefs | 7780 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7781 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7808 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7829 | 22 | — | 0120-giac-3.js |
| putAns | 7855 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7866 | 1 | — | 0120-giac-3.js |
| isOwnName | 7877 | 1 | — | 0120-giac-3.js |
| ansApart | 7878 | 1 | — | 0120-giac-3.js |
| ansFixed | 7879 | 12 | — | 0120-giac-3.js |
| ansNot | 7891 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7905 | 1 | — | 0120-giac-3.js |
| hasConstant | 7938 | 4 | — | 0120-giac-3.js |
| rowValue | 7943 | 9 | — | 0120-giac-3.js |
| insertText | 7955 | 1 | — | 0120-giac-3.js |
| wrapValue | 7956 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7959 | 7 | — | 0120-giac-3.js |
| roundHowText | 7967 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7973 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7979 | 1 | — | 0120-giac-3.js |
| sureZeros | 7984 | 5 | — | 0120-giac-3.js |
| farFrom | 7990 | 8 | — | 0120-giac-3.js |
| halfUlp | 7999 | 1 | — | 0120-giac-3.js |
| keptValue | 8007 | 9 | — | 0120-giac-3.js |
| applyUnc | 8018 | 1 | — | 0120-giac-3.js |
| settlePM | 8023 | 1 | — | 0120-giac-3.js |
| settleUnc | 8028 | 23 | — | 0120-giac-3.js |
| pmRight | 8068 | 1 | — | 0120-giac-3.js |
| lossKind | 8069 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8084 | 1 | — | 0120-giac-3.js |
| lossFound | 8088 | 18 | — | 0120-giac-3.js |
| settleLoss | 8108 | 35 | — | 0120-giac-3.js |
| lossPreview | 8145 | 6 | — | 0120-giac-3.js |
| decParts | 8153 | 1 | — | 0120-giac-3.js |
| sigDigits | 8155 | 1 | — | 0120-giac-3.js |
| roundSig | 8157 | 1 | — | 0120-giac-3.js |
| decAgree | 8159 | 1 | — | 0120-giac-3.js |
| curPrecision | 8161 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8165 | 1 | — | 0120-giac-3.js |
| ansBack | 8181 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8199 | 1 | — | 0120-giac-3.js |
| bigGet | 8205 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8208 | 1 | — | 0120-giac-3.js |
| bigTried | 8209 | 1 | — | 0120-giac-3.js |
| hpGet | 8210 | 1 | — | 0120-giac-3.js |
| selUnc | 8214 | 5 | — | 0120-giac-3.js |
| lineUsable | 8220 | 1 | — | 0120-giac-3.js |
| refApprox | 8222 | 7 | — | 0120-giac-3.js |
| refineRefs | 8233 | 36 | — | 0120-giac-3.js |
| askExact | 8275 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8283 | 10 | — | 0120-giac-3.js |
| knowSure | 8295 | 26 | — | 0120-giac-3.js |
| sureRefs | 8322 | 6 | — | 0120-giac-3.js |
| lineAgain | 8333 | 1 | — | 0120-giac-3.js |
| ungrouped | 8334 | 1 | — | 0120-giac-3.js |
| bigExact | 8335 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8376 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8388 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8394 | 4 | — | 0120-giac-3.js |
| insertResult | 8399 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8437 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8446 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8448 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8454 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8455 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8463 | 1 | — | 0120-giac-3.js |
| renderHistory | 8471 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8510 | 4 | — | 0120-giac-3.js |
| drawOlder | 8514 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8529 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8533 | 12 | — | 0120-giac-3.js |
| historyItem | 8546 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8609 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8635 | 16 | — | 0120-giac-3.js |
| oneItems | 8658 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8659 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8660 | 11 | — | 0120-giac-3.js |
| oneLines | 8671 | 14 | — | 0120-giac-3.js |
| edgeFade | 8687 | 6 | — | 0120-giac-3.js |
| fadeSel | 8697 | 1 | — | 0120-giac-3.js |
| fadesIn | 8698 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8711 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8723 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8754 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8806 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8807 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8815 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8850 | 1 | — | 0120-giac-3.js |
| historyMenu | 8851 | 93 | — | 0120-giac-3.js |
| functionOfX | 8947 | 8 | — | 0120-giac-3.js |
| outerParens | 8956 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8975 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9034 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9044 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9054 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9067 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9071 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9083 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9085 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9098 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9101 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9121 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9127 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9128 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9135 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9165 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9166 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9170 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9188 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9306 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9353 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9544 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9606 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9641 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9662 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10776 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10790 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10793 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10799 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10800 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10817 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10821 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10822 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10834 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10844 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10906 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10946 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11078 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11120 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11127 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11128 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11140 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11141 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11142 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11143 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11149 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11175 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11186 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11200 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11268 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11310 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11319 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11328 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11337 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11347 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11363 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11371 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11377 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11393 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11398 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11410 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11411 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11413 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11416 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11422 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11435 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11436 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11438 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11445 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11463 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11474 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11479 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11493 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11509 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11516 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11524 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11525 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11574 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11576 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11620 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11638 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11646 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11667 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11668 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11681 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11697 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11731 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11745 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11752 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11753 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11765 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11770 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11931 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11941 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11959 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11968 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11989 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11995 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12016 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12022 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12032 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12047 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12079 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12084 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12123 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12153 | 4 | — | 0150-a-line-of-the.js |
| layers | 12157 | 17 | — | 0150-a-line-of-the.js |
| panel | 12176 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12221 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12296 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12304 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12321 | 50 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12378 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12383 | 14 | — | 0160-examples.js |
| runStarter | 12397 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12407 | 1 | — | 0160-examples.js |
| useExample | 12549 | 5 | — | 0160-examples.js |
| openExamples | 12554 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12588 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12628 | 7 | — | 0170-catalogs.js |
| catName | 12672 | 1 | — | 0170-catalogs.js |
| openCatalog | 12825 | 68 | — | 0170-catalogs.js |
| localName | 12898 | 8 | — | 0170-catalogs.js |
| catalogRow | 12906 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 12946 | 6 | — | 0170-catalogs.js |
| argSep | 12954 | 1 | — | 0170-catalogs.js |
| syntaxText | 12955 | 9 | — | 0170-catalogs.js |
| functionTemplate | 12966 | 4 | — | 0170-catalogs.js |
| useItem | 12970 | 5 | — | 0170-catalogs.js |
| unitText | 13012 | 5 | — | 0170-catalogs.js |
| loadSugData | 13017 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13024 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13052 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13068 | 15 | — | 0170-catalogs.js |
| unitsIn | 13085 | 14 | — | 0170-catalogs.js |
| unitNote | 13099 | 1 | — | 0170-catalogs.js |
| conversionChips | 13138 | 13 | — | 0170-catalogs.js |
| nameChips | 13153 | 40 | — | 0170-catalogs.js |
| unitCategory | 13194 | 4 | — | 0170-catalogs.js |
| showSuggest | 13198 | 11 | — | 0170-catalogs.js |
| applySuggest | 13210 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13237 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13279 | 62 | — | 0170-catalogs.js |
| argContext | 13347 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13365 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13402 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13434 | 1 | — | 0180-plot.js |
| topParts | 13436 | 12 | — | 0180-plot.js |
| topEquals | 13449 | 9 | — | 0180-plot.js |
| polarText | 13459 | 1 | — | 0180-plot.js |
| lineItems | 13461 | 28 | — | 0180-plot.js |
| equal2dKey | 13493 | 1 | — | 0180-plot.js |
| equal2dFor | 13494 | 9 | — | 0180-plot.js |
| plotItems | 13503 | 7 | — | 0180-plot.js |
| itemDefines | 13513 | 1 | — | 0180-plot.js |
| boxKind | 13528 | 1 | — | 0180-plot.js |
| tRange | 13530 | 1 | — | 0180-plot.js |
| sampleCurve | 13532 | 28 | — | 0180-plot.js |
| marchCells | 13562 | 48 | — | 0180-plot.js |
| gridAxis | 13610 | 1 | — | 0180-plot.js |
| computeImplicit | 13612 | 50 | — | 0180-plot.js |
| implicitWindow | 13663 | 8 | — | 0180-plot.js |
| shownExpr | 13674 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13686 | 1 | — | 0190-sliders.js |
| fkLetters | 13689 | 4 | — | 0190-sliders.js |
| sliderLetters | 13693 | 10 | — | 0190-sliders.js |
| withSliders | 13704 | 4 | — | 0190-sliders.js |
| sliderOf | 13711 | 9 | — | 0190-sliders.js |
| sliderSet | 13720 | 5 | — | 0190-sliders.js |
| sliderValues | 13725 | 5 | — | 0190-sliders.js |
| sliderShown | 13730 | 1 | — | 0190-sliders.js |
| sliderBox | 13733 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13861 | 22 | — | 0190-sliders.js |
| sliderGif | 13885 | 39 | — | 0190-sliders.js |
| frameWithBand | 13925 | 12 | — | 0190-sliders.js |
| closedCurve | 13939 | 6 | — | 0190-sliders.js |
| selfCrossings | 13951 | 35 | — | 0190-sliders.js |
| crossesItself | 13986 | 38 | — | 0190-sliders.js |
| polarCover | 14033 | 40 | — | 0190-sliders.js |
| overlapShare | 14073 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14113 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14144 | 1 | — | 0190-sliders.js |
| curveValue | 14145 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14163 | 23 | — | 0190-sliders.js |
| computeCurves | 14186 | 12 | — | 0190-sliders.js |
| curvesBox | 14199 | 8 | — | 0190-sliders.js |
| drawCurves | 14207 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14227 | 10 | — | 0190-sliders.js |
| openPlot | 14237 | 212 | — | 0190-sliders.js |
| openPlotWith | 14457 | 30 | — | 0190-sliders.js |
| askEngine | 14492 | 4 | — | 0190-sliders.js |
| askNumber | 14501 | 4 | — | 0190-sliders.js |
| askText | 14507 | 1 | — | 0190-sliders.js |
| withoutC | 14511 | 8 | — | 0190-sliders.js |
| applyPending | 14520 | 45 | — | 0190-sliders.js |
| compute | 14565 | 98 | — | 0190-sliders.js |
| autoView | 14663 | 50 | — | 0190-sliders.js |
| ctlRoom | 14714 | 4 | — | 0190-sliders.js |
| withoutRoom | 14719 | 5 | — | 0190-sliders.js |
| gifRoom | 14725 | 5 | — | 0190-sliders.js |
| niceStep | 14730 | 6 | — | 0190-sliders.js |
| fmt | 14737 | 7 | — | 0190-sliders.js |
| gridValues | 14746 | 8 | — | 0190-sliders.js |
| viewOk | 14755 | 4 | — | 0190-sliders.js |
| draw | 14759 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14870 | 27 | — | 0190-sliders.js |
| shortValue | 14899 | 10 | — | 0190-sliders.js |
| zoom | 14909 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14940 | 134 | — | 0190-sliders.js |
| showPoint | 15074 | 22 | — | 0190-sliders.js |
| setItems | 15097 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15129 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15177 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15178 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15183 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15199 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15203 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15204 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15219 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15248 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15258 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15279 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15331 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15335 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15336 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15338 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15342 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15353 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15364 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15374 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15400 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15416 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15437 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15444 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15451 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15470 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15488 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15490 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15503 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15530 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15532 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15537 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15550 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15558 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15560 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15580 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15603 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15609 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15616 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15635 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15666 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15678 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15691 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15693 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15698 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15704 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15705 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15707 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15708 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15715 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15726 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15754 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15822 | 62 | — | 0230-area.js |
| syncAreaBox | 15885 | 8 | — | 0230-area.js |
| setAreaOpen | 15895 | 11 | — | 0230-area.js |
| revToggled | 15908 | 11 | — | 0230-area.js |
| revFailed | 15927 | 6 | — | 0230-area.js |
| revLit | 15933 | 1 | — | 0230-area.js |
| revTo3d | 15934 | 25 | — | 0230-area.js |
| revHint | 15961 | 13 | — | 0230-area.js |
| revReady | 15976 | 7 | — | 0230-area.js |
| buildShapes | 15987 | 27 | — | 0230-area.js |
| buildShapes2d | 16014 | 1 | — | 0230-area.js |
| drawShape2d | 16017 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16029 | 23 | — | 0230-area.js |
| areaG | 16052 | 1 | — | 0230-area.js |
| areaTyped | 16056 | 1 | — | 0230-area.js |
| areaPairChanged | 16057 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16129 | 16 | — | 0230-area.js |
| findCrossings | 16149 | 35 | — | 0230-area.js |
| crossingsOver | 16187 | 12 | — | 0230-area.js |
| niceNumber | 16201 | 14 | — | 0230-area.js |
| short | 16215 | 1 | — | 0230-area.js |
| splitRoots | 16217 | 8 | — | 0230-area.js |
| computeArea | 16228 | 11 | — | 0230-area.js |
| areaNotDrawn | 16240 | 10 | — | 0230-area.js |
| areaKey | 16251 | 4 | — | 0230-area.js |
| showAreaMode | 16255 | 7 | — | 0230-area.js |
| setAreaMode | 16262 | 11 | — | 0230-area.js |
| revealArea | 16274 | 9 | — | 0230-area.js |
| computeAreaOnly | 16284 | 75 | — | 0230-area.js |
| seriesY | 16361 | 11 | — | 0230-area.js |
| drawArea | 16372 | 88 | — | 0230-area.js |
| fmtK | 16461 | 5 | — | 0230-area.js |
| revState | 16467 | 4 | — | 0230-area.js |
| revUndoable | 16471 | 12 | — | 0230-area.js |
| revRestore | 16483 | 7 | — | 0230-area.js |
| revOpen | 16491 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16510 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16511 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16513 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16518 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16530 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16533 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16548 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16582 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16589 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16597 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16618 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16628 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16632 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16687 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16689 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16827 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16854 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16937 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17083 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17115 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17128 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17144 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17145 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17147 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17159 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17172 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17179 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17183 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17194 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17400 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17417 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17582 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17600 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17603 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17627 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17647 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17654 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17679 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17692 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17758 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17871 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17906 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17919 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17949 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17971 | 1 | — | 0260-volume.js |
| shapeTo3d | 17973 | 7 | — | 0260-volume.js |
| buildVolume3d | 17980 | 143 | — | 0260-volume.js |
| volumeAuto | 18125 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18137 | 6 | — | 0260-volume.js |
| drawSphere | 18145 | 26 | — | 0260-volume.js |
| clearVolume | 18172 | 8 | — | 0260-volume.js |
| setVolumeShade | 18182 | 15 | — | 0260-volume.js |
| solidNow | 18205 | 7 | — | 0260-volume.js |
| showSolidValues | 18212 | 17 | — | 0260-volume.js |
| solidRefresh | 18230 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18235 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18242 | 30 | — | 0260-volume.js |
| volumeSetup | 18273 | 10 | — | 0260-volume.js |
| realRegion | 18293 | 10 | — | 0260-volume.js |
| findRealRegion | 18303 | 58 | — | 0260-volume.js |
| signChanges | 18362 | 9 | — | 0260-volume.js |
| polar | 18371 | 1 | — | 0260-volume.js |
| regionExpr | 18374 | 6 | — | 0260-volume.js |
| regionNumeric | 18382 | 10 | — | 0260-volume.js |
| regionDigits | 18393 | 1 | — | 0260-volume.js |
| regionExact | 18399 | 1 | — | 0260-volume.js |
| regionIntegral | 18402 | 9 | — | 0260-volume.js |
| aboutValue | 18412 | 1 | — | 0260-volume.js |
| computeVolume | 18415 | 32 | — | 0260-volume.js |
| encOffer | 18450 | 9 | — | 0260-volume.js |
| computeSurface | 18461 | 64 | — | 0260-volume.js |
| encD | 18548 | 1 | — | 0260-volume.js |
| encGrid | 18550 | 5 | — | 0260-volume.js |
| encParts | 18556 | 22 | — | 0260-volume.js |
| encEdge | 18580 | 14 | — | 0260-volume.js |
| nearSimples | 18595 | 12 | — | 0260-volume.js |
| nearSimple | 18607 | 1 | — | 0260-volume.js |
| shiftSq | 18609 | 1 | — | 0260-volume.js |
| encValues | 18611 | 1 | — | 0260-volume.js |
| encRound | 18613 | 39 | — | 0260-volume.js |
| encRect | 18654 | 33 | — | 0260-volume.js |
| encSum | 18689 | 28 | — | 0260-volume.js |
| encNumeric | 18719 | 6 | — | 0260-volume.js |
| encText | 18726 | 12 | — | 0260-volume.js |
| encExpr | 18740 | 13 | — | 0260-volume.js |
| encIntegral | 18755 | 20 | — | 0260-volume.js |
| encRegion | 18778 | 34 | — | 0260-volume.js |
| computeEnclosed | 18813 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18903 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18904 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18917 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18929 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18950 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18952 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19052 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19125 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19142 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19142 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19144 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19151 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19166 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19174 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19180 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19214 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19224 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19236 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19320 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19326 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19335 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19414 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19416 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19425 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19450 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19481 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19547 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19567 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19580 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19591 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19592 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19598 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19656 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19657 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19657 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19658 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19659 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19660 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19661 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19698 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19712 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19713 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19719 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19743 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19752 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19787 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19794 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19797 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19804 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19822 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19828 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19854 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19861 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19866 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19867 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20055 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20068 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20118 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20126 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20142 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20176 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20194 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20195 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20202 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20208 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20220 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20225 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20240 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20259 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20280 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20330 | 10 | — | 0290-3d-plot-1.js |
| labText | 20341 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20344 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20345 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20356 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20371 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20376 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20395 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20410 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20439 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20441 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20443 | 1 | — | 0290-3d-plot-1.js |
| digits | 20445 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20455 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20459 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20466 | 29 | — | 0290-3d-plot-1.js |
| digText | 20496 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20505 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20507 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20509 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20513 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20525 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20605 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20614 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20630 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20637 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20810 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20837 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20866 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20887 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20899 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20912 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20925 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20983 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20986 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21015 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21093 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21124 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21165 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21210 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21217 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21223 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21232 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21237 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21243 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21244 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21245 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21249 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21250 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21251 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21259 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21311 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21335 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21392 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21422 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21455 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21479 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21486 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21545 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21552 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21763 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21782 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21825 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21828 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21829 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21831 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21835 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21841 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21956 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22005 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22025 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22160 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22173 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22230 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22351 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22516 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22559 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22760 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22781 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22783 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22794 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22813 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22844 | 1 | — | 0310-3d-plot-3.js |
| pp | 22846 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22849 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22856 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22866 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22873 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22911 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22951 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22959 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22966 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22996 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22998 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23005 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23022 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23036 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23111 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23226 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23296 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23325 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23378 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23403 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23462 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23474 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23726 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23730 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24517 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24530 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24551 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24582 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24802 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24803 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24805 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24814 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24815 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24817 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24820 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24821 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24827 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24838 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24839 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24852 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24885 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24899 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24919 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24942 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24966 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 24986 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25003 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25008 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25014 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25028 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25029 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25046 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25072 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25083 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25107 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25120 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25146 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25686 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25692 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25694 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25713 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25771 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25775 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25781 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25789 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25801 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26003 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26065 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26068 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26071 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26072 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26073 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26099 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26106 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26118 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26127 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26147 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26170 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26176 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26180 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26199 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26237 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26281 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26315 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26317 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26318 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26324 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26326 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26338 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26351 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26363 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26374 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26393 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26406 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26428 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26435 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26447 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26452 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26497 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26525 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26540 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26588 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26808 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26833 | 14 | — | 0380-user-definitions.js |
| noteNames | 26848 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26867 | 8 | — | 0380-user-definitions.js |
| noArgument | 26876 | 1 | — | 0380-user-definitions.js |
| savedForm | 26878 | 5 | — | 0380-user-definitions.js |
| defineAgain | 26883 | 30 | — | 0380-user-definitions.js |
| renameDef | 26917 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26928 | 5 | — | 0380-user-definitions.js |
| defsNow | 26934 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26940 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26956 | 1 | — | 0380-user-definitions.js |
| openDefs | 26957 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27112 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27120 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27139 | 9 | — | 0390-exchange-rates.js |
| openRates | 27159 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27194 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27204 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27205 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27214 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27225 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27235 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27279 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27300 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27312 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27325 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27338 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27339 | 28 | — | 0400-history-search-selection.js |
| selKey | 27372 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27373 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27397 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27422 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27430 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27459 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27467 | 12 | — | 0400-history-search-selection.js |
| selMore | 27479 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27552 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27557 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27569 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27570 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27586 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27595 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27621 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27647 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27661 | 7 | — | 0410-memory-keys.js |
| showMemory | 27668 | 10 | — | 0410-memory-keys.js |
| memOp | 27684 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27702 | 3 | — | 0410-memory-keys.js |
| memAdd | 27707 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27776 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 27793 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27798 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27815 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27825 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27831 | 5 | — | 0420-what-is-new.js |
| closeNews | 27838 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27839 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27895 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27918 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27919 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27922 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27933 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27935 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27964 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27974 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27979 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27988 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28038 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28040 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28056 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28065 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28074 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28092 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28114 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28132 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28141 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28158 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28161 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28167 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28176 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28186 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28197 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28222 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28226 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28233 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28254 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28255 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28269 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28275 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28281 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28296 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28400 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28407 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28435 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28441 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28450 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28457 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28464 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28466 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28472 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28477 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28482 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28483 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28484 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28493 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28498 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28509 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28516 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28540 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28543 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28560 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28591 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28598 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28601 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28604 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28608 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28619 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28638 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28857 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28875 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28877 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28885 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28888 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28897 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28904 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28911 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28939 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28940 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28944 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28956 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28970 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29032 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29065 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29153 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29166 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29203 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29205 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29207 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29210 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29217 | 1 | — | 0440-everyday-calculations.js |
| grown | 29220 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29222 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29301 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29303 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29342 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29349 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29351 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29352 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29354 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29354 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29356 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29358 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29361 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29365 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29365 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29367 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29368 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29369 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29371 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29373 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29386 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29390 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29391 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29395 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29454 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29464 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29474 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29572 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29646 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29695 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29772 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29812 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29818 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29876 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29883 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29885 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29905 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29906 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29907 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29909 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29912 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29913 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29959 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29974 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29978 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29984 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29990 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelAsk | 30039 | 4 | — | 0450-conversion.js |
| fuelTo | 30043 | 1 | — | 0450-conversion.js |
| fuelFrom | 30044 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30047 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30066 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30068 | 5 | — | 0460-statistics-1.js |
| statNum | 30074 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30089 | 5 | — | 0460-statistics-1.js |
| statVal | 30098 | 4 | — | 0460-statistics-1.js |
| statPlain | 30110 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30121 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30133 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30145 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30158 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30165 | 4 | — | 0460-statistics-1.js |
| statMedian | 30175 | 1 | — | 0460-statistics-1.js |
| statSum | 30179 | 5 | — | 0460-statistics-1.js |
| statOne | 30185 | 17 | — | 0460-statistics-1.js |
| allSame | 30205 | 1 | — | 0460-statistics-1.js |
| statLine | 30208 | 17 | — | 0460-statistics-1.js |
| statR2 | 30227 | 10 | — | 0460-statistics-1.js |
| statModels | 30238 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30355 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30368 | 21 | — | 0460-statistics-1.js |
| slipKey | 30417 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30419 | 155 | — | 0460-statistics-1.js |
| importDecode | 30589 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30606 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30627 | 7 | — | 0460-statistics-1.js |
| importParse | 30635 | 33 | — | 0460-statistics-1.js |
| importFailText | 30668 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30679 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30694 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30769 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30793 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30799 | 2 | — | 0460-statistics-1.js |
| noteWord | 30803 | 1 | — | 0460-statistics-1.js |
| noteUses | 30805 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30819 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31493 | 9 | — | 0460-statistics-1.js |
| DISTS | 31503 | 7 | — | 0460-statistics-1.js |
| distCheck | 31512 | 7 | — | 0460-statistics-1.js |
| distPdf | 31520 | 14 | — | 0460-statistics-1.js |
| distMoments | 31555 | 7 | — | 0470-statistics-2.js |
| distRange | 31562 | 8 | — | 0470-statistics-2.js |
| distExpr | 31576 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31593 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31636 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31664 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31680 | 8 | — | 0470-statistics-2.js |
| tickNum | 31688 | 1 | — | 0470-statistics-2.js |
| binStep | 31692 | 10 | — | 0470-statistics-2.js |
| statPoly | 31703 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31724 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31726 | 1 | — | 0470-statistics-2.js |
| statsNow | 31732 | 1 | — | 0470-statistics-2.js |
| statsWith | 31739 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31751 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31774 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31788 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32530 | 5 | — | 0470-statistics-2.js |
| convertPane | 32537 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32544 | 224 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32974 | 1 | — | 0480-tools-1.js |
| toolMatches | 32975 | 6 | — | 0480-tools-1.js |
| toolTexts | 32986 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32999 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33008 | 4 | — | 0480-tools-1.js |
| toolMoment | 33017 | 1 | — | 0480-tools-1.js |
| toolCopy | 33018 | 1 | — | 0480-tools-1.js |
| toolKeep | 33019 | 1 | — | 0480-tools-1.js |
| toolMemo | 33021 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33022 | 1 | — | 0480-tools-1.js |
| itApi | 33023 | 8 | — | 0480-tools-1.js |
| loadCAD | 33032 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33038 | 4 | — | 0480-tools-1.js |
| cadApi | 33042 | 12 | — | 0480-tools-1.js |
| openCAD | 33054 | 4 | — | 0480-tools-1.js |
| pickCad | 33060 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33085 | 8 | — | 0480-tools-1.js |
| cadArrived | 33093 | 26 | — | 0480-tools-1.js |
| loadAR | 33120 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33123 | 4 | — | 0480-tools-1.js |
| arApi | 33129 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33136 | 3 | — | 0480-tools-1.js |
| loadTech | 33142 | 4 | — | 0480-tools-1.js |
| jsonOf | 33146 | 1 | — | 0480-tools-1.js |
| techApi | 33147 | 23 | — | 0480-tools-1.js |
| openTech | 33170 | 3 | — | 0480-tools-1.js |
| openToolLine | 33174 | 1 | — | 0480-tools-1.js |
| itKindOf | 33179 | 15 | — | 0480-tools-1.js |
| itWork | 33194 | 4 | — | 0480-tools-1.js |
| itPreview | 33199 | 8 | — | 0480-tools-1.js |
| itCommit | 33208 | 11 | — | 0480-tools-1.js |
| updateItBand | 33222 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33238 | 3 | — | 0480-tools-1.js |
| useTool | 33241 | 11 | — | 0480-tools-1.js |
| toolRow | 33252 | 5 | — | 0480-tools-1.js |
| openTools | 33257 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33323 | 2 | — | 0480-tools-1.js |
| PV | 33326 | 23 | — | 0480-tools-1.js |
| PHYS | 33351 | 144 | — | 0480-tools-1.js |
| sigDigits | 33496 | 8 | — | 0480-tools-1.js |
| sigRound | 33506 | 13 | — | 0480-tools-1.js |
| unitShow | 33520 | 1 | — | 0480-tools-1.js |
| supNum | 33521 | 1 | — | 0480-tools-1.js |
| unitDim | 33524 | 8 | — | 0480-tools-1.js |
| closedExpr | 33535 | 1 | — | 0480-tools-1.js |
| physValue | 33536 | 16 | — | 0480-tools-1.js |
| physParse | 33553 | 6 | — | 0480-tools-1.js |
| physSolve | 33560 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33602 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 33799 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33800 | 1 | — | 0480-tools-1.js |
| prRng | 33803 | 5 | — | 0480-tools-1.js |
| prGcd | 33808 | 1 | — | 0480-tools-1.js |
| prQ | 33809 | 1 | — | 0480-tools-1.js |
| prQtext | 33810 | 1 | — | 0480-tools-1.js |
| prPoly | 33813 | 9 | — | 0480-tools-1.js |
| prMake | 33823 | 75 | — | 0480-tools-1.js |
| prSteps | 33899 | 1 | — | 0480-tools-1.js |
| prAsk | 33900 | 6 | — | 0480-tools-1.js |
| prAnswer | 33907 | 8 | — | 0480-tools-1.js |
| prParts | 33916 | 7 | — | 0480-tools-1.js |
| prJudge | 33924 | 23 | — | 0480-tools-1.js |
| prHint | 33948 | 11 | — | 0480-tools-1.js |
| prRedo | 33959 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33960 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33961 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33965 | 2 | — | 0480-tools-1.js |
| prIsIT | 33967 | 1 | — | 0480-tools-1.js |
| prSub | 33968 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33969 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33970 | 76 | — | 0480-tools-1.js |
| prAskIT | 34046 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34072 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34084 | 18 | — | 0480-tools-1.js |
| prHintIT | 34103 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34131 | 32 | — | 0480-tools-1.js |
| itGoName | 34279 | 6 | — | 0490-tools-2.js |
| itGo | 34285 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34290 | 23 | — | 0490-tools-2.js |
| openITIndex | 34313 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34327 | 13 | — | 0490-tools-2.js |
| prPrint | 34340 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34350 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34460 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34544 | 1 | — | 0490-tools-2.js |
| cardOf | 34553 | 1 | — | 0490-tools-2.js |
| levelName | 34554 | 1 | — | 0490-tools-2.js |
| openLearn | 34555 | 30 | — | 0490-tools-2.js |
| cardGraph | 34586 | 37 | — | 0490-tools-2.js |
| cardExample | 34627 | 18 | — | 0490-tools-2.js |
| cardSection | 34645 | 1 | — | 0490-tools-2.js |
| symLearned | 34662 | 1 | — | 0490-tools-2.js |
| symDictInto | 34663 | 25 | — | 0490-tools-2.js |
| symExample | 34692 | 7 | — | 0490-tools-2.js |
| symSlider | 34700 | 28 | — | 0490-tools-2.js |
| openSymCard | 34729 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34756 | 33 | — | 0490-tools-2.js |
| openCard | 34790 | 34 | — | 0490-tools-2.js |
| autoArgs | 34825 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34826 | 27 | — | 0490-tools-2.js |
| keyWhere | 34857 | 8 | — | 0490-tools-2.js |
| howShown | 34865 | 1 | — | 0490-tools-2.js |
| howGo | 34866 | 1 | — | 0490-tools-2.js |
| howRow | 34867 | 9 | — | 0490-tools-2.js |
| cardForLine | 34877 | 24 | — | 0490-tools-2.js |
| cardKeys | 34902 | 1 | — | 0490-tools-2.js |
| cardHow | 34907 | 7 | — | 0490-tools-2.js |
| lsE | 34915 | 1 | — | 0490-tools-2.js |
| lsS | 34916 | 1 | — | 0490-tools-2.js |
| ownText | 34918 | 1 | — | 0490-tools-2.js |
| lessonFill | 34929 | 10 | — | 0490-tools-2.js |
| prHow | 34941 | 1 | — | 0490-tools-2.js |
| unitSheet | 34944 | 10 | — | 0490-tools-2.js |
| newestLine | 34957 | 1 | — | 0490-tools-2.js |
| openToolId | 34958 | 1 | — | 0490-tools-2.js |
| open3dTry | 34959 | 7 | — | 0490-tools-2.js |
| needLine | 34966 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34967 | 36 | — | 0490-tools-2.js |
| openAppCard | 35003 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35022 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35027 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35035 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35047 | 8 | — | 0500-lists.js |
| openLists | 35055 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35079 | 2 | — | 0510-result-actions.js |
| copyActs | 35081 | 1 | — | 0510-result-actions.js |
| valueSheet | 35082 | 6 | — | 0510-result-actions.js |
| resultSheet | 35096 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35109 | 7 | — | 0510-result-actions.js |
| keepResult | 35123 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35297 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35505 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35547 | 1 | — | 0520-settings.js |
| updateChips | 35548 | 12 | — | 0520-settings.js |
| fitBar | 35568 | 6 | — | 0520-settings.js |
| fitEntry | 35593 | 26 | — | 0520-settings.js |
| fieldInSight | 35621 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35631 | 10 | — | 0520-settings.js |
| precisionOther | 35642 | 6 | — | 0520-settings.js |
| cycle | 35648 | 7 | — | 0520-settings.js |
| quickNow | 35659 | 1 | — | 0520-settings.js |
| quickSheet | 35660 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35682 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35704 | 5 | — | 0530-about.js |
| shareApp | 35710 | 6 | — | 0530-about.js |
| sendFeedback | 35718 | 9 | — | 0530-about.js |
| openAbout | 35727 | 51 | — | 0530-about.js |
| loadLicenses | 35779 | 10 | — | 0530-about.js |
| openLicenses | 35789 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35818 | 1 | — | 0540-pro.js |
| proPrompt | 35824 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35861 | 5 | — | 0540-pro.js |
| openTerms | 35869 | 1 | — | 0540-pro.js |
| cautionLine | 35875 | 4 | — | 0540-pro.js |
| joinSentences | 35880 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35885 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35897 | 1 | — | 0540-pro.js |
| PRO_LINE | 35899 | 24 | — | 0540-pro.js |
| PRO_INFO | 35924 | 32 | — | 0540-pro.js |
| proFeatures | 35960 | 7 | — | 0540-pro.js |
| proIco | 35990 | 6 | — | 0540-pro.js |
| freeFeatures | 35997 | 6 | — | 0540-pro.js |
| openPro | 36003 | 7 | — | 0540-pro.js |
| proStrip | 36014 | 18 | — | 0540-pro.js |
| fillPro | 36032 | 78 | — | 0540-pro.js |
| buyPro | 36110 | 4 | — | 0540-pro.js |
| restorePro | 36114 | 5 | — | 0540-pro.js |
| proChanged | 36120 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36136 | 30 | — | 0550-export.js |
| plainNumber | 36171 | 4 | — | 0550-export.js |
| clearHistImport | 36183 | 4 | histImport | 0550-export.js |
| importHistory | 36187 | 6 | histImport | 0550-export.js |
| csvContext | 36208 | 6 | — | 0550-export.js |
| readContext | 36214 | 13 | — | 0550-export.js |
| mapSnapshot | 36227 | 1 | — | 0550-export.js |
| fitFormOk | 36232 | 1 | — | 0550-export.js |
| histArith | 36233 | 1 | — | 0550-export.js |
| histValueOk | 36234 | 1 | — | 0550-export.js |
| saysExact | 36237 | 1 | — | 0550-export.js |
| keptValueOk | 36238 | 1 | — | 0550-export.js |
| histDec | 36246 | 1 | — | 0550-export.js |
| histKindCell | 36254 | 1 | — | 0550-export.js |
| histValueCell | 36262 | 1 | — | 0550-export.js |
| histSolFits | 36265 | 9 | — | 0550-export.js |
| histValueFits | 36277 | 21 | — | 0550-export.js |
| histToolFromFile | 36302 | 15 | — | 0550-export.js |
| exprForm | 36321 | 1 | — | 0550-export.js |
| histKeyExpr | 36322 | 1 | — | 0550-export.js |
| histFromComma | 36324 | 7 | — | 0550-export.js |
| histFromFile | 36335 | 6 | — | 0550-export.js |
| histExprFromFile | 36344 | 4 | — | 0550-export.js |
| histMinute | 36350 | 1 | — | 0550-export.js |
| histFileSame | 36363 | 23 | — | 0550-export.js |
| histAnswerKey | 36389 | 6 | — | 0550-export.js |
| histSameLine | 36398 | 2 | — | 0550-export.js |
| renumberRead | 36404 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36419 | 6 | — | 0550-export.js |
| parseHistoryFile | 36426 | 94 | — | 0550-export.js |
| histCsvKey | 36545 | 1 | — | 0550-export.js |
| readHistoryFile | 36554 | 85 | histPinned | 0550-export.js |
| historyFileText | 36643 | 1 | — | 0550-export.js |
| exportHistory | 36646 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36677 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36682 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36690 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36700 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36706 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36715 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36733 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36763 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36786 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36793 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36830 | 7 | — | 0570-back-pause.js |
| resetKeys | 36841 | 5 | — | 0570-back-pause.js |
| resetSheet | 36846 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36871 | 12 | — | 0570-back-pause.js |
| undoReady | 36885 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36889 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36891 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36894 | 7 | — | 0570-back-pause.js |
| resetAll | 36901 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36931 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36940 | 23 | — | 0570-back-pause.js |
| defsOf | 36963 | 1 | — | 0570-back-pause.js |
| namesGone | 36965 | 10 | — | 0570-back-pause.js |
| putBackLater | 36978 | 7 | — | 0570-back-pause.js |
| lostSheet | 36987 | 10 | — | 0570-back-pause.js |
| resetUndo | 36997 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37058 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37067 | 4 | — | 0570-back-pause.js |
| plainObj | 37071 | 1 | — | 0570-back-pause.js |
| keptInner | 37073 | 1 | — | 0570-back-pause.js |
| nameOk | 37075 | 1 | — | 0570-back-pause.js |
| textOk | 37076 | 1 | — | 0570-back-pause.js |
| defVarOk | 37077 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37078 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37081 | 2 | — | 0570-back-pause.js |
| backupValue | 37084 | 57 | — | 0570-back-pause.js |
| backupCheck | 37144 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37193 | 4 | — | 0570-back-pause.js |
| utf8Size | 37218 | 10 | — | 0570-back-pause.js |
| megabytes | 37228 | 1 | — | 0570-back-pause.js |
| groupedInt | 37229 | 1 | — | 0570-back-pause.js |
| backupOver | 37231 | 35 | — | 0570-back-pause.js |
| backupData | 37267 | 24 | — | 0570-back-pause.js |
| backupExport | 37291 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37328 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37342 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37360 | 13 | — | 0570-back-pause.js |
| backupArrived | 37374 | 7 | — | 0570-back-pause.js |
| backupSheet | 37382 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37412 | 1 | — | 0570-back-pause.js |
| defineEach | 37414 | 13 | — | 0570-back-pause.js |
| backupApply | 37427 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37478 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37479 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37512 | 3 | — | 0580-boot.js |
| activeSkin | 37515 | 1 | — | 0580-boot.js |
| skinFace | 37517 | 6 | — | 0580-boot.js |
| openSettingAt | 37524 | 8 | — | 0580-boot.js |
| openThemes | 37533 | 5 | — | 0580-boot.js |
| closeSkinTip | 37543 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37544 | 21 | skinTip | 0580-boot.js |
| tellBars | 37568 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37578 | 7 | — | 0580-boot.js |
| addKeyHint | 37586 | 4 | — | 0580-boot.js |
| syncKeyHints | 37590 | 6 | — | 0580-boot.js |
| fitKeyHints | 37598 | 13 | — | 0580-boot.js |
| applyTheme | 37612 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37643 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 37668 | 19 | — | 0580-boot.js |
| chooseLanguage | 37690 | 5 | — | 0580-boot.js |
| langAutoLabel | 37696 | 5 | — | 0580-boot.js |
| langAutoNote | 37701 | 1 | — | 0580-boot.js |
| setLanguage | 37702 | 25 | — | 0580-boot.js |
| boot | 37751 | 29 | — | 0580-boot.js |
| startupMark | 37785 | 8 | — | 0580-boot.js |
| startEngine | 37793 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
