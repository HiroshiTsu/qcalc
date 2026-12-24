# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,866、ページの関数の一番上の関数 1,702、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23721 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31787 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30814 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25137 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5475 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23465 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 32543 | 230 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 26579 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28629 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14228 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35312 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17185 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25792 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22550 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9352 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33617 | 189 | tools | 0480-tools-1.js |
| build3d | 19858 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21543 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20628 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17408 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22342 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11762 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30414 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26948 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33356 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16928 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17971 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4933 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16680 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14931 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11930 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1818 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28863 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11093 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1825 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27129 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8469 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27269 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30687 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1822 | 53 | 2 | keepLine, releaseKept |
| histSel | 1800 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1827 | 8 | 2 | liveCell, liveCellOff |
| page | 2109 | 7 | 2 | setPage, settingsChanged |
| sugData | 12977 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1802 | 5 | 2 | memAdd, memOp |
| backupTip | 37493 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1800 | 4 | 2 | closeNews, showNews |
| fromBand | 1828 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5424 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5424 | 3 | 2 | commit, commitWork |
| skinTip | 37558 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1800 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1827 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1898 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1826 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5424 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12368 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12977 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36196 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 33 | 1 | applyNumFmt |
| engineReady | 3521 | 11 | 1 | startEngine |
| ansNos | 1658 | 10 | 1 | setAnsNos |
| PRO | 1204 | 6 | 1 | proChanged |
| keysFolded | 2362 | 6 | 1 | foldKeys |
| dualKeys | 2318 | 5 | 1 | applyDualKeys |
| histTouching | 1841 | 4 | 1 | histTouchEnd |
| rpnKeys | 2273 | 4 | 1 | buildKeypad |
| digitsSeen | 28055 | 4 | 1 | digitsMark |
| histReveal | 1831 | 3 | 1 | revealHistLine |
| pinch | 1958 | 3 | 1 | bindPinch |
| engineName | 35710 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1826 | 2 | 1 | showPreview |
| progEl | 2490 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3521 | 2 | 1 | exprChanged |
| busyTimer | 5424 | 2 | 1 | commitWork |
| flashTimer | 5768 | 2 | 1 | flashRecorded |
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
| inputNotes | 3726 | 70 | — | 0090-elements-2.js |
| withNotes | 3798 | 10 | — | 0090-elements-2.js |
| previewFor | 3810 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3835 | 9 | — | 0090-elements-2.js |
| previewRefs | 3847 | 9 | — | 0090-elements-2.js |
| runPreview | 3856 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3893 | 16 | — | 0090-elements-2.js |
| resultOf | 3911 | 1 | — | 0090-elements-2.js |
| shownText | 3912 | 6 | — | 0090-elements-2.js |
| displayResult | 3918 | 6 | — | 0090-elements-2.js |
| copyResultText | 3926 | 5 | — | 0090-elements-2.js |
| latexOf | 3934 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3968 | 20 | — | 0090-elements-2.js |
| ungroupText | 3990 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3996 | 4 | — | 0090-elements-2.js |
| resultText | 4000 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4011 | 40 | — | 0090-elements-2.js |
| supText | 4064 | 1 | — | 0090-elements-2.js |
| topApprox | 4066 | 13 | — | 0090-elements-2.js |
| resultLines | 4080 | 7 | — | 0090-elements-2.js |
| hasUnits | 4088 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4094 | 7 | — | 0090-elements-2.js |
| numberNodes | 4104 | 41 | — | 0090-elements-2.js |
| plainInto | 4146 | 14 | — | 0090-elements-2.js |
| groupText | 4166 | 14 | — | 0090-elements-2.js |
| mathWords | 4184 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4248 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4279 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4316 | 7 | — | 0090-elements-2.js |
| showResult | 4323 | 20 | — | 0090-elements-2.js |
| showReply | 4343 | 1 | — | 0090-elements-2.js |
| fitLines | 4346 | 33 | — | 0090-elements-2.js |
| isMathWord | 4382 | 1 | — | 0090-elements-2.js |
| mathResult | 4385 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4596 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4597 | 6 | — | 0090-elements-2.js |
| argName | 4683 | 8 | — | 0090-elements-2.js |
| argNames | 4691 | 1 | — | 0090-elements-2.js |
| kindText | 4692 | 7 | — | 0090-elements-2.js |
| localMessage | 4701 | 16 | — | 0090-elements-2.js |
| sayable | 4725 | 1 | — | 0090-elements-2.js |
| POLE | 4726 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4727 | 1 | — | 0090-elements-2.js |
| typedCall | 4729 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4733 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4744 | 1 | — | 0100-giac-1.js |
| casKind | 4748 | 4 | — | 0100-giac-1.js |
| lateReply | 4752 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4754 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4765 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4766 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4776 | 7 | — | 0100-giac-1.js |
| casHint | 4784 | 13 | — | 0100-giac-1.js |
| casLoad | 4800 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4804 | 9 | — | 0100-giac-1.js |
| casFailText | 4815 | 1 | — | 0100-giac-1.js |
| casPlain | 4822 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4823 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4828 | 6 | — | 0100-giac-1.js |
| casChecks | 4837 | 1 | — | 0100-giac-1.js |
| casSame | 4838 | 1 | — | 0100-giac-1.js |
| casClose | 4838 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4839 | 1 | — | 0100-giac-1.js |
| casCheck | 4839 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4846 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4876 | 21 | — | 0100-giac-1.js |
| casAngled | 4902 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4908 | 12 | — | 0100-giac-1.js |
| casSigned | 4923 | 9 | — | 0100-giac-1.js |
| casTry | 4933 | 140 | casUsed | 0100-giac-1.js |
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
| commit | 5452 | 17 | committing, stopping | 0100-giac-1.js |
| exactCame | 5472 | 3 | — | 0100-giac-1.js |
| commitWork | 5475 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5760 | 1 | — | 0100-giac-1.js |
| keptStale | 5761 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5765 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5769 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5779 | 12 | — | 0100-giac-1.js |
| keepLine | 5791 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5832 | 20 | — | 0100-giac-1.js |
| releaseKept | 5854 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5886 | 1 | — | 0100-giac-1.js |
| keptCut | 5893 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5944 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5969 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5997 | 16 | — | 0100-giac-1.js |
| definitionMade | 6013 | 26 | — | 0100-giac-1.js |
| setInput | 6039 | 12 | — | 0100-giac-1.js |
| hasAns | 6057 | 1 | — | 0110-giac-2.js |
| ansResolved | 6058 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6079 | 7 | — | 0110-giac-2.js |
| announce | 6111 | 7 | — | 0110-giac-2.js |
| formBoxes | 6144 | 1 | — | 0110-giac-2.js |
| cfRow | 6146 | 1 | — | 0110-giac-2.js |
| cfCol | 6147 | 1 | — | 0110-giac-2.js |
| cfOp | 6148 | 1 | — | 0110-giac-2.js |
| cfBig | 6149 | 1 | — | 0110-giac-2.js |
| cfT | 6150 | 1 | — | 0110-giac-2.js |
| cfLbl | 6151 | 1 | — | 0110-giac-2.js |
| textWidth | 6251 | 1 | — | 0110-giac-2.js |
| cfTeX | 6253 | 1 | — | 0110-giac-2.js |
| renderTeX | 6254 | 4 | — | 0110-giac-2.js |
| scanBox | 6262 | 11 | — | 0110-giac-2.js |
| boxText | 6274 | 5 | — | 0110-giac-2.js |
| asUnknown | 6282 | 5 | — | 0110-giac-2.js |
| formUnknown | 6290 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6292 | 9 | — | 0110-giac-2.js |
| formVar | 6302 | 5 | — | 0110-giac-2.js |
| formValue | 6307 | 10 | — | 0110-giac-2.js |
| eqNames | 6318 | 4 | — | 0110-giac-2.js |
| countEq | 6322 | 1 | — | 0110-giac-2.js |
| formProblems | 6324 | 36 | — | 0110-giac-2.js |
| formMissing | 6361 | 9 | — | 0110-giac-2.js |
| openForm | 6371 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6494 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6556 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6580 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6630 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6634 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6669 | 7 | — | 0110-giac-2.js |
| showCellPos | 6676 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6681 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6710 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6720 | 1 | — | 0110-giac-2.js |
| buildEquations | 6721 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6755 | 2 | — | 0110-giac-2.js |
| removeEquation | 6757 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6768 | 6 | — | 0110-giac-2.js |
| eqSide | 6775 | 5 | — | 0110-giac-2.js |
| solveExpr | 6780 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6794 | 4 | — | 0110-giac-2.js |
| closeForm | 6798 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6810 | 4 | — | 0110-giac-2.js |
| focusBox | 6817 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6826 | 11 | — | 0110-giac-2.js |
| formEnter | 6840 | 17 | — | 0110-giac-2.js |
| formChanged | 6857 | 68 | — | 0110-giac-2.js |
| revealResult | 6929 | 14 | — | 0110-giac-2.js |
| formInsert | 6944 | 17 | — | 0110-giac-2.js |
| formCalculate | 6961 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6994 | 8 | — | 0110-giac-2.js |
| formRestore | 7002 | 8 | — | 0110-giac-2.js |
| formRemember | 7011 | 19 | — | 0110-giac-2.js |
| keepDraft | 7033 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7038 | 5 | — | 0110-giac-2.js |
| formStep | 7044 | 14 | — | 0110-giac-2.js |
| formClear | 7058 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7069 | 23 | — | 0110-giac-2.js |
| matrixCells | 7093 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7103 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7116 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7133 | 11 | — | 0110-giac-2.js |
| pasteValue | 7146 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7154 | 10 | — | 0110-giac-2.js |
| pastedValues | 7165 | 12 | — | 0110-giac-2.js |
| pasteText | 7179 | 6 | — | 0110-giac-2.js |
| clipApi | 7188 | 1 | — | 0110-giac-2.js |
| clipShow | 7191 | 4 | — | 0110-giac-2.js |
| clipLook | 7195 | 8 | — | 0110-giac-2.js |
| clipPaste | 7203 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7216 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7283 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7292 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7321 | 27 | — | 0110-giac-2.js |
| parseBlock | 7348 | 17 | — | 0110-giac-2.js |
| formPaste | 7365 | 42 | — | 0110-giac-2.js |
| splitTop | 7409 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7420 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7463 | 9 | — | 0110-giac-2.js |
| hasX | 7478 | 1 | — | 0110-giac-2.js |
| r6 | 7479 | 1 | — | 0110-giac-2.js |
| eqVars | 7480 | 4 | — | 0110-giac-2.js |
| formGraphable | 7484 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7504 | 12 | — | 0110-giac-2.js |
| around | 7516 | 1 | — | 0110-giac-2.js |
| pairText | 7517 | 1 | — | 0110-giac-2.js |
| formGraph | 7518 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7602 | 11 | — | 0120-giac-3.js |
| plotSystem | 7614 | 15 | — | 0120-giac-3.js |
| matrixRows | 7640 | 15 | — | 0120-giac-3.js |
| graphRoute | 7655 | 39 | — | 0120-giac-3.js |
| graphOf | 7694 | 23 | — | 0120-giac-3.js |
| graphLabel | 7718 | 2 | — | 0120-giac-3.js |
| plottable | 7725 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7734 | 1 | — | 0120-giac-3.js |
| beforeClose | 7736 | 4 | — | 0120-giac-3.js |
| selectBox | 7742 | 17 | — | 0120-giac-3.js |
| firstPart | 7761 | 1 | — | 0120-giac-3.js |
| referenceParts | 7775 | 1 | — | 0120-giac-3.js |
| referenceText | 7776 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7777 | 1 | — | 0120-giac-3.js |
| lineRefs | 7779 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7780 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7807 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7828 | 22 | — | 0120-giac-3.js |
| putAns | 7854 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7865 | 1 | — | 0120-giac-3.js |
| isOwnName | 7876 | 1 | — | 0120-giac-3.js |
| ansApart | 7877 | 1 | — | 0120-giac-3.js |
| ansFixed | 7878 | 12 | — | 0120-giac-3.js |
| ansNot | 7890 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7904 | 1 | — | 0120-giac-3.js |
| hasConstant | 7937 | 4 | — | 0120-giac-3.js |
| rowValue | 7942 | 9 | — | 0120-giac-3.js |
| insertText | 7954 | 1 | — | 0120-giac-3.js |
| wrapValue | 7955 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7958 | 7 | — | 0120-giac-3.js |
| roundHowText | 7966 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7972 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7978 | 1 | — | 0120-giac-3.js |
| sureZeros | 7983 | 5 | — | 0120-giac-3.js |
| farFrom | 7989 | 8 | — | 0120-giac-3.js |
| halfUlp | 7998 | 1 | — | 0120-giac-3.js |
| keptValue | 8006 | 9 | — | 0120-giac-3.js |
| applyUnc | 8017 | 1 | — | 0120-giac-3.js |
| settlePM | 8022 | 1 | — | 0120-giac-3.js |
| settleUnc | 8027 | 23 | — | 0120-giac-3.js |
| pmRight | 8067 | 1 | — | 0120-giac-3.js |
| lossKind | 8068 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8083 | 1 | — | 0120-giac-3.js |
| lossFound | 8087 | 18 | — | 0120-giac-3.js |
| settleLoss | 8107 | 35 | — | 0120-giac-3.js |
| lossPreview | 8144 | 6 | — | 0120-giac-3.js |
| decParts | 8152 | 1 | — | 0120-giac-3.js |
| sigDigits | 8154 | 1 | — | 0120-giac-3.js |
| roundSig | 8156 | 1 | — | 0120-giac-3.js |
| decAgree | 8158 | 1 | — | 0120-giac-3.js |
| curPrecision | 8160 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8164 | 1 | — | 0120-giac-3.js |
| ansBack | 8180 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8198 | 1 | — | 0120-giac-3.js |
| bigGet | 8204 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8207 | 1 | — | 0120-giac-3.js |
| bigTried | 8208 | 1 | — | 0120-giac-3.js |
| hpGet | 8209 | 1 | — | 0120-giac-3.js |
| selUnc | 8213 | 5 | — | 0120-giac-3.js |
| lineUsable | 8219 | 1 | — | 0120-giac-3.js |
| refApprox | 8221 | 7 | — | 0120-giac-3.js |
| refineRefs | 8232 | 36 | — | 0120-giac-3.js |
| askExact | 8274 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8282 | 10 | — | 0120-giac-3.js |
| knowSure | 8294 | 26 | — | 0120-giac-3.js |
| sureRefs | 8321 | 6 | — | 0120-giac-3.js |
| lineAgain | 8332 | 1 | — | 0120-giac-3.js |
| ungrouped | 8333 | 1 | — | 0120-giac-3.js |
| bigExact | 8334 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8375 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8387 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8393 | 4 | — | 0120-giac-3.js |
| insertResult | 8398 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8436 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8445 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8447 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8453 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8454 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8462 | 1 | — | 0120-giac-3.js |
| renderHistory | 8470 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8509 | 4 | — | 0120-giac-3.js |
| drawOlder | 8513 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8528 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8532 | 12 | — | 0120-giac-3.js |
| historyItem | 8545 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8608 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8634 | 16 | — | 0120-giac-3.js |
| oneItems | 8657 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8658 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8659 | 11 | — | 0120-giac-3.js |
| oneLines | 8670 | 14 | — | 0120-giac-3.js |
| edgeFade | 8686 | 6 | — | 0120-giac-3.js |
| fadeSel | 8696 | 1 | — | 0120-giac-3.js |
| fadesIn | 8697 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8710 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8722 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8753 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8805 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8806 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8814 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8849 | 1 | — | 0120-giac-3.js |
| historyMenu | 8850 | 93 | — | 0120-giac-3.js |
| functionOfX | 8946 | 8 | — | 0120-giac-3.js |
| outerParens | 8955 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8974 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9033 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9043 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9053 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9066 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9070 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9082 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9084 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9097 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9100 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9120 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9126 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9127 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9134 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9164 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9165 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9169 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9187 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9305 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9352 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9543 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9605 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9640 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9661 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10775 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10789 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10792 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10798 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10799 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10816 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10820 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10821 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10833 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10843 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10905 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10945 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11077 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11119 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11126 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11127 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11139 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11140 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11141 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11142 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11148 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11174 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11185 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11199 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11265 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11307 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11316 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11325 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11334 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11344 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11360 | 8 | — | 0150-a-line-of-the.js |
| revealCaret | 11369 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11385 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11390 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11402 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11403 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11405 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11408 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11414 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11427 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11428 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11430 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11437 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11455 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11466 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11471 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11485 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11501 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11508 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11516 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11517 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11566 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11568 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11612 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11630 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11638 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11659 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11660 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11673 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11689 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11723 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11737 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11744 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11745 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11757 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11762 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11922 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11932 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11950 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11959 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11980 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11986 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12007 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12013 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12023 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12038 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12070 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12075 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12114 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12144 | 4 | — | 0150-a-line-of-the.js |
| layers | 12148 | 17 | — | 0150-a-line-of-the.js |
| panel | 12167 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12212 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12287 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12295 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12312 | 50 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12369 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12374 | 14 | — | 0160-examples.js |
| runStarter | 12388 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12398 | 1 | — | 0160-examples.js |
| useExample | 12540 | 5 | — | 0160-examples.js |
| openExamples | 12545 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12579 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12619 | 7 | — | 0170-catalogs.js |
| catName | 12663 | 1 | — | 0170-catalogs.js |
| openCatalog | 12816 | 68 | — | 0170-catalogs.js |
| localName | 12889 | 8 | — | 0170-catalogs.js |
| catalogRow | 12897 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 12937 | 6 | — | 0170-catalogs.js |
| argSep | 12945 | 1 | — | 0170-catalogs.js |
| syntaxText | 12946 | 9 | — | 0170-catalogs.js |
| functionTemplate | 12957 | 4 | — | 0170-catalogs.js |
| useItem | 12961 | 5 | — | 0170-catalogs.js |
| unitText | 13003 | 5 | — | 0170-catalogs.js |
| loadSugData | 13008 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13015 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13043 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13059 | 15 | — | 0170-catalogs.js |
| unitsIn | 13076 | 14 | — | 0170-catalogs.js |
| unitNote | 13090 | 1 | — | 0170-catalogs.js |
| conversionChips | 13129 | 13 | — | 0170-catalogs.js |
| nameChips | 13144 | 40 | — | 0170-catalogs.js |
| unitCategory | 13185 | 4 | — | 0170-catalogs.js |
| showSuggest | 13189 | 11 | — | 0170-catalogs.js |
| applySuggest | 13201 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13228 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13270 | 62 | — | 0170-catalogs.js |
| argContext | 13338 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13356 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13393 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13425 | 1 | — | 0180-plot.js |
| topParts | 13427 | 12 | — | 0180-plot.js |
| topEquals | 13440 | 9 | — | 0180-plot.js |
| polarText | 13450 | 1 | — | 0180-plot.js |
| lineItems | 13452 | 28 | — | 0180-plot.js |
| equal2dKey | 13484 | 1 | — | 0180-plot.js |
| equal2dFor | 13485 | 9 | — | 0180-plot.js |
| plotItems | 13494 | 7 | — | 0180-plot.js |
| itemDefines | 13504 | 1 | — | 0180-plot.js |
| boxKind | 13519 | 1 | — | 0180-plot.js |
| tRange | 13521 | 1 | — | 0180-plot.js |
| sampleCurve | 13523 | 28 | — | 0180-plot.js |
| marchCells | 13553 | 48 | — | 0180-plot.js |
| gridAxis | 13601 | 1 | — | 0180-plot.js |
| computeImplicit | 13603 | 50 | — | 0180-plot.js |
| implicitWindow | 13654 | 8 | — | 0180-plot.js |
| shownExpr | 13665 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13677 | 1 | — | 0190-sliders.js |
| fkLetters | 13680 | 4 | — | 0190-sliders.js |
| sliderLetters | 13684 | 10 | — | 0190-sliders.js |
| withSliders | 13695 | 4 | — | 0190-sliders.js |
| sliderOf | 13702 | 9 | — | 0190-sliders.js |
| sliderSet | 13711 | 5 | — | 0190-sliders.js |
| sliderValues | 13716 | 5 | — | 0190-sliders.js |
| sliderShown | 13721 | 1 | — | 0190-sliders.js |
| sliderBox | 13724 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13852 | 22 | — | 0190-sliders.js |
| sliderGif | 13876 | 39 | — | 0190-sliders.js |
| frameWithBand | 13916 | 12 | — | 0190-sliders.js |
| closedCurve | 13930 | 6 | — | 0190-sliders.js |
| selfCrossings | 13942 | 35 | — | 0190-sliders.js |
| crossesItself | 13977 | 38 | — | 0190-sliders.js |
| polarCover | 14024 | 40 | — | 0190-sliders.js |
| overlapShare | 14064 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14104 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14135 | 1 | — | 0190-sliders.js |
| curveValue | 14136 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14154 | 23 | — | 0190-sliders.js |
| computeCurves | 14177 | 12 | — | 0190-sliders.js |
| curvesBox | 14190 | 8 | — | 0190-sliders.js |
| drawCurves | 14198 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14218 | 10 | — | 0190-sliders.js |
| openPlot | 14228 | 212 | — | 0190-sliders.js |
| openPlotWith | 14448 | 30 | — | 0190-sliders.js |
| askEngine | 14483 | 4 | — | 0190-sliders.js |
| askNumber | 14492 | 4 | — | 0190-sliders.js |
| askText | 14498 | 1 | — | 0190-sliders.js |
| withoutC | 14502 | 8 | — | 0190-sliders.js |
| applyPending | 14511 | 45 | — | 0190-sliders.js |
| compute | 14556 | 98 | — | 0190-sliders.js |
| autoView | 14654 | 50 | — | 0190-sliders.js |
| ctlRoom | 14705 | 4 | — | 0190-sliders.js |
| withoutRoom | 14710 | 5 | — | 0190-sliders.js |
| gifRoom | 14716 | 5 | — | 0190-sliders.js |
| niceStep | 14721 | 6 | — | 0190-sliders.js |
| fmt | 14728 | 7 | — | 0190-sliders.js |
| gridValues | 14737 | 8 | — | 0190-sliders.js |
| viewOk | 14746 | 4 | — | 0190-sliders.js |
| draw | 14750 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14861 | 27 | — | 0190-sliders.js |
| shortValue | 14890 | 10 | — | 0190-sliders.js |
| zoom | 14900 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14931 | 134 | — | 0190-sliders.js |
| showPoint | 15065 | 22 | — | 0190-sliders.js |
| setItems | 15088 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15120 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15168 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15169 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15174 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15190 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15194 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15195 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15210 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15239 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15249 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15270 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15322 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15326 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15327 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15329 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15333 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15344 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15355 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15365 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15391 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15407 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15428 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15435 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15442 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15461 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15479 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15481 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15494 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15521 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15523 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15528 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15541 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15549 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15551 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15571 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15594 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15600 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15607 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15626 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15657 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15669 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15682 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15684 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15689 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15695 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15696 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15698 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15699 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15706 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15717 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15745 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15813 | 62 | — | 0230-area.js |
| syncAreaBox | 15876 | 8 | — | 0230-area.js |
| setAreaOpen | 15886 | 11 | — | 0230-area.js |
| revToggled | 15899 | 11 | — | 0230-area.js |
| revFailed | 15918 | 6 | — | 0230-area.js |
| revLit | 15924 | 1 | — | 0230-area.js |
| revTo3d | 15925 | 25 | — | 0230-area.js |
| revHint | 15952 | 13 | — | 0230-area.js |
| revReady | 15967 | 7 | — | 0230-area.js |
| buildShapes | 15978 | 27 | — | 0230-area.js |
| buildShapes2d | 16005 | 1 | — | 0230-area.js |
| drawShape2d | 16008 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16020 | 23 | — | 0230-area.js |
| areaG | 16043 | 1 | — | 0230-area.js |
| areaTyped | 16047 | 1 | — | 0230-area.js |
| areaPairChanged | 16048 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16120 | 16 | — | 0230-area.js |
| findCrossings | 16140 | 35 | — | 0230-area.js |
| crossingsOver | 16178 | 12 | — | 0230-area.js |
| niceNumber | 16192 | 14 | — | 0230-area.js |
| short | 16206 | 1 | — | 0230-area.js |
| splitRoots | 16208 | 8 | — | 0230-area.js |
| computeArea | 16219 | 11 | — | 0230-area.js |
| areaNotDrawn | 16231 | 10 | — | 0230-area.js |
| areaKey | 16242 | 4 | — | 0230-area.js |
| showAreaMode | 16246 | 7 | — | 0230-area.js |
| setAreaMode | 16253 | 11 | — | 0230-area.js |
| revealArea | 16265 | 9 | — | 0230-area.js |
| computeAreaOnly | 16275 | 75 | — | 0230-area.js |
| seriesY | 16352 | 11 | — | 0230-area.js |
| drawArea | 16363 | 88 | — | 0230-area.js |
| fmtK | 16452 | 5 | — | 0230-area.js |
| revState | 16458 | 4 | — | 0230-area.js |
| revUndoable | 16462 | 12 | — | 0230-area.js |
| revRestore | 16474 | 7 | — | 0230-area.js |
| revOpen | 16482 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16501 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16502 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16504 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16509 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16521 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16524 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16539 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16573 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16580 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16588 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16609 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16619 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16623 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16678 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16680 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16818 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16845 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16928 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17074 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17106 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17119 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17135 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17136 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17138 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17150 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17163 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17170 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17174 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17185 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17391 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17408 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17573 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17591 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17594 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17618 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17638 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17645 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17670 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17683 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17749 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17862 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17897 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17910 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17940 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17962 | 1 | — | 0260-volume.js |
| shapeTo3d | 17964 | 7 | — | 0260-volume.js |
| buildVolume3d | 17971 | 143 | — | 0260-volume.js |
| volumeAuto | 18116 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18128 | 6 | — | 0260-volume.js |
| drawSphere | 18136 | 26 | — | 0260-volume.js |
| clearVolume | 18163 | 8 | — | 0260-volume.js |
| setVolumeShade | 18173 | 15 | — | 0260-volume.js |
| solidNow | 18196 | 7 | — | 0260-volume.js |
| showSolidValues | 18203 | 17 | — | 0260-volume.js |
| solidRefresh | 18221 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18226 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18233 | 30 | — | 0260-volume.js |
| volumeSetup | 18264 | 10 | — | 0260-volume.js |
| realRegion | 18284 | 10 | — | 0260-volume.js |
| findRealRegion | 18294 | 58 | — | 0260-volume.js |
| signChanges | 18353 | 9 | — | 0260-volume.js |
| polar | 18362 | 1 | — | 0260-volume.js |
| regionExpr | 18365 | 6 | — | 0260-volume.js |
| regionNumeric | 18373 | 10 | — | 0260-volume.js |
| regionDigits | 18384 | 1 | — | 0260-volume.js |
| regionExact | 18390 | 1 | — | 0260-volume.js |
| regionIntegral | 18393 | 9 | — | 0260-volume.js |
| aboutValue | 18403 | 1 | — | 0260-volume.js |
| computeVolume | 18406 | 32 | — | 0260-volume.js |
| encOffer | 18441 | 9 | — | 0260-volume.js |
| computeSurface | 18452 | 64 | — | 0260-volume.js |
| encD | 18539 | 1 | — | 0260-volume.js |
| encGrid | 18541 | 5 | — | 0260-volume.js |
| encParts | 18547 | 22 | — | 0260-volume.js |
| encEdge | 18571 | 14 | — | 0260-volume.js |
| nearSimples | 18586 | 12 | — | 0260-volume.js |
| nearSimple | 18598 | 1 | — | 0260-volume.js |
| shiftSq | 18600 | 1 | — | 0260-volume.js |
| encValues | 18602 | 1 | — | 0260-volume.js |
| encRound | 18604 | 39 | — | 0260-volume.js |
| encRect | 18645 | 33 | — | 0260-volume.js |
| encSum | 18680 | 28 | — | 0260-volume.js |
| encNumeric | 18710 | 6 | — | 0260-volume.js |
| encText | 18717 | 12 | — | 0260-volume.js |
| encExpr | 18731 | 13 | — | 0260-volume.js |
| encIntegral | 18746 | 20 | — | 0260-volume.js |
| encRegion | 18769 | 34 | — | 0260-volume.js |
| computeEnclosed | 18804 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18894 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18895 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18908 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18920 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18941 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18943 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19043 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19116 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19133 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19133 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19135 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19142 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19157 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19165 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19171 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19205 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19215 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19227 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19311 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19317 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19326 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19405 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19407 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19416 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19441 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19472 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19538 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19558 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19571 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19582 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19583 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19589 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19647 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19648 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19648 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19649 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19650 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19651 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19652 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19689 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19703 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19704 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19710 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19734 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19743 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19778 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19785 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19788 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19795 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19813 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19819 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19845 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19852 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19857 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19858 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20046 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20059 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20109 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20117 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20133 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20167 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20185 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20186 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20193 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20199 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20211 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20216 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20231 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20250 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20271 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20321 | 10 | — | 0290-3d-plot-1.js |
| labText | 20332 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20335 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20336 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20347 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20362 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20367 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20386 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20401 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20430 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20432 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20434 | 1 | — | 0290-3d-plot-1.js |
| digits | 20436 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20446 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20450 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20457 | 29 | — | 0290-3d-plot-1.js |
| digText | 20487 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20496 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20498 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20500 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20504 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20516 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20596 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20605 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20621 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20628 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20801 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20828 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20857 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20878 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20890 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20903 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20916 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20974 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20977 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21006 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21084 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21115 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21156 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21201 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21208 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21214 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21223 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21228 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21234 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21235 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21236 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21240 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21241 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21242 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21250 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21302 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21326 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21383 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21413 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21446 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21470 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21477 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21536 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21543 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21754 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21773 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21816 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21819 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21820 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21822 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21826 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21832 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21947 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21996 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22016 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22151 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22164 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22221 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22342 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22507 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22550 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22751 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22772 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22774 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22785 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22804 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22835 | 1 | — | 0310-3d-plot-3.js |
| pp | 22837 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22840 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22847 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22857 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22864 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22902 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22942 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22950 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22957 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22987 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22989 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22996 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23013 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23027 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23102 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23217 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23287 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23316 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23369 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23394 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23453 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23465 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23717 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23721 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24508 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24521 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24542 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24573 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24793 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24794 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24796 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24805 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24806 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24808 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24811 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24812 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24818 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24829 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24830 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24843 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24876 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24890 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24910 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24933 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24957 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 24977 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24994 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 24999 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25005 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25019 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25020 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25037 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25063 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25074 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25098 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25111 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25137 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25677 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25683 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25685 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25704 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25762 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25766 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25772 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25780 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25792 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 25994 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26056 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26059 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26062 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26063 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26064 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26090 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26097 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26109 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26118 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26138 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26161 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26167 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26171 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26190 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26228 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26272 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26306 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26308 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26309 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26315 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26317 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26329 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26342 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26354 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26365 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26384 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26397 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26419 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26426 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26438 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26443 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26488 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26516 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26531 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26579 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26799 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26824 | 14 | — | 0380-user-definitions.js |
| noteNames | 26839 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26858 | 8 | — | 0380-user-definitions.js |
| noArgument | 26867 | 1 | — | 0380-user-definitions.js |
| savedForm | 26869 | 5 | — | 0380-user-definitions.js |
| defineAgain | 26874 | 30 | — | 0380-user-definitions.js |
| renameDef | 26908 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26919 | 5 | — | 0380-user-definitions.js |
| defsNow | 26925 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26931 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26947 | 1 | — | 0380-user-definitions.js |
| openDefs | 26948 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27103 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27111 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27130 | 9 | — | 0390-exchange-rates.js |
| openRates | 27150 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27185 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27195 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27196 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27205 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27216 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27226 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27270 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27291 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27303 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27316 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27329 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27330 | 28 | — | 0400-history-search-selection.js |
| selKey | 27363 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27364 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27388 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27413 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27421 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27450 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27458 | 12 | — | 0400-history-search-selection.js |
| selMore | 27470 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27543 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27548 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27560 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27561 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27577 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27586 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27612 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27638 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27652 | 7 | — | 0410-memory-keys.js |
| showMemory | 27659 | 10 | — | 0410-memory-keys.js |
| memOp | 27675 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27693 | 3 | — | 0410-memory-keys.js |
| memAdd | 27698 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27767 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 27784 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27789 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27806 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27816 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27822 | 5 | — | 0420-what-is-new.js |
| closeNews | 27829 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27830 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27886 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27909 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27910 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27913 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27924 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27926 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27955 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27965 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27970 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27979 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28029 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28031 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28047 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28056 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28065 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28083 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28105 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28123 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28132 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28149 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28152 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28158 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28167 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28177 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28188 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28213 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28217 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28224 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28245 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28246 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28260 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28266 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28272 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28287 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28391 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28398 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28426 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28432 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28441 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28448 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28455 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28457 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28463 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28468 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28473 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28474 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28475 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28484 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28489 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28500 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28507 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28531 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28534 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28551 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28582 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28589 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28592 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28595 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28599 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28610 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28629 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28848 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28866 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28868 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28876 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28879 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28888 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28895 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28902 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28930 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28931 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28935 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28947 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28961 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29023 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29056 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29144 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29157 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29194 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29196 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29198 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29201 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29208 | 1 | — | 0440-everyday-calculations.js |
| grown | 29211 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29213 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29292 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29294 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29333 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29340 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29342 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29343 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29345 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29345 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29347 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29349 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29352 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29356 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29356 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29358 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29359 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29360 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29362 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29364 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29377 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29381 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29382 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29386 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29445 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29455 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29465 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29563 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29637 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29686 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29763 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29803 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29809 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29867 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29874 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29876 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29896 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29897 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29898 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29900 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29903 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29904 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29950 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29965 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29969 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29975 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29981 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelAsk | 30030 | 4 | — | 0450-conversion.js |
| fuelTo | 30034 | 1 | — | 0450-conversion.js |
| fuelFrom | 30035 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30038 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30057 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30059 | 5 | — | 0460-statistics-1.js |
| statNum | 30065 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30080 | 5 | — | 0460-statistics-1.js |
| statVal | 30089 | 4 | — | 0460-statistics-1.js |
| statPlain | 30101 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30112 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30124 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30136 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30149 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30156 | 4 | — | 0460-statistics-1.js |
| statMedian | 30166 | 1 | — | 0460-statistics-1.js |
| statSum | 30170 | 5 | — | 0460-statistics-1.js |
| statOne | 30176 | 17 | — | 0460-statistics-1.js |
| allSame | 30196 | 1 | — | 0460-statistics-1.js |
| statLine | 30199 | 17 | — | 0460-statistics-1.js |
| statR2 | 30218 | 10 | — | 0460-statistics-1.js |
| statModels | 30229 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30346 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30360 | 1 | — | 0460-statistics-1.js |
| notePut | 30361 | 1 | — | 0460-statistics-1.js |
| noteSum | 30362 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30363 | 21 | — | 0460-statistics-1.js |
| slipKey | 30412 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30414 | 155 | — | 0460-statistics-1.js |
| importDecode | 30584 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30601 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30622 | 7 | — | 0460-statistics-1.js |
| importParse | 30630 | 33 | — | 0460-statistics-1.js |
| importFailText | 30663 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30674 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30689 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30764 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30788 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30794 | 2 | — | 0460-statistics-1.js |
| noteWord | 30798 | 1 | — | 0460-statistics-1.js |
| noteUses | 30800 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30814 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31492 | 9 | — | 0460-statistics-1.js |
| DISTS | 31502 | 7 | — | 0460-statistics-1.js |
| distCheck | 31511 | 7 | — | 0460-statistics-1.js |
| distPdf | 31519 | 14 | — | 0460-statistics-1.js |
| distMoments | 31554 | 7 | — | 0470-statistics-2.js |
| distRange | 31561 | 8 | — | 0470-statistics-2.js |
| distExpr | 31575 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31592 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31635 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31663 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31679 | 8 | — | 0470-statistics-2.js |
| tickNum | 31687 | 1 | — | 0470-statistics-2.js |
| binStep | 31691 | 10 | — | 0470-statistics-2.js |
| statPoly | 31702 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31723 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31725 | 1 | — | 0470-statistics-2.js |
| statsNow | 31731 | 1 | — | 0470-statistics-2.js |
| statsWith | 31738 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31750 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31773 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31787 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32529 | 5 | — | 0470-statistics-2.js |
| convertPane | 32536 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32543 | 230 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32979 | 1 | — | 0480-tools-1.js |
| toolMatches | 32980 | 6 | — | 0480-tools-1.js |
| toolTexts | 32991 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33004 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33013 | 4 | — | 0480-tools-1.js |
| toolMoment | 33022 | 1 | — | 0480-tools-1.js |
| toolCopy | 33023 | 1 | — | 0480-tools-1.js |
| toolKeep | 33024 | 1 | — | 0480-tools-1.js |
| toolMemo | 33026 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33027 | 1 | — | 0480-tools-1.js |
| itApi | 33028 | 8 | — | 0480-tools-1.js |
| loadCAD | 33037 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33043 | 4 | — | 0480-tools-1.js |
| cadApi | 33047 | 12 | — | 0480-tools-1.js |
| openCAD | 33059 | 4 | — | 0480-tools-1.js |
| pickCad | 33065 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33090 | 8 | — | 0480-tools-1.js |
| cadArrived | 33098 | 26 | — | 0480-tools-1.js |
| loadAR | 33125 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33128 | 4 | — | 0480-tools-1.js |
| arApi | 33134 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33141 | 3 | — | 0480-tools-1.js |
| loadTech | 33147 | 4 | — | 0480-tools-1.js |
| jsonOf | 33151 | 1 | — | 0480-tools-1.js |
| techApi | 33152 | 23 | — | 0480-tools-1.js |
| openTech | 33175 | 3 | — | 0480-tools-1.js |
| openToolLine | 33179 | 1 | — | 0480-tools-1.js |
| itKindOf | 33184 | 15 | — | 0480-tools-1.js |
| itWork | 33199 | 4 | — | 0480-tools-1.js |
| itPreview | 33204 | 8 | — | 0480-tools-1.js |
| itCommit | 33213 | 11 | — | 0480-tools-1.js |
| updateItBand | 33227 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33243 | 3 | — | 0480-tools-1.js |
| useTool | 33246 | 11 | — | 0480-tools-1.js |
| toolRow | 33257 | 5 | — | 0480-tools-1.js |
| openTools | 33262 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33328 | 2 | — | 0480-tools-1.js |
| PV | 33331 | 23 | — | 0480-tools-1.js |
| PHYS | 33356 | 144 | — | 0480-tools-1.js |
| sigDigits | 33501 | 8 | — | 0480-tools-1.js |
| sigRound | 33511 | 13 | — | 0480-tools-1.js |
| unitShow | 33525 | 1 | — | 0480-tools-1.js |
| supNum | 33526 | 1 | — | 0480-tools-1.js |
| unitDim | 33529 | 8 | — | 0480-tools-1.js |
| closedExpr | 33540 | 1 | — | 0480-tools-1.js |
| physValue | 33541 | 16 | — | 0480-tools-1.js |
| physParse | 33558 | 6 | — | 0480-tools-1.js |
| physSolve | 33570 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 33617 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 33814 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33815 | 1 | — | 0480-tools-1.js |
| prRng | 33818 | 5 | — | 0480-tools-1.js |
| prGcd | 33823 | 1 | — | 0480-tools-1.js |
| prQ | 33824 | 1 | — | 0480-tools-1.js |
| prQtext | 33825 | 1 | — | 0480-tools-1.js |
| prPoly | 33828 | 9 | — | 0480-tools-1.js |
| prMake | 33838 | 75 | — | 0480-tools-1.js |
| prSteps | 33914 | 1 | — | 0480-tools-1.js |
| prAsk | 33915 | 6 | — | 0480-tools-1.js |
| prAnswer | 33922 | 8 | — | 0480-tools-1.js |
| prParts | 33931 | 7 | — | 0480-tools-1.js |
| prJudge | 33939 | 23 | — | 0480-tools-1.js |
| prHint | 33963 | 11 | — | 0480-tools-1.js |
| prRedo | 33974 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33975 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33976 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33980 | 2 | — | 0480-tools-1.js |
| prIsIT | 33982 | 1 | — | 0480-tools-1.js |
| prSub | 33983 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33984 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33985 | 76 | — | 0480-tools-1.js |
| prAskIT | 34061 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34087 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34099 | 18 | — | 0480-tools-1.js |
| prHintIT | 34118 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34146 | 32 | — | 0480-tools-1.js |
| itGoName | 34294 | 6 | — | 0490-tools-2.js |
| itGo | 34300 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34305 | 23 | — | 0490-tools-2.js |
| openITIndex | 34328 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34342 | 13 | — | 0490-tools-2.js |
| prPrint | 34355 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34365 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34475 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34559 | 1 | — | 0490-tools-2.js |
| cardOf | 34568 | 1 | — | 0490-tools-2.js |
| levelName | 34569 | 1 | — | 0490-tools-2.js |
| openLearn | 34570 | 30 | — | 0490-tools-2.js |
| cardGraph | 34601 | 37 | — | 0490-tools-2.js |
| cardExample | 34642 | 18 | — | 0490-tools-2.js |
| cardSection | 34660 | 1 | — | 0490-tools-2.js |
| symLearned | 34677 | 1 | — | 0490-tools-2.js |
| symDictInto | 34678 | 25 | — | 0490-tools-2.js |
| symExample | 34707 | 7 | — | 0490-tools-2.js |
| symSlider | 34715 | 28 | — | 0490-tools-2.js |
| openSymCard | 34744 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34771 | 33 | — | 0490-tools-2.js |
| openCard | 34805 | 34 | — | 0490-tools-2.js |
| autoArgs | 34840 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34841 | 27 | — | 0490-tools-2.js |
| keyWhere | 34872 | 8 | — | 0490-tools-2.js |
| howShown | 34880 | 1 | — | 0490-tools-2.js |
| howGo | 34881 | 1 | — | 0490-tools-2.js |
| howRow | 34882 | 9 | — | 0490-tools-2.js |
| cardForLine | 34892 | 24 | — | 0490-tools-2.js |
| cardKeys | 34917 | 1 | — | 0490-tools-2.js |
| cardHow | 34922 | 7 | — | 0490-tools-2.js |
| lsE | 34930 | 1 | — | 0490-tools-2.js |
| lsS | 34931 | 1 | — | 0490-tools-2.js |
| ownText | 34933 | 1 | — | 0490-tools-2.js |
| lessonFill | 34944 | 10 | — | 0490-tools-2.js |
| prHow | 34956 | 1 | — | 0490-tools-2.js |
| unitSheet | 34959 | 10 | — | 0490-tools-2.js |
| newestLine | 34972 | 1 | — | 0490-tools-2.js |
| openToolId | 34973 | 1 | — | 0490-tools-2.js |
| open3dTry | 34974 | 7 | — | 0490-tools-2.js |
| needLine | 34981 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34982 | 36 | — | 0490-tools-2.js |
| openAppCard | 35018 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35037 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35042 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35050 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35062 | 8 | — | 0500-lists.js |
| openLists | 35070 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35094 | 2 | — | 0510-result-actions.js |
| copyActs | 35096 | 1 | — | 0510-result-actions.js |
| valueSheet | 35097 | 6 | — | 0510-result-actions.js |
| resultSheet | 35111 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35124 | 7 | — | 0510-result-actions.js |
| keepResult | 35138 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35312 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35520 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35562 | 1 | — | 0520-settings.js |
| updateChips | 35563 | 12 | — | 0520-settings.js |
| fitBar | 35583 | 6 | — | 0520-settings.js |
| fitEntry | 35608 | 27 | — | 0520-settings.js |
| fieldInSight | 35637 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35647 | 10 | — | 0520-settings.js |
| precisionOther | 35658 | 6 | — | 0520-settings.js |
| cycle | 35664 | 7 | — | 0520-settings.js |
| quickNow | 35675 | 1 | — | 0520-settings.js |
| quickSheet | 35676 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35698 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35720 | 5 | — | 0530-about.js |
| shareApp | 35726 | 6 | — | 0530-about.js |
| sendFeedback | 35734 | 9 | — | 0530-about.js |
| openAbout | 35743 | 51 | — | 0530-about.js |
| loadLicenses | 35795 | 10 | — | 0530-about.js |
| openLicenses | 35805 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35834 | 1 | — | 0540-pro.js |
| proPrompt | 35840 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35877 | 5 | — | 0540-pro.js |
| openTerms | 35885 | 1 | — | 0540-pro.js |
| cautionLine | 35891 | 4 | — | 0540-pro.js |
| joinSentences | 35896 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35901 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35913 | 1 | — | 0540-pro.js |
| PRO_LINE | 35915 | 24 | — | 0540-pro.js |
| PRO_INFO | 35940 | 32 | — | 0540-pro.js |
| proFeatures | 35976 | 7 | — | 0540-pro.js |
| proIco | 36006 | 6 | — | 0540-pro.js |
| freeFeatures | 36013 | 6 | — | 0540-pro.js |
| openPro | 36019 | 7 | — | 0540-pro.js |
| proStrip | 36030 | 18 | — | 0540-pro.js |
| fillPro | 36048 | 78 | — | 0540-pro.js |
| buyPro | 36126 | 4 | — | 0540-pro.js |
| restorePro | 36130 | 5 | — | 0540-pro.js |
| proChanged | 36136 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36152 | 30 | — | 0550-export.js |
| plainNumber | 36187 | 4 | — | 0550-export.js |
| clearHistImport | 36199 | 4 | histImport | 0550-export.js |
| importHistory | 36203 | 6 | histImport | 0550-export.js |
| csvContext | 36224 | 6 | — | 0550-export.js |
| readContext | 36230 | 13 | — | 0550-export.js |
| mapSnapshot | 36243 | 1 | — | 0550-export.js |
| fitFormOk | 36248 | 1 | — | 0550-export.js |
| histArith | 36249 | 1 | — | 0550-export.js |
| histValueOk | 36250 | 1 | — | 0550-export.js |
| saysExact | 36253 | 1 | — | 0550-export.js |
| keptValueOk | 36254 | 1 | — | 0550-export.js |
| histDec | 36262 | 1 | — | 0550-export.js |
| histKindCell | 36270 | 1 | — | 0550-export.js |
| histValueCell | 36278 | 1 | — | 0550-export.js |
| histSolFits | 36281 | 9 | — | 0550-export.js |
| histValueFits | 36293 | 21 | — | 0550-export.js |
| histToolFromFile | 36318 | 15 | — | 0550-export.js |
| exprForm | 36337 | 1 | — | 0550-export.js |
| histKeyExpr | 36338 | 1 | — | 0550-export.js |
| histFromComma | 36340 | 7 | — | 0550-export.js |
| histFromFile | 36351 | 6 | — | 0550-export.js |
| histExprFromFile | 36360 | 4 | — | 0550-export.js |
| histMinute | 36366 | 1 | — | 0550-export.js |
| histFileSame | 36379 | 23 | — | 0550-export.js |
| histAnswerKey | 36405 | 6 | — | 0550-export.js |
| histSameLine | 36414 | 2 | — | 0550-export.js |
| renumberRead | 36420 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36435 | 6 | — | 0550-export.js |
| parseHistoryFile | 36442 | 94 | — | 0550-export.js |
| histCsvKey | 36561 | 1 | — | 0550-export.js |
| readHistoryFile | 36570 | 85 | histPinned | 0550-export.js |
| historyFileText | 36659 | 1 | — | 0550-export.js |
| exportHistory | 36662 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36693 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36698 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36706 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36716 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36722 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36731 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36749 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36779 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36802 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36809 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36846 | 7 | — | 0570-back-pause.js |
| resetKeys | 36857 | 5 | — | 0570-back-pause.js |
| resetSheet | 36862 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36887 | 12 | — | 0570-back-pause.js |
| undoReady | 36901 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36905 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36907 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36910 | 7 | — | 0570-back-pause.js |
| resetAll | 36917 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36947 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36956 | 23 | — | 0570-back-pause.js |
| defsOf | 36979 | 1 | — | 0570-back-pause.js |
| namesGone | 36981 | 10 | — | 0570-back-pause.js |
| putBackLater | 36994 | 7 | — | 0570-back-pause.js |
| lostSheet | 37003 | 10 | — | 0570-back-pause.js |
| resetUndo | 37013 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37074 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37083 | 4 | — | 0570-back-pause.js |
| plainObj | 37087 | 1 | — | 0570-back-pause.js |
| keptInner | 37089 | 1 | — | 0570-back-pause.js |
| nameOk | 37091 | 1 | — | 0570-back-pause.js |
| textOk | 37092 | 1 | — | 0570-back-pause.js |
| defVarOk | 37093 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37094 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37097 | 2 | — | 0570-back-pause.js |
| backupValue | 37100 | 57 | — | 0570-back-pause.js |
| backupCheck | 37160 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37209 | 4 | — | 0570-back-pause.js |
| utf8Size | 37234 | 10 | — | 0570-back-pause.js |
| megabytes | 37244 | 1 | — | 0570-back-pause.js |
| groupedInt | 37245 | 1 | — | 0570-back-pause.js |
| backupOver | 37247 | 35 | — | 0570-back-pause.js |
| backupData | 37283 | 24 | — | 0570-back-pause.js |
| backupExport | 37307 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37344 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37358 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37376 | 13 | — | 0570-back-pause.js |
| backupArrived | 37390 | 7 | — | 0570-back-pause.js |
| backupSheet | 37398 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37428 | 1 | — | 0570-back-pause.js |
| defineEach | 37430 | 13 | — | 0570-back-pause.js |
| backupApply | 37443 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37494 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37495 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37528 | 3 | — | 0580-boot.js |
| activeSkin | 37531 | 1 | — | 0580-boot.js |
| skinFace | 37533 | 6 | — | 0580-boot.js |
| openSettingAt | 37540 | 8 | — | 0580-boot.js |
| openThemes | 37549 | 5 | — | 0580-boot.js |
| closeSkinTip | 37559 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37560 | 21 | skinTip | 0580-boot.js |
| tellBars | 37584 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37594 | 7 | — | 0580-boot.js |
| addKeyHint | 37602 | 4 | — | 0580-boot.js |
| syncKeyHints | 37606 | 6 | — | 0580-boot.js |
| fitKeyHints | 37614 | 13 | — | 0580-boot.js |
| applyTheme | 37628 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37659 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 37684 | 19 | — | 0580-boot.js |
| chooseLanguage | 37706 | 5 | — | 0580-boot.js |
| langAutoLabel | 37712 | 5 | — | 0580-boot.js |
| langAutoNote | 37717 | 1 | — | 0580-boot.js |
| setLanguage | 37718 | 25 | — | 0580-boot.js |
| boot | 37767 | 29 | — | 0580-boot.js |
| startupMark | 37801 | 8 | — | 0580-boot.js |
| startEngine | 37809 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
