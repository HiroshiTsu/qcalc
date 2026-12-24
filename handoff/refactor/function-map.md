# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,819、ページの関数の一番上の関数 1,700、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23726 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31766 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30797 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25142 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5472 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23470 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26584 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32522 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28623 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14233 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35267 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17190 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25797 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22555 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9349 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19863 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33574 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21548 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20633 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17413 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22347 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11766 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30397 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26953 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33323 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16933 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17976 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4929 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16685 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14936 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11935 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1818 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28857 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11090 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1825 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27134 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8466 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27263 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30670 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1822 | 53 | 2 | keepLine, releaseKept |
| histSel | 1800 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1827 | 8 | 2 | liveCell, liveCellOff |
| page | 2109 | 7 | 2 | setPage, settingsChanged |
| sugData | 12982 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1802 | 5 | 2 | memAdd, memOp |
| backupTip | 37447 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1800 | 4 | 2 | closeNews, showNews |
| fromBand | 1828 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5420 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5420 | 3 | 2 | commit, commitWork |
| skinTip | 37512 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1800 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1827 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1898 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1826 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5420 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12373 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12982 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36150 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28049 | 4 | 1 | digitsMark |
| histReveal | 1831 | 3 | 1 | revealHistLine |
| pinch | 1958 | 3 | 1 | bindPinch |
| engineName | 35664 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1826 | 2 | 1 | showPreview |
| progEl | 2490 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3521 | 2 | 1 | exprChanged |
| busyTimer | 5420 | 2 | 1 | commitWork |
| flashTimer | 5765 | 2 | 1 | flashRecorded |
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
| casUnsolved | 4746 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4757 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4758 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4768 | 7 | — | 0100-giac-1.js |
| casHint | 4776 | 13 | — | 0100-giac-1.js |
| casLoad | 4792 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4796 | 9 | — | 0100-giac-1.js |
| casFailText | 4807 | 1 | — | 0100-giac-1.js |
| casPlain | 4814 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4815 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4820 | 6 | — | 0100-giac-1.js |
| casChecks | 4829 | 1 | — | 0100-giac-1.js |
| casSame | 4830 | 1 | — | 0100-giac-1.js |
| casClose | 4830 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4831 | 1 | — | 0100-giac-1.js |
| casCheck | 4831 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4838 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4868 | 21 | — | 0100-giac-1.js |
| casAngled | 4894 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4900 | 16 | — | 0100-giac-1.js |
| casSigned | 4919 | 9 | — | 0100-giac-1.js |
| casTry | 4929 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5075 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5098 | 64 | — | 0100-giac-1.js |
| whyNone | 5163 | 6 | — | 0100-giac-1.js |
| topArgs | 5170 | 10 | — | 0100-giac-1.js |
| orderNote | 5182 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5185 | 1 | — | 0100-giac-1.js |
| engineForm | 5186 | 1 | — | 0100-giac-1.js |
| exactAgain | 5197 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5208 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5246 | 15 | — | 0100-giac-1.js |
| quantityName | 5261 | 1 | — | 0100-giac-1.js |
| dimText | 5263 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5275 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5280 | 25 | — | 0100-giac-1.js |
| showPreview | 5313 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5325 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5326 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5327 | 36 | — | 0100-giac-1.js |
| inchHint | 5366 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5377 | 1 | — | 0100-giac-1.js |
| symbolNote | 5380 | 21 | — | 0100-giac-1.js |
| inchNote | 5401 | 11 | — | 0100-giac-1.js |
| cutMessage | 5413 | 6 | — | 0100-giac-1.js |
| later | 5433 | 1 | — | 0100-giac-1.js |
| typedIn | 5434 | 1 | — | 0100-giac-1.js |
| commit | 5449 | 17 | committing, stopping | 0100-giac-1.js |
| exactCame | 5469 | 3 | — | 0100-giac-1.js |
| commitWork | 5472 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5757 | 1 | — | 0100-giac-1.js |
| keptStale | 5758 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5762 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5766 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5776 | 12 | — | 0100-giac-1.js |
| keepLine | 5788 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5829 | 20 | — | 0100-giac-1.js |
| releaseKept | 5851 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5883 | 1 | — | 0100-giac-1.js |
| keptCut | 5890 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5941 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5966 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5994 | 16 | — | 0100-giac-1.js |
| definitionMade | 6010 | 26 | — | 0100-giac-1.js |
| setInput | 6036 | 12 | — | 0100-giac-1.js |
| hasAns | 6054 | 1 | — | 0110-giac-2.js |
| ansResolved | 6055 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6076 | 7 | — | 0110-giac-2.js |
| announce | 6108 | 7 | — | 0110-giac-2.js |
| formBoxes | 6141 | 1 | — | 0110-giac-2.js |
| cfRow | 6143 | 1 | — | 0110-giac-2.js |
| cfCol | 6144 | 1 | — | 0110-giac-2.js |
| cfOp | 6145 | 1 | — | 0110-giac-2.js |
| cfBig | 6146 | 1 | — | 0110-giac-2.js |
| cfT | 6147 | 1 | — | 0110-giac-2.js |
| cfLbl | 6148 | 1 | — | 0110-giac-2.js |
| textWidth | 6248 | 1 | — | 0110-giac-2.js |
| cfTeX | 6250 | 1 | — | 0110-giac-2.js |
| renderTeX | 6251 | 4 | — | 0110-giac-2.js |
| scanBox | 6259 | 11 | — | 0110-giac-2.js |
| boxText | 6271 | 5 | — | 0110-giac-2.js |
| asUnknown | 6279 | 5 | — | 0110-giac-2.js |
| formUnknown | 6287 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6289 | 9 | — | 0110-giac-2.js |
| formVar | 6299 | 5 | — | 0110-giac-2.js |
| formValue | 6304 | 10 | — | 0110-giac-2.js |
| eqNames | 6315 | 4 | — | 0110-giac-2.js |
| countEq | 6319 | 1 | — | 0110-giac-2.js |
| formProblems | 6321 | 36 | — | 0110-giac-2.js |
| formMissing | 6358 | 9 | — | 0110-giac-2.js |
| openForm | 6368 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6491 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6553 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6577 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6627 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6631 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6666 | 7 | — | 0110-giac-2.js |
| showCellPos | 6673 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6678 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6707 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6717 | 1 | — | 0110-giac-2.js |
| buildEquations | 6718 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6752 | 2 | — | 0110-giac-2.js |
| removeEquation | 6754 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6765 | 6 | — | 0110-giac-2.js |
| eqSide | 6772 | 5 | — | 0110-giac-2.js |
| solveExpr | 6777 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6791 | 4 | — | 0110-giac-2.js |
| closeForm | 6795 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6807 | 4 | — | 0110-giac-2.js |
| focusBox | 6814 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6823 | 11 | — | 0110-giac-2.js |
| formEnter | 6837 | 17 | — | 0110-giac-2.js |
| formChanged | 6854 | 68 | — | 0110-giac-2.js |
| revealResult | 6926 | 14 | — | 0110-giac-2.js |
| formInsert | 6941 | 17 | — | 0110-giac-2.js |
| formCalculate | 6958 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6991 | 8 | — | 0110-giac-2.js |
| formRestore | 6999 | 8 | — | 0110-giac-2.js |
| formRemember | 7008 | 19 | — | 0110-giac-2.js |
| keepDraft | 7030 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7035 | 5 | — | 0110-giac-2.js |
| formStep | 7041 | 14 | — | 0110-giac-2.js |
| formClear | 7055 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7066 | 23 | — | 0110-giac-2.js |
| matrixCells | 7090 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7100 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7113 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7130 | 11 | — | 0110-giac-2.js |
| pasteValue | 7143 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7151 | 10 | — | 0110-giac-2.js |
| pastedValues | 7162 | 12 | — | 0110-giac-2.js |
| pasteText | 7176 | 6 | — | 0110-giac-2.js |
| clipApi | 7185 | 1 | — | 0110-giac-2.js |
| clipShow | 7188 | 4 | — | 0110-giac-2.js |
| clipLook | 7192 | 8 | — | 0110-giac-2.js |
| clipPaste | 7200 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7213 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7280 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7289 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7318 | 27 | — | 0110-giac-2.js |
| parseBlock | 7345 | 17 | — | 0110-giac-2.js |
| formPaste | 7362 | 42 | — | 0110-giac-2.js |
| splitTop | 7406 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7417 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7460 | 9 | — | 0110-giac-2.js |
| hasX | 7475 | 1 | — | 0110-giac-2.js |
| r6 | 7476 | 1 | — | 0110-giac-2.js |
| eqVars | 7477 | 4 | — | 0110-giac-2.js |
| formGraphable | 7481 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7501 | 12 | — | 0110-giac-2.js |
| around | 7513 | 1 | — | 0110-giac-2.js |
| pairText | 7514 | 1 | — | 0110-giac-2.js |
| formGraph | 7515 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7599 | 11 | — | 0120-giac-3.js |
| plotSystem | 7611 | 15 | — | 0120-giac-3.js |
| matrixRows | 7637 | 15 | — | 0120-giac-3.js |
| graphRoute | 7652 | 39 | — | 0120-giac-3.js |
| graphOf | 7691 | 23 | — | 0120-giac-3.js |
| graphLabel | 7715 | 2 | — | 0120-giac-3.js |
| plottable | 7722 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7731 | 1 | — | 0120-giac-3.js |
| beforeClose | 7733 | 4 | — | 0120-giac-3.js |
| selectBox | 7739 | 17 | — | 0120-giac-3.js |
| firstPart | 7758 | 1 | — | 0120-giac-3.js |
| referenceParts | 7772 | 1 | — | 0120-giac-3.js |
| referenceText | 7773 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7774 | 1 | — | 0120-giac-3.js |
| lineRefs | 7776 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7777 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7804 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7825 | 22 | — | 0120-giac-3.js |
| putAns | 7851 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7862 | 1 | — | 0120-giac-3.js |
| isOwnName | 7873 | 1 | — | 0120-giac-3.js |
| ansApart | 7874 | 1 | — | 0120-giac-3.js |
| ansFixed | 7875 | 12 | — | 0120-giac-3.js |
| ansNot | 7887 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7901 | 1 | — | 0120-giac-3.js |
| hasConstant | 7934 | 4 | — | 0120-giac-3.js |
| rowValue | 7939 | 9 | — | 0120-giac-3.js |
| insertText | 7951 | 1 | — | 0120-giac-3.js |
| wrapValue | 7952 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7955 | 7 | — | 0120-giac-3.js |
| roundHowText | 7963 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7969 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7975 | 1 | — | 0120-giac-3.js |
| sureZeros | 7980 | 5 | — | 0120-giac-3.js |
| farFrom | 7986 | 8 | — | 0120-giac-3.js |
| halfUlp | 7995 | 1 | — | 0120-giac-3.js |
| keptValue | 8003 | 9 | — | 0120-giac-3.js |
| applyUnc | 8014 | 1 | — | 0120-giac-3.js |
| settlePM | 8019 | 1 | — | 0120-giac-3.js |
| settleUnc | 8024 | 23 | — | 0120-giac-3.js |
| pmRight | 8064 | 1 | — | 0120-giac-3.js |
| lossKind | 8065 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8080 | 1 | — | 0120-giac-3.js |
| lossFound | 8084 | 18 | — | 0120-giac-3.js |
| settleLoss | 8104 | 35 | — | 0120-giac-3.js |
| lossPreview | 8141 | 6 | — | 0120-giac-3.js |
| decParts | 8149 | 1 | — | 0120-giac-3.js |
| sigDigits | 8151 | 1 | — | 0120-giac-3.js |
| roundSig | 8153 | 1 | — | 0120-giac-3.js |
| decAgree | 8155 | 1 | — | 0120-giac-3.js |
| curPrecision | 8157 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8161 | 1 | — | 0120-giac-3.js |
| ansBack | 8177 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8195 | 1 | — | 0120-giac-3.js |
| bigGet | 8201 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8204 | 1 | — | 0120-giac-3.js |
| bigTried | 8205 | 1 | — | 0120-giac-3.js |
| hpGet | 8206 | 1 | — | 0120-giac-3.js |
| selUnc | 8210 | 5 | — | 0120-giac-3.js |
| lineUsable | 8216 | 1 | — | 0120-giac-3.js |
| refApprox | 8218 | 7 | — | 0120-giac-3.js |
| refineRefs | 8229 | 36 | — | 0120-giac-3.js |
| askExact | 8271 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8279 | 10 | — | 0120-giac-3.js |
| knowSure | 8291 | 26 | — | 0120-giac-3.js |
| sureRefs | 8318 | 6 | — | 0120-giac-3.js |
| lineAgain | 8329 | 1 | — | 0120-giac-3.js |
| ungrouped | 8330 | 1 | — | 0120-giac-3.js |
| bigExact | 8331 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8372 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8384 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8390 | 4 | — | 0120-giac-3.js |
| insertResult | 8395 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8433 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8442 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8444 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8450 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8451 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8459 | 1 | — | 0120-giac-3.js |
| renderHistory | 8467 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8506 | 4 | — | 0120-giac-3.js |
| drawOlder | 8510 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8525 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8529 | 12 | — | 0120-giac-3.js |
| historyItem | 8542 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8605 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8631 | 16 | — | 0120-giac-3.js |
| oneItems | 8654 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8655 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8656 | 11 | — | 0120-giac-3.js |
| oneLines | 8667 | 14 | — | 0120-giac-3.js |
| edgeFade | 8683 | 6 | — | 0120-giac-3.js |
| fadeSel | 8693 | 1 | — | 0120-giac-3.js |
| fadesIn | 8694 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8707 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8719 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8750 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8802 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8803 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8811 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8846 | 1 | — | 0120-giac-3.js |
| historyMenu | 8847 | 93 | — | 0120-giac-3.js |
| functionOfX | 8943 | 8 | — | 0120-giac-3.js |
| outerParens | 8952 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8971 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9030 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9040 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9050 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9063 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9067 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9079 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9081 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9094 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9097 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9117 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9123 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9124 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9131 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9161 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9162 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9166 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9184 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9302 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9349 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9540 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9602 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9637 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9658 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10772 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10786 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10789 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10795 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10796 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10813 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10817 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10818 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10830 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10840 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10902 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10942 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11074 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11116 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11123 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11124 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11136 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11137 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11138 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11139 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11145 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11171 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11182 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11196 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11264 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11306 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11315 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11324 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11333 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11343 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11359 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11367 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11373 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11389 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11394 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11406 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11407 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11409 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11412 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11418 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11431 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11432 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11434 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11441 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11459 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11470 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11475 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11489 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11505 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11512 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11520 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11521 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11570 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11572 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11616 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11634 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11642 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11663 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11664 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11677 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11693 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11727 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11741 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11748 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11749 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11761 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11766 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11927 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11937 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11955 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11964 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11985 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11991 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12012 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12018 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12028 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12043 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12075 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12080 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12119 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12149 | 4 | — | 0150-a-line-of-the.js |
| layers | 12153 | 17 | — | 0150-a-line-of-the.js |
| panel | 12172 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12217 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12292 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12300 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12317 | 50 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12374 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12379 | 14 | — | 0160-examples.js |
| runStarter | 12393 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12403 | 1 | — | 0160-examples.js |
| useExample | 12545 | 5 | — | 0160-examples.js |
| openExamples | 12550 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12584 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12624 | 7 | — | 0170-catalogs.js |
| catName | 12668 | 1 | — | 0170-catalogs.js |
| openCatalog | 12821 | 68 | — | 0170-catalogs.js |
| localName | 12894 | 8 | — | 0170-catalogs.js |
| catalogRow | 12902 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 12942 | 6 | — | 0170-catalogs.js |
| argSep | 12950 | 1 | — | 0170-catalogs.js |
| syntaxText | 12951 | 9 | — | 0170-catalogs.js |
| functionTemplate | 12962 | 4 | — | 0170-catalogs.js |
| useItem | 12966 | 5 | — | 0170-catalogs.js |
| unitText | 13008 | 5 | — | 0170-catalogs.js |
| loadSugData | 13013 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13020 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13048 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13064 | 15 | — | 0170-catalogs.js |
| unitsIn | 13081 | 14 | — | 0170-catalogs.js |
| unitNote | 13095 | 1 | — | 0170-catalogs.js |
| conversionChips | 13134 | 13 | — | 0170-catalogs.js |
| nameChips | 13149 | 40 | — | 0170-catalogs.js |
| unitCategory | 13190 | 4 | — | 0170-catalogs.js |
| showSuggest | 13194 | 11 | — | 0170-catalogs.js |
| applySuggest | 13206 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13233 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13275 | 62 | — | 0170-catalogs.js |
| argContext | 13343 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13361 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13398 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13430 | 1 | — | 0180-plot.js |
| topParts | 13432 | 12 | — | 0180-plot.js |
| topEquals | 13445 | 9 | — | 0180-plot.js |
| polarText | 13455 | 1 | — | 0180-plot.js |
| lineItems | 13457 | 28 | — | 0180-plot.js |
| equal2dKey | 13489 | 1 | — | 0180-plot.js |
| equal2dFor | 13490 | 9 | — | 0180-plot.js |
| plotItems | 13499 | 7 | — | 0180-plot.js |
| itemDefines | 13509 | 1 | — | 0180-plot.js |
| boxKind | 13524 | 1 | — | 0180-plot.js |
| tRange | 13526 | 1 | — | 0180-plot.js |
| sampleCurve | 13528 | 28 | — | 0180-plot.js |
| marchCells | 13558 | 48 | — | 0180-plot.js |
| gridAxis | 13606 | 1 | — | 0180-plot.js |
| computeImplicit | 13608 | 50 | — | 0180-plot.js |
| implicitWindow | 13659 | 8 | — | 0180-plot.js |
| shownExpr | 13670 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13682 | 1 | — | 0190-sliders.js |
| fkLetters | 13685 | 4 | — | 0190-sliders.js |
| sliderLetters | 13689 | 10 | — | 0190-sliders.js |
| withSliders | 13700 | 4 | — | 0190-sliders.js |
| sliderOf | 13707 | 9 | — | 0190-sliders.js |
| sliderSet | 13716 | 5 | — | 0190-sliders.js |
| sliderValues | 13721 | 5 | — | 0190-sliders.js |
| sliderShown | 13726 | 1 | — | 0190-sliders.js |
| sliderBox | 13729 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13857 | 22 | — | 0190-sliders.js |
| sliderGif | 13881 | 39 | — | 0190-sliders.js |
| frameWithBand | 13921 | 12 | — | 0190-sliders.js |
| closedCurve | 13935 | 6 | — | 0190-sliders.js |
| selfCrossings | 13947 | 35 | — | 0190-sliders.js |
| crossesItself | 13982 | 38 | — | 0190-sliders.js |
| polarCover | 14029 | 40 | — | 0190-sliders.js |
| overlapShare | 14069 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14109 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14140 | 1 | — | 0190-sliders.js |
| curveValue | 14141 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14159 | 23 | — | 0190-sliders.js |
| computeCurves | 14182 | 12 | — | 0190-sliders.js |
| curvesBox | 14195 | 8 | — | 0190-sliders.js |
| drawCurves | 14203 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14223 | 10 | — | 0190-sliders.js |
| openPlot | 14233 | 212 | — | 0190-sliders.js |
| openPlotWith | 14453 | 30 | — | 0190-sliders.js |
| askEngine | 14488 | 4 | — | 0190-sliders.js |
| askNumber | 14497 | 4 | — | 0190-sliders.js |
| askText | 14503 | 1 | — | 0190-sliders.js |
| withoutC | 14507 | 8 | — | 0190-sliders.js |
| applyPending | 14516 | 45 | — | 0190-sliders.js |
| compute | 14561 | 98 | — | 0190-sliders.js |
| autoView | 14659 | 50 | — | 0190-sliders.js |
| ctlRoom | 14710 | 4 | — | 0190-sliders.js |
| withoutRoom | 14715 | 5 | — | 0190-sliders.js |
| gifRoom | 14721 | 5 | — | 0190-sliders.js |
| niceStep | 14726 | 6 | — | 0190-sliders.js |
| fmt | 14733 | 7 | — | 0190-sliders.js |
| gridValues | 14742 | 8 | — | 0190-sliders.js |
| viewOk | 14751 | 4 | — | 0190-sliders.js |
| draw | 14755 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14866 | 27 | — | 0190-sliders.js |
| shortValue | 14895 | 10 | — | 0190-sliders.js |
| zoom | 14905 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14936 | 134 | — | 0190-sliders.js |
| showPoint | 15070 | 22 | — | 0190-sliders.js |
| setItems | 15093 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15125 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15173 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15174 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15179 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15195 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15199 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15200 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15215 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15244 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15254 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15275 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15327 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15331 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15332 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15334 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15338 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15349 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15360 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15370 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15396 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15412 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15433 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15440 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15447 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15466 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15484 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15486 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15499 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15526 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15528 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15533 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15546 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15554 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15556 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15576 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15599 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15605 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15612 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15631 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15662 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15674 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15687 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15689 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15694 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15700 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15701 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15703 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15704 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15711 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15722 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15750 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15818 | 62 | — | 0230-area.js |
| syncAreaBox | 15881 | 8 | — | 0230-area.js |
| setAreaOpen | 15891 | 11 | — | 0230-area.js |
| revToggled | 15904 | 11 | — | 0230-area.js |
| revFailed | 15923 | 6 | — | 0230-area.js |
| revLit | 15929 | 1 | — | 0230-area.js |
| revTo3d | 15930 | 25 | — | 0230-area.js |
| revHint | 15957 | 13 | — | 0230-area.js |
| revReady | 15972 | 7 | — | 0230-area.js |
| buildShapes | 15983 | 27 | — | 0230-area.js |
| buildShapes2d | 16010 | 1 | — | 0230-area.js |
| drawShape2d | 16013 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16025 | 23 | — | 0230-area.js |
| areaG | 16048 | 1 | — | 0230-area.js |
| areaTyped | 16052 | 1 | — | 0230-area.js |
| areaPairChanged | 16053 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16125 | 16 | — | 0230-area.js |
| findCrossings | 16145 | 35 | — | 0230-area.js |
| crossingsOver | 16183 | 12 | — | 0230-area.js |
| niceNumber | 16197 | 14 | — | 0230-area.js |
| short | 16211 | 1 | — | 0230-area.js |
| splitRoots | 16213 | 8 | — | 0230-area.js |
| computeArea | 16224 | 11 | — | 0230-area.js |
| areaNotDrawn | 16236 | 10 | — | 0230-area.js |
| areaKey | 16247 | 4 | — | 0230-area.js |
| showAreaMode | 16251 | 7 | — | 0230-area.js |
| setAreaMode | 16258 | 11 | — | 0230-area.js |
| revealArea | 16270 | 9 | — | 0230-area.js |
| computeAreaOnly | 16280 | 75 | — | 0230-area.js |
| seriesY | 16357 | 11 | — | 0230-area.js |
| drawArea | 16368 | 88 | — | 0230-area.js |
| fmtK | 16457 | 5 | — | 0230-area.js |
| revState | 16463 | 4 | — | 0230-area.js |
| revUndoable | 16467 | 12 | — | 0230-area.js |
| revRestore | 16479 | 7 | — | 0230-area.js |
| revOpen | 16487 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16506 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16507 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16509 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16514 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16526 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16529 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16544 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16578 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16585 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16593 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16614 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16624 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16628 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16683 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16685 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16823 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16850 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16933 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17079 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17111 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17124 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17140 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17141 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17143 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17155 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17168 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17175 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17179 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17190 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17396 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17413 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17578 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17596 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17599 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17623 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17643 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17650 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17675 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17688 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17754 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17867 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17902 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17915 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17945 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17967 | 1 | — | 0260-volume.js |
| shapeTo3d | 17969 | 7 | — | 0260-volume.js |
| buildVolume3d | 17976 | 143 | — | 0260-volume.js |
| volumeAuto | 18121 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18133 | 6 | — | 0260-volume.js |
| drawSphere | 18141 | 26 | — | 0260-volume.js |
| clearVolume | 18168 | 8 | — | 0260-volume.js |
| setVolumeShade | 18178 | 15 | — | 0260-volume.js |
| solidNow | 18201 | 7 | — | 0260-volume.js |
| showSolidValues | 18208 | 17 | — | 0260-volume.js |
| solidRefresh | 18226 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18231 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18238 | 30 | — | 0260-volume.js |
| volumeSetup | 18269 | 10 | — | 0260-volume.js |
| realRegion | 18289 | 10 | — | 0260-volume.js |
| findRealRegion | 18299 | 58 | — | 0260-volume.js |
| signChanges | 18358 | 9 | — | 0260-volume.js |
| polar | 18367 | 1 | — | 0260-volume.js |
| regionExpr | 18370 | 6 | — | 0260-volume.js |
| regionNumeric | 18378 | 10 | — | 0260-volume.js |
| regionDigits | 18389 | 1 | — | 0260-volume.js |
| regionExact | 18395 | 1 | — | 0260-volume.js |
| regionIntegral | 18398 | 9 | — | 0260-volume.js |
| aboutValue | 18408 | 1 | — | 0260-volume.js |
| computeVolume | 18411 | 32 | — | 0260-volume.js |
| encOffer | 18446 | 9 | — | 0260-volume.js |
| computeSurface | 18457 | 64 | — | 0260-volume.js |
| encD | 18544 | 1 | — | 0260-volume.js |
| encGrid | 18546 | 5 | — | 0260-volume.js |
| encParts | 18552 | 22 | — | 0260-volume.js |
| encEdge | 18576 | 14 | — | 0260-volume.js |
| nearSimples | 18591 | 12 | — | 0260-volume.js |
| nearSimple | 18603 | 1 | — | 0260-volume.js |
| shiftSq | 18605 | 1 | — | 0260-volume.js |
| encValues | 18607 | 1 | — | 0260-volume.js |
| encRound | 18609 | 39 | — | 0260-volume.js |
| encRect | 18650 | 33 | — | 0260-volume.js |
| encSum | 18685 | 28 | — | 0260-volume.js |
| encNumeric | 18715 | 6 | — | 0260-volume.js |
| encText | 18722 | 12 | — | 0260-volume.js |
| encExpr | 18736 | 13 | — | 0260-volume.js |
| encIntegral | 18751 | 20 | — | 0260-volume.js |
| encRegion | 18774 | 34 | — | 0260-volume.js |
| computeEnclosed | 18809 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18899 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18900 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18913 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18925 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18946 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18948 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19048 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19121 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19138 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19138 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19140 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19147 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19162 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19170 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19176 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19210 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19220 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19232 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19316 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19322 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19331 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19410 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19412 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19421 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19446 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19477 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19543 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19563 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19576 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19587 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19588 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19594 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19652 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19653 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19653 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19654 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19655 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19656 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19657 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19694 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19708 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19709 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19715 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19739 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19748 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19783 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19790 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19793 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19800 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19818 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19824 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19850 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19857 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19862 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19863 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20051 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20064 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20114 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20122 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20138 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20172 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20190 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20191 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20198 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20204 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20216 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20221 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20236 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20255 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20276 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20326 | 10 | — | 0290-3d-plot-1.js |
| labText | 20337 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20340 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20341 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20352 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20367 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20372 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20391 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20406 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20435 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20437 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20439 | 1 | — | 0290-3d-plot-1.js |
| digits | 20441 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20451 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20455 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20462 | 29 | — | 0290-3d-plot-1.js |
| digText | 20492 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20501 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20503 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20505 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20509 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20521 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20601 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20610 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20626 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20633 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20806 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20833 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20862 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20883 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20895 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20908 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20921 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20979 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20982 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21011 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21089 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21120 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21161 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21206 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21213 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21219 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21228 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21233 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21239 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21240 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21241 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21245 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21246 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21247 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21255 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21307 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21331 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21388 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21418 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21451 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21475 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21482 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21541 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21548 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21759 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21778 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21821 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21824 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21825 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21827 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21831 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21837 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21952 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22001 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22021 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22156 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22169 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22226 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22347 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22512 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22555 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22756 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22777 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22779 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22790 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22809 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22840 | 1 | — | 0310-3d-plot-3.js |
| pp | 22842 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22845 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22852 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22862 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22869 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22907 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22947 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22955 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22962 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22992 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22994 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23001 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23018 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23032 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23107 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23222 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23292 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23321 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23374 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23399 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23458 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23470 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23722 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23726 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24513 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24526 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24547 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24578 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24798 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24799 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24801 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24810 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24811 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24813 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24816 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24817 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24823 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24834 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24835 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24848 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24881 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24895 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24915 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24938 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24962 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 24982 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24999 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25004 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25010 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25024 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25025 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25042 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25068 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25079 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25103 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25116 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25142 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25682 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25688 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25690 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25709 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25767 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25771 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25777 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25785 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25797 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 25999 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26061 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26064 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26067 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26068 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26069 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26095 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26102 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26114 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26123 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26143 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26166 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26172 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26176 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26195 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26233 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26277 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26311 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26313 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26314 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26320 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26322 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26334 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26347 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26359 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26370 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26389 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26402 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26424 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26431 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26443 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26448 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26493 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26521 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26536 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26584 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26804 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26829 | 14 | — | 0380-user-definitions.js |
| noteNames | 26844 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26863 | 8 | — | 0380-user-definitions.js |
| noArgument | 26872 | 1 | — | 0380-user-definitions.js |
| savedForm | 26874 | 5 | — | 0380-user-definitions.js |
| defineAgain | 26879 | 30 | — | 0380-user-definitions.js |
| renameDef | 26913 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26924 | 5 | — | 0380-user-definitions.js |
| defsNow | 26930 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26936 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26952 | 1 | — | 0380-user-definitions.js |
| openDefs | 26953 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27108 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27116 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27135 | 9 | — | 0390-exchange-rates.js |
| openRates | 27144 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27179 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27189 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27190 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27199 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27210 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27220 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27264 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27285 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27297 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27310 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27323 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27324 | 28 | — | 0400-history-search-selection.js |
| selKey | 27357 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27358 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27382 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27407 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27415 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27444 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27452 | 12 | — | 0400-history-search-selection.js |
| selMore | 27464 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27537 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27542 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27554 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27555 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27571 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27580 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27606 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27632 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27646 | 7 | — | 0410-memory-keys.js |
| showMemory | 27653 | 10 | — | 0410-memory-keys.js |
| memOp | 27669 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27687 | 3 | — | 0410-memory-keys.js |
| memAdd | 27692 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27761 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 27778 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27783 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27800 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27810 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27816 | 5 | — | 0420-what-is-new.js |
| closeNews | 27823 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27824 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27880 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27903 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27904 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27907 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27918 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27920 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27949 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27959 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27964 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27973 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28023 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28025 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28041 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28050 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28059 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28077 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28099 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28117 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28126 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28143 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28146 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28152 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28161 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28171 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28182 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28207 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28211 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28218 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28239 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28240 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28254 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28260 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28266 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28281 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28385 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28392 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28420 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28426 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28435 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28442 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28449 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28451 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28457 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28462 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28467 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28468 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28469 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28478 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28483 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28494 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28501 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28525 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28528 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28545 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28576 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28583 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28586 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28589 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28593 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28604 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28623 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28842 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28860 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28862 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28870 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28873 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28882 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28889 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28896 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28924 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28925 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28929 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28941 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28955 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29017 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29050 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29138 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29151 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29188 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29190 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29192 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29195 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29202 | 1 | — | 0440-everyday-calculations.js |
| grown | 29205 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29207 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29286 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29288 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29327 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29334 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29336 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29337 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29339 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29339 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29341 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29343 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29346 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29350 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29350 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29352 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29353 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29354 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29356 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29358 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29371 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29375 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29376 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29380 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29439 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29449 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29459 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29557 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29631 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29680 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29757 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29797 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29803 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29861 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29868 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29870 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29890 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29891 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29892 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29894 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29897 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29898 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29944 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29959 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29963 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29969 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29975 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 30021 | 1 | — | 0450-conversion.js |
| fuelFrom | 30022 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30025 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30044 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30046 | 5 | — | 0460-statistics-1.js |
| statNum | 30052 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30067 | 5 | — | 0460-statistics-1.js |
| statVal | 30076 | 4 | — | 0460-statistics-1.js |
| statPlain | 30088 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30099 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30111 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30123 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30136 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30143 | 4 | — | 0460-statistics-1.js |
| statMedian | 30153 | 1 | — | 0460-statistics-1.js |
| statSum | 30157 | 5 | — | 0460-statistics-1.js |
| statOne | 30163 | 17 | — | 0460-statistics-1.js |
| allSame | 30183 | 1 | — | 0460-statistics-1.js |
| statLine | 30186 | 17 | — | 0460-statistics-1.js |
| statR2 | 30205 | 10 | — | 0460-statistics-1.js |
| statModels | 30216 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30333 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30346 | 21 | — | 0460-statistics-1.js |
| slipKey | 30395 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30397 | 155 | — | 0460-statistics-1.js |
| importDecode | 30567 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30584 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30605 | 7 | — | 0460-statistics-1.js |
| importParse | 30613 | 33 | — | 0460-statistics-1.js |
| importFailText | 30646 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30657 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30672 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30747 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30771 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30777 | 2 | — | 0460-statistics-1.js |
| noteWord | 30781 | 1 | — | 0460-statistics-1.js |
| noteUses | 30783 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30797 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31471 | 9 | — | 0460-statistics-1.js |
| DISTS | 31481 | 7 | — | 0460-statistics-1.js |
| distCheck | 31490 | 7 | — | 0460-statistics-1.js |
| distPdf | 31498 | 14 | — | 0460-statistics-1.js |
| distMoments | 31533 | 7 | — | 0470-statistics-2.js |
| distRange | 31540 | 8 | — | 0470-statistics-2.js |
| distExpr | 31554 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31571 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31614 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31642 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31658 | 8 | — | 0470-statistics-2.js |
| tickNum | 31666 | 1 | — | 0470-statistics-2.js |
| binStep | 31670 | 10 | — | 0470-statistics-2.js |
| statPoly | 31681 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31702 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31704 | 1 | — | 0470-statistics-2.js |
| statsNow | 31710 | 1 | — | 0470-statistics-2.js |
| statsWith | 31717 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31729 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31752 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31766 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32508 | 5 | — | 0470-statistics-2.js |
| convertPane | 32515 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32522 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32946 | 1 | — | 0480-tools-1.js |
| toolMatches | 32947 | 6 | — | 0480-tools-1.js |
| toolTexts | 32958 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32971 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32980 | 4 | — | 0480-tools-1.js |
| toolMoment | 32989 | 1 | — | 0480-tools-1.js |
| toolCopy | 32990 | 1 | — | 0480-tools-1.js |
| toolKeep | 32991 | 1 | — | 0480-tools-1.js |
| toolMemo | 32993 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32994 | 1 | — | 0480-tools-1.js |
| itApi | 32995 | 8 | — | 0480-tools-1.js |
| loadCAD | 33004 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33010 | 4 | — | 0480-tools-1.js |
| cadApi | 33014 | 12 | — | 0480-tools-1.js |
| openCAD | 33026 | 4 | — | 0480-tools-1.js |
| pickCad | 33032 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33057 | 8 | — | 0480-tools-1.js |
| cadArrived | 33065 | 26 | — | 0480-tools-1.js |
| loadAR | 33092 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33095 | 4 | — | 0480-tools-1.js |
| arApi | 33101 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33108 | 3 | — | 0480-tools-1.js |
| loadTech | 33114 | 4 | — | 0480-tools-1.js |
| jsonOf | 33118 | 1 | — | 0480-tools-1.js |
| techApi | 33119 | 23 | — | 0480-tools-1.js |
| openTech | 33142 | 3 | — | 0480-tools-1.js |
| openToolLine | 33146 | 1 | — | 0480-tools-1.js |
| itKindOf | 33151 | 15 | — | 0480-tools-1.js |
| itWork | 33166 | 4 | — | 0480-tools-1.js |
| itPreview | 33171 | 8 | — | 0480-tools-1.js |
| itCommit | 33180 | 11 | — | 0480-tools-1.js |
| updateItBand | 33194 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33210 | 3 | — | 0480-tools-1.js |
| useTool | 33213 | 11 | — | 0480-tools-1.js |
| toolRow | 33224 | 5 | — | 0480-tools-1.js |
| openTools | 33229 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33295 | 2 | — | 0480-tools-1.js |
| PV | 33298 | 23 | — | 0480-tools-1.js |
| PHYS | 33323 | 144 | — | 0480-tools-1.js |
| sigDigits | 33468 | 8 | — | 0480-tools-1.js |
| sigRound | 33478 | 13 | — | 0480-tools-1.js |
| unitShow | 33492 | 1 | — | 0480-tools-1.js |
| supNum | 33493 | 1 | — | 0480-tools-1.js |
| unitDim | 33496 | 8 | — | 0480-tools-1.js |
| closedExpr | 33507 | 1 | — | 0480-tools-1.js |
| physValue | 33508 | 16 | — | 0480-tools-1.js |
| physParse | 33525 | 6 | — | 0480-tools-1.js |
| physSolve | 33532 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33574 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33769 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33770 | 1 | — | 0480-tools-1.js |
| prRng | 33773 | 5 | — | 0480-tools-1.js |
| prGcd | 33778 | 1 | — | 0480-tools-1.js |
| prQ | 33779 | 1 | — | 0480-tools-1.js |
| prQtext | 33780 | 1 | — | 0480-tools-1.js |
| prPoly | 33783 | 9 | — | 0480-tools-1.js |
| prMake | 33793 | 75 | — | 0480-tools-1.js |
| prSteps | 33869 | 1 | — | 0480-tools-1.js |
| prAsk | 33870 | 6 | — | 0480-tools-1.js |
| prAnswer | 33877 | 8 | — | 0480-tools-1.js |
| prParts | 33886 | 7 | — | 0480-tools-1.js |
| prJudge | 33894 | 23 | — | 0480-tools-1.js |
| prHint | 33918 | 11 | — | 0480-tools-1.js |
| prRedo | 33929 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33930 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33931 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33935 | 2 | — | 0480-tools-1.js |
| prIsIT | 33937 | 1 | — | 0480-tools-1.js |
| prSub | 33938 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33939 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33940 | 76 | — | 0480-tools-1.js |
| prAskIT | 34016 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34042 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34054 | 18 | — | 0480-tools-1.js |
| prHintIT | 34073 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34101 | 32 | — | 0480-tools-1.js |
| itGoName | 34249 | 6 | — | 0490-tools-2.js |
| itGo | 34255 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34260 | 23 | — | 0490-tools-2.js |
| openITIndex | 34283 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34297 | 13 | — | 0490-tools-2.js |
| prPrint | 34310 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34320 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34430 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34514 | 1 | — | 0490-tools-2.js |
| cardOf | 34523 | 1 | — | 0490-tools-2.js |
| levelName | 34524 | 1 | — | 0490-tools-2.js |
| openLearn | 34525 | 30 | — | 0490-tools-2.js |
| cardGraph | 34556 | 37 | — | 0490-tools-2.js |
| cardExample | 34597 | 18 | — | 0490-tools-2.js |
| cardSection | 34615 | 1 | — | 0490-tools-2.js |
| symLearned | 34632 | 1 | — | 0490-tools-2.js |
| symDictInto | 34633 | 25 | — | 0490-tools-2.js |
| symExample | 34662 | 7 | — | 0490-tools-2.js |
| symSlider | 34670 | 28 | — | 0490-tools-2.js |
| openSymCard | 34699 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34726 | 33 | — | 0490-tools-2.js |
| openCard | 34760 | 34 | — | 0490-tools-2.js |
| autoArgs | 34795 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34796 | 27 | — | 0490-tools-2.js |
| keyWhere | 34827 | 8 | — | 0490-tools-2.js |
| howShown | 34835 | 1 | — | 0490-tools-2.js |
| howGo | 34836 | 1 | — | 0490-tools-2.js |
| howRow | 34837 | 9 | — | 0490-tools-2.js |
| cardForLine | 34847 | 24 | — | 0490-tools-2.js |
| cardKeys | 34872 | 1 | — | 0490-tools-2.js |
| cardHow | 34877 | 7 | — | 0490-tools-2.js |
| lsE | 34885 | 1 | — | 0490-tools-2.js |
| lsS | 34886 | 1 | — | 0490-tools-2.js |
| ownText | 34888 | 1 | — | 0490-tools-2.js |
| lessonFill | 34899 | 10 | — | 0490-tools-2.js |
| prHow | 34911 | 1 | — | 0490-tools-2.js |
| unitSheet | 34914 | 10 | — | 0490-tools-2.js |
| newestLine | 34927 | 1 | — | 0490-tools-2.js |
| openToolId | 34928 | 1 | — | 0490-tools-2.js |
| open3dTry | 34929 | 7 | — | 0490-tools-2.js |
| needLine | 34936 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34937 | 36 | — | 0490-tools-2.js |
| openAppCard | 34973 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34992 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34997 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35005 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35017 | 8 | — | 0500-lists.js |
| openLists | 35025 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35049 | 2 | — | 0510-result-actions.js |
| copyActs | 35051 | 1 | — | 0510-result-actions.js |
| valueSheet | 35052 | 6 | — | 0510-result-actions.js |
| resultSheet | 35066 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35079 | 7 | — | 0510-result-actions.js |
| keepResult | 35093 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35267 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35475 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35517 | 1 | — | 0520-settings.js |
| updateChips | 35518 | 12 | — | 0520-settings.js |
| fitBar | 35538 | 6 | — | 0520-settings.js |
| fitEntry | 35563 | 26 | — | 0520-settings.js |
| fieldInSight | 35591 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35601 | 10 | — | 0520-settings.js |
| precisionOther | 35612 | 6 | — | 0520-settings.js |
| cycle | 35618 | 7 | — | 0520-settings.js |
| quickNow | 35629 | 1 | — | 0520-settings.js |
| quickSheet | 35630 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35652 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35674 | 5 | — | 0530-about.js |
| shareApp | 35680 | 6 | — | 0530-about.js |
| sendFeedback | 35688 | 9 | — | 0530-about.js |
| openAbout | 35697 | 51 | — | 0530-about.js |
| loadLicenses | 35749 | 10 | — | 0530-about.js |
| openLicenses | 35759 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35788 | 1 | — | 0540-pro.js |
| proPrompt | 35794 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35831 | 5 | — | 0540-pro.js |
| openTerms | 35839 | 1 | — | 0540-pro.js |
| cautionLine | 35845 | 4 | — | 0540-pro.js |
| joinSentences | 35850 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35855 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35867 | 1 | — | 0540-pro.js |
| PRO_LINE | 35869 | 24 | — | 0540-pro.js |
| PRO_INFO | 35894 | 32 | — | 0540-pro.js |
| proFeatures | 35930 | 7 | — | 0540-pro.js |
| proIco | 35960 | 6 | — | 0540-pro.js |
| freeFeatures | 35967 | 6 | — | 0540-pro.js |
| openPro | 35973 | 7 | — | 0540-pro.js |
| proStrip | 35984 | 18 | — | 0540-pro.js |
| fillPro | 36002 | 78 | — | 0540-pro.js |
| buyPro | 36080 | 4 | — | 0540-pro.js |
| restorePro | 36084 | 5 | — | 0540-pro.js |
| proChanged | 36090 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36106 | 30 | — | 0550-export.js |
| plainNumber | 36141 | 4 | — | 0550-export.js |
| clearHistImport | 36153 | 4 | histImport | 0550-export.js |
| importHistory | 36157 | 6 | histImport | 0550-export.js |
| csvContext | 36178 | 6 | — | 0550-export.js |
| readContext | 36184 | 13 | — | 0550-export.js |
| mapSnapshot | 36197 | 1 | — | 0550-export.js |
| fitFormOk | 36202 | 1 | — | 0550-export.js |
| histArith | 36203 | 1 | — | 0550-export.js |
| histValueOk | 36204 | 1 | — | 0550-export.js |
| saysExact | 36207 | 1 | — | 0550-export.js |
| keptValueOk | 36208 | 1 | — | 0550-export.js |
| histDec | 36216 | 1 | — | 0550-export.js |
| histKindCell | 36224 | 1 | — | 0550-export.js |
| histValueCell | 36232 | 1 | — | 0550-export.js |
| histSolFits | 36235 | 9 | — | 0550-export.js |
| histValueFits | 36247 | 21 | — | 0550-export.js |
| histToolFromFile | 36272 | 15 | — | 0550-export.js |
| exprForm | 36291 | 1 | — | 0550-export.js |
| histKeyExpr | 36292 | 1 | — | 0550-export.js |
| histFromComma | 36294 | 7 | — | 0550-export.js |
| histFromFile | 36305 | 6 | — | 0550-export.js |
| histExprFromFile | 36314 | 4 | — | 0550-export.js |
| histMinute | 36320 | 1 | — | 0550-export.js |
| histFileSame | 36333 | 23 | — | 0550-export.js |
| histAnswerKey | 36359 | 6 | — | 0550-export.js |
| histSameLine | 36368 | 2 | — | 0550-export.js |
| renumberRead | 36374 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36389 | 6 | — | 0550-export.js |
| parseHistoryFile | 36396 | 94 | — | 0550-export.js |
| histCsvKey | 36515 | 1 | — | 0550-export.js |
| readHistoryFile | 36524 | 85 | histPinned | 0550-export.js |
| historyFileText | 36613 | 1 | — | 0550-export.js |
| exportHistory | 36616 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36647 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36652 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36660 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36670 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36676 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36685 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36703 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36733 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36756 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36763 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36800 | 7 | — | 0570-back-pause.js |
| resetKeys | 36811 | 5 | — | 0570-back-pause.js |
| resetSheet | 36816 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36841 | 12 | — | 0570-back-pause.js |
| undoReady | 36855 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36859 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36861 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36864 | 7 | — | 0570-back-pause.js |
| resetAll | 36871 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36901 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36910 | 23 | — | 0570-back-pause.js |
| defsOf | 36933 | 1 | — | 0570-back-pause.js |
| namesGone | 36935 | 10 | — | 0570-back-pause.js |
| putBackLater | 36948 | 7 | — | 0570-back-pause.js |
| lostSheet | 36957 | 10 | — | 0570-back-pause.js |
| resetUndo | 36967 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37028 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37037 | 4 | — | 0570-back-pause.js |
| plainObj | 37041 | 1 | — | 0570-back-pause.js |
| keptInner | 37043 | 1 | — | 0570-back-pause.js |
| nameOk | 37045 | 1 | — | 0570-back-pause.js |
| textOk | 37046 | 1 | — | 0570-back-pause.js |
| defVarOk | 37047 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37048 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37051 | 2 | — | 0570-back-pause.js |
| backupValue | 37054 | 57 | — | 0570-back-pause.js |
| backupCheck | 37114 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37163 | 4 | — | 0570-back-pause.js |
| utf8Size | 37188 | 10 | — | 0570-back-pause.js |
| megabytes | 37198 | 1 | — | 0570-back-pause.js |
| groupedInt | 37199 | 1 | — | 0570-back-pause.js |
| backupOver | 37201 | 35 | — | 0570-back-pause.js |
| backupData | 37237 | 24 | — | 0570-back-pause.js |
| backupExport | 37261 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37298 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37312 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37330 | 13 | — | 0570-back-pause.js |
| backupArrived | 37344 | 7 | — | 0570-back-pause.js |
| backupSheet | 37352 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37382 | 1 | — | 0570-back-pause.js |
| defineEach | 37384 | 13 | — | 0570-back-pause.js |
| backupApply | 37397 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37448 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37449 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37482 | 3 | — | 0580-boot.js |
| activeSkin | 37485 | 1 | — | 0580-boot.js |
| skinFace | 37487 | 6 | — | 0580-boot.js |
| openSettingAt | 37494 | 8 | — | 0580-boot.js |
| openThemes | 37503 | 5 | — | 0580-boot.js |
| closeSkinTip | 37513 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37514 | 21 | skinTip | 0580-boot.js |
| tellBars | 37538 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37548 | 7 | — | 0580-boot.js |
| addKeyHint | 37556 | 4 | — | 0580-boot.js |
| syncKeyHints | 37560 | 6 | — | 0580-boot.js |
| fitKeyHints | 37568 | 13 | — | 0580-boot.js |
| applyTheme | 37582 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37613 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37637 | 19 | — | 0580-boot.js |
| chooseLanguage | 37659 | 5 | — | 0580-boot.js |
| langAutoLabel | 37665 | 5 | — | 0580-boot.js |
| langAutoNote | 37670 | 1 | — | 0580-boot.js |
| setLanguage | 37671 | 25 | — | 0580-boot.js |
| boot | 37720 | 29 | — | 0580-boot.js |
| startupMark | 37754 | 8 | — | 0580-boot.js |
| startEngine | 37762 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
