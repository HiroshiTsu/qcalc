# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,823、ページの関数の一番上の関数 1,702、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23731 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31771 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30802 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25147 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5485 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23475 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26589 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32527 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28628 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14238 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35272 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17195 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25802 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22560 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9363 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19868 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33579 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21553 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20638 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17418 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22352 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11773 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30402 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26958 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33328 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16938 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17981 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4926 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16690 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14941 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11941 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1818 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2813 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28862 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11104 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1825 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27139 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8480 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27268 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30675 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1822 | 55 | 2 | keepLine, releaseKept |
| histSel | 1800 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1827 | 8 | 2 | liveCell, liveCellOff |
| page | 2109 | 7 | 2 | setPage, settingsChanged |
| sugData | 12987 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1802 | 5 | 2 | memAdd, memOp |
| backupTip | 37451 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1800 | 4 | 2 | closeNews, showNews |
| fromBand | 1828 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5416 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5416 | 3 | 2 | commit, commitWork |
| skinTip | 37516 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1800 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1827 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1898 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1826 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5416 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12379 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12987 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36154 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3522 | 11 | 1 | startEngine |
| ansNos | 1658 | 10 | 1 | setAnsNos |
| PRO | 1204 | 6 | 1 | proChanged |
| keysFolded | 2362 | 6 | 1 | foldKeys |
| rpnKeys | 2273 | 5 | 1 | buildKeypad |
| dualKeys | 2318 | 5 | 1 | applyDualKeys |
| histTouching | 1841 | 4 | 1 | histTouchEnd |
| digitsSeen | 28054 | 4 | 1 | digitsMark |
| histReveal | 1831 | 3 | 1 | revealHistLine |
| pinch | 1958 | 3 | 1 | bindPinch |
| engineName | 35668 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1826 | 2 | 1 | showPreview |
| progEl | 2490 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3522 | 2 | 1 | exprChanged |
| busyTimer | 5416 | 2 | 1 | commitWork |
| flashTimer | 5778 | 2 | 1 | flashRecorded |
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
| setExpr | 2804 | 6 | — | 0080-elements-1.js |
| nfOpts | 2814 | 1 | — | 0080-elements-1.js |
| tgt | 2818 | 1 | — | 0080-elements-1.js |
| boxed | 2818 | 1 | — | 0080-elements-1.js |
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
| focusExpr | 3442 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3456 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3475 | 9 | — | 0090-elements-2.js |
| givenExpr | 3491 | 21 | — | 0090-elements-2.js |
| normalizeField | 3512 | 7 | — | 0090-elements-2.js |
| noteField | 3529 | 9 | — | 0090-elements-2.js |
| stepField | 3538 | 13 | — | 0090-elements-2.js |
| syncTyping | 3553 | 1 | — | 0090-elements-2.js |
| exprChanged | 3554 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3575 | 1 | — | 0090-elements-2.js |
| asRead | 3576 | 1 | — | 0090-elements-2.js |
| treeProblem | 3578 | 17 | — | 0090-elements-2.js |
| isOpen | 3596 | 1 | — | 0090-elements-2.js |
| updateMathView | 3600 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3633 | 9 | — | 0090-elements-2.js |
| mathMarks | 3645 | 9 | — | 0090-elements-2.js |
| naturalSource | 3658 | 8 | — | 0090-elements-2.js |
| revealAt | 3666 | 10 | — | 0090-elements-2.js |
| revealIn | 3677 | 5 | — | 0090-elements-2.js |
| inputNotes | 3714 | 75 | — | 0090-elements-2.js |
| withNotes | 3791 | 10 | — | 0090-elements-2.js |
| previewFor | 3803 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3828 | 9 | — | 0090-elements-2.js |
| previewRefs | 3840 | 9 | — | 0090-elements-2.js |
| runPreview | 3849 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3886 | 16 | — | 0090-elements-2.js |
| resultOf | 3904 | 1 | — | 0090-elements-2.js |
| shownText | 3905 | 6 | — | 0090-elements-2.js |
| displayResult | 3911 | 6 | — | 0090-elements-2.js |
| copyResultText | 3919 | 5 | — | 0090-elements-2.js |
| latexOf | 3927 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3961 | 20 | — | 0090-elements-2.js |
| ungroupText | 3983 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3989 | 4 | — | 0090-elements-2.js |
| resultText | 3993 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4004 | 40 | — | 0090-elements-2.js |
| supText | 4057 | 1 | — | 0090-elements-2.js |
| topApprox | 4059 | 13 | — | 0090-elements-2.js |
| resultLines | 4073 | 7 | — | 0090-elements-2.js |
| hasUnits | 4081 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4087 | 7 | — | 0090-elements-2.js |
| numberNodes | 4097 | 41 | — | 0090-elements-2.js |
| plainInto | 4139 | 14 | — | 0090-elements-2.js |
| groupText | 4159 | 14 | — | 0090-elements-2.js |
| mathWords | 4177 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4241 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4272 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4309 | 7 | — | 0090-elements-2.js |
| showResult | 4316 | 20 | — | 0090-elements-2.js |
| showReply | 4336 | 1 | — | 0090-elements-2.js |
| fitLines | 4339 | 33 | — | 0090-elements-2.js |
| isMathWord | 4375 | 1 | — | 0090-elements-2.js |
| mathResult | 4378 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4589 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4590 | 6 | — | 0090-elements-2.js |
| argName | 4676 | 8 | — | 0090-elements-2.js |
| argNames | 4684 | 1 | — | 0090-elements-2.js |
| kindText | 4685 | 7 | — | 0090-elements-2.js |
| localMessage | 4694 | 16 | — | 0090-elements-2.js |
| sayable | 4718 | 1 | — | 0090-elements-2.js |
| POLE | 4719 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4720 | 1 | — | 0090-elements-2.js |
| typedCall | 4722 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4726 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4737 | 1 | — | 0100-giac-1.js |
| casKind | 4741 | 4 | — | 0100-giac-1.js |
| lateReply | 4745 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4747 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4758 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4759 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4769 | 7 | — | 0100-giac-1.js |
| casHint | 4777 | 13 | — | 0100-giac-1.js |
| casLoad | 4793 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4797 | 9 | — | 0100-giac-1.js |
| casFailText | 4808 | 1 | — | 0100-giac-1.js |
| casPlain | 4815 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4816 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4821 | 6 | — | 0100-giac-1.js |
| casChecks | 4830 | 1 | — | 0100-giac-1.js |
| casSame | 4831 | 1 | — | 0100-giac-1.js |
| casClose | 4831 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4832 | 1 | — | 0100-giac-1.js |
| casCheck | 4832 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4839 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4869 | 21 | — | 0100-giac-1.js |
| casAngled | 4895 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4901 | 12 | — | 0100-giac-1.js |
| casSigned | 4916 | 9 | — | 0100-giac-1.js |
| casTry | 4926 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5072 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5095 | 64 | — | 0100-giac-1.js |
| whyNone | 5160 | 6 | — | 0100-giac-1.js |
| topArgs | 5167 | 10 | — | 0100-giac-1.js |
| orderNote | 5179 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5182 | 1 | — | 0100-giac-1.js |
| engineForm | 5183 | 1 | — | 0100-giac-1.js |
| exactAgain | 5194 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5205 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5243 | 15 | — | 0100-giac-1.js |
| quantityName | 5258 | 1 | — | 0100-giac-1.js |
| dimText | 5260 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5272 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5277 | 25 | — | 0100-giac-1.js |
| showPreview | 5310 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5322 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5323 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5324 | 36 | — | 0100-giac-1.js |
| inchHint | 5363 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5374 | 1 | — | 0100-giac-1.js |
| symbolNote | 5377 | 21 | — | 0100-giac-1.js |
| inchNote | 5398 | 10 | — | 0100-giac-1.js |
| cutMessage | 5409 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5430 | 1 | — | 0100-giac-1.js |
| fieldStep | 5431 | 1 | — | 0100-giac-1.js |
| later | 5432 | 1 | — | 0100-giac-1.js |
| waits | 5433 | 1 | — | 0100-giac-1.js |
| commit | 5453 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5472 | 7 | — | 0100-giac-1.js |
| exactCame | 5482 | 3 | — | 0100-giac-1.js |
| commitWork | 5485 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5770 | 1 | — | 0100-giac-1.js |
| keptStale | 5771 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5775 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5779 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5789 | 12 | — | 0100-giac-1.js |
| keepLine | 5801 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5842 | 20 | — | 0100-giac-1.js |
| releaseKept | 5864 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5896 | 1 | — | 0100-giac-1.js |
| keptCut | 5903 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5954 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5979 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6007 | 16 | — | 0100-giac-1.js |
| definitionMade | 6023 | 26 | — | 0100-giac-1.js |
| setInput | 6049 | 12 | — | 0100-giac-1.js |
| hasAns | 6067 | 1 | — | 0110-giac-2.js |
| ansResolved | 6068 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6089 | 7 | — | 0110-giac-2.js |
| announce | 6121 | 7 | — | 0110-giac-2.js |
| formBoxes | 6154 | 1 | — | 0110-giac-2.js |
| cfRow | 6156 | 1 | — | 0110-giac-2.js |
| cfCol | 6157 | 1 | — | 0110-giac-2.js |
| cfOp | 6158 | 1 | — | 0110-giac-2.js |
| cfBig | 6159 | 1 | — | 0110-giac-2.js |
| cfT | 6160 | 1 | — | 0110-giac-2.js |
| cfLbl | 6161 | 1 | — | 0110-giac-2.js |
| textWidth | 6261 | 1 | — | 0110-giac-2.js |
| cfTeX | 6263 | 1 | — | 0110-giac-2.js |
| renderTeX | 6264 | 4 | — | 0110-giac-2.js |
| scanBox | 6272 | 11 | — | 0110-giac-2.js |
| boxText | 6284 | 5 | — | 0110-giac-2.js |
| asUnknown | 6292 | 5 | — | 0110-giac-2.js |
| formUnknown | 6300 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6302 | 9 | — | 0110-giac-2.js |
| formVar | 6312 | 5 | — | 0110-giac-2.js |
| formValue | 6317 | 10 | — | 0110-giac-2.js |
| eqNames | 6328 | 4 | — | 0110-giac-2.js |
| countEq | 6332 | 1 | — | 0110-giac-2.js |
| formProblems | 6334 | 36 | — | 0110-giac-2.js |
| formMissing | 6371 | 9 | — | 0110-giac-2.js |
| openForm | 6381 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6504 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6566 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6590 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6640 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6644 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6679 | 7 | — | 0110-giac-2.js |
| showCellPos | 6686 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6691 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6720 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6730 | 1 | — | 0110-giac-2.js |
| buildEquations | 6731 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6765 | 2 | — | 0110-giac-2.js |
| removeEquation | 6767 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6778 | 6 | — | 0110-giac-2.js |
| eqSide | 6785 | 5 | — | 0110-giac-2.js |
| solveExpr | 6790 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6804 | 4 | — | 0110-giac-2.js |
| closeForm | 6808 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6820 | 4 | — | 0110-giac-2.js |
| focusBox | 6827 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6836 | 11 | — | 0110-giac-2.js |
| formEnter | 6850 | 17 | — | 0110-giac-2.js |
| formChanged | 6867 | 68 | — | 0110-giac-2.js |
| revealResult | 6939 | 14 | — | 0110-giac-2.js |
| formInsert | 6954 | 17 | — | 0110-giac-2.js |
| formCalculate | 6971 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7004 | 8 | — | 0110-giac-2.js |
| formRestore | 7012 | 8 | — | 0110-giac-2.js |
| formRemember | 7021 | 19 | — | 0110-giac-2.js |
| keepDraft | 7043 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7048 | 5 | — | 0110-giac-2.js |
| formStep | 7054 | 14 | — | 0110-giac-2.js |
| formClear | 7068 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7079 | 23 | — | 0110-giac-2.js |
| matrixCells | 7103 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7113 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7126 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7143 | 11 | — | 0110-giac-2.js |
| pasteValue | 7156 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7164 | 10 | — | 0110-giac-2.js |
| pastedValues | 7175 | 12 | — | 0110-giac-2.js |
| pasteText | 7189 | 6 | — | 0110-giac-2.js |
| clipApi | 7198 | 1 | — | 0110-giac-2.js |
| clipShow | 7201 | 4 | — | 0110-giac-2.js |
| clipLook | 7205 | 8 | — | 0110-giac-2.js |
| clipPaste | 7213 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7226 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7293 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7302 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7331 | 27 | — | 0110-giac-2.js |
| parseBlock | 7358 | 17 | — | 0110-giac-2.js |
| formPaste | 7375 | 42 | — | 0110-giac-2.js |
| splitTop | 7419 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7430 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7473 | 9 | — | 0110-giac-2.js |
| hasX | 7488 | 1 | — | 0110-giac-2.js |
| r6 | 7489 | 1 | — | 0110-giac-2.js |
| eqVars | 7490 | 4 | — | 0110-giac-2.js |
| formGraphable | 7494 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7514 | 12 | — | 0110-giac-2.js |
| around | 7526 | 1 | — | 0110-giac-2.js |
| pairText | 7527 | 1 | — | 0110-giac-2.js |
| formGraph | 7528 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7612 | 11 | — | 0120-giac-3.js |
| plotSystem | 7624 | 15 | — | 0120-giac-3.js |
| matrixRows | 7650 | 15 | — | 0120-giac-3.js |
| graphRoute | 7665 | 39 | — | 0120-giac-3.js |
| graphOf | 7704 | 23 | — | 0120-giac-3.js |
| graphLabel | 7728 | 2 | — | 0120-giac-3.js |
| plottable | 7735 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7744 | 1 | — | 0120-giac-3.js |
| beforeClose | 7746 | 4 | — | 0120-giac-3.js |
| selectBox | 7752 | 17 | — | 0120-giac-3.js |
| firstPart | 7771 | 1 | — | 0120-giac-3.js |
| referenceParts | 7785 | 1 | — | 0120-giac-3.js |
| referenceText | 7786 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7787 | 1 | — | 0120-giac-3.js |
| lineRefs | 7789 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7790 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7817 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7838 | 22 | — | 0120-giac-3.js |
| putAns | 7864 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7875 | 1 | — | 0120-giac-3.js |
| isOwnName | 7886 | 1 | — | 0120-giac-3.js |
| ansApart | 7887 | 1 | — | 0120-giac-3.js |
| ansFixed | 7888 | 12 | — | 0120-giac-3.js |
| ansNot | 7900 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7914 | 1 | — | 0120-giac-3.js |
| hasConstant | 7947 | 4 | — | 0120-giac-3.js |
| rowValue | 7952 | 9 | — | 0120-giac-3.js |
| insertText | 7964 | 1 | — | 0120-giac-3.js |
| wrapValue | 7965 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7968 | 7 | — | 0120-giac-3.js |
| roundHowText | 7976 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7982 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7988 | 1 | — | 0120-giac-3.js |
| sureZeros | 7993 | 5 | — | 0120-giac-3.js |
| farFrom | 7999 | 8 | — | 0120-giac-3.js |
| halfUlp | 8008 | 1 | — | 0120-giac-3.js |
| keptValue | 8016 | 9 | — | 0120-giac-3.js |
| applyUnc | 8027 | 1 | — | 0120-giac-3.js |
| settlePM | 8032 | 1 | — | 0120-giac-3.js |
| settleUnc | 8037 | 23 | — | 0120-giac-3.js |
| pmRight | 8077 | 1 | — | 0120-giac-3.js |
| lossKind | 8078 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8093 | 1 | — | 0120-giac-3.js |
| lossFound | 8097 | 18 | — | 0120-giac-3.js |
| settleLoss | 8117 | 35 | — | 0120-giac-3.js |
| lossPreview | 8154 | 6 | — | 0120-giac-3.js |
| decParts | 8162 | 1 | — | 0120-giac-3.js |
| sigDigits | 8164 | 1 | — | 0120-giac-3.js |
| roundSig | 8166 | 1 | — | 0120-giac-3.js |
| decAgree | 8168 | 1 | — | 0120-giac-3.js |
| curPrecision | 8170 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8174 | 1 | — | 0120-giac-3.js |
| ansBack | 8190 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8208 | 1 | — | 0120-giac-3.js |
| bigGet | 8214 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8217 | 1 | — | 0120-giac-3.js |
| bigTried | 8218 | 1 | — | 0120-giac-3.js |
| hpGet | 8219 | 1 | — | 0120-giac-3.js |
| selUnc | 8223 | 5 | — | 0120-giac-3.js |
| lineUsable | 8229 | 1 | — | 0120-giac-3.js |
| refApprox | 8231 | 7 | — | 0120-giac-3.js |
| refineRefs | 8242 | 36 | — | 0120-giac-3.js |
| askExact | 8284 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8292 | 10 | — | 0120-giac-3.js |
| knowSure | 8304 | 26 | — | 0120-giac-3.js |
| sureRefs | 8331 | 6 | — | 0120-giac-3.js |
| lineAgain | 8342 | 1 | — | 0120-giac-3.js |
| ungrouped | 8343 | 1 | — | 0120-giac-3.js |
| bigExact | 8344 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8385 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8397 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8403 | 4 | — | 0120-giac-3.js |
| insertResult | 8408 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8447 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8456 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8458 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8464 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8465 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8473 | 1 | — | 0120-giac-3.js |
| renderHistory | 8481 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8520 | 4 | — | 0120-giac-3.js |
| drawOlder | 8524 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8539 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8543 | 12 | — | 0120-giac-3.js |
| historyItem | 8556 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8619 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8645 | 16 | — | 0120-giac-3.js |
| oneItems | 8668 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8669 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8670 | 11 | — | 0120-giac-3.js |
| oneLines | 8681 | 14 | — | 0120-giac-3.js |
| edgeFade | 8697 | 6 | — | 0120-giac-3.js |
| fadeSel | 8707 | 1 | — | 0120-giac-3.js |
| fadesIn | 8708 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8721 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8733 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8764 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8816 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8817 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8825 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8860 | 1 | — | 0120-giac-3.js |
| historyMenu | 8861 | 93 | — | 0120-giac-3.js |
| functionOfX | 8957 | 8 | — | 0120-giac-3.js |
| outerParens | 8966 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8985 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9044 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9054 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9064 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9077 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9081 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9093 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9095 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9108 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9111 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9131 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9137 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9138 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9145 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9175 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9176 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9180 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9198 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9316 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9363 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9554 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9616 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9651 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9672 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10786 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10800 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10803 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10809 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10810 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10827 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10831 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10832 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10844 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10854 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10916 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10956 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11088 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11130 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11137 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11138 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11150 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11151 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11152 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11153 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11159 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11185 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11196 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11210 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11276 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11318 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11327 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11336 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11345 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11355 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11371 | 8 | — | 0150-a-line-of-the.js |
| revealCaret | 11380 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11396 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11401 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11413 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11414 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11416 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11419 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11425 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11438 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11439 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11441 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11448 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11466 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11477 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11482 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11496 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11512 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11519 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11527 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11528 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11577 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11579 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11623 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11641 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11649 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11670 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11671 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11684 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11700 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11734 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11748 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11755 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11756 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11768 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11773 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11933 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11943 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11961 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11970 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11991 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11997 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12018 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12024 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12034 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12049 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12081 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12086 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12125 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12155 | 4 | — | 0150-a-line-of-the.js |
| layers | 12159 | 17 | — | 0150-a-line-of-the.js |
| panel | 12178 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12223 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12298 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12306 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12323 | 50 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12380 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12385 | 14 | — | 0160-examples.js |
| runStarter | 12399 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12409 | 1 | — | 0160-examples.js |
| useExample | 12551 | 4 | — | 0160-examples.js |
| openExamples | 12555 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12589 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12629 | 7 | — | 0170-catalogs.js |
| catName | 12673 | 1 | — | 0170-catalogs.js |
| openCatalog | 12826 | 68 | — | 0170-catalogs.js |
| localName | 12899 | 8 | — | 0170-catalogs.js |
| catalogRow | 12907 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 12947 | 6 | — | 0170-catalogs.js |
| argSep | 12955 | 1 | — | 0170-catalogs.js |
| syntaxText | 12956 | 9 | — | 0170-catalogs.js |
| functionTemplate | 12967 | 4 | — | 0170-catalogs.js |
| useItem | 12971 | 5 | — | 0170-catalogs.js |
| unitText | 13013 | 5 | — | 0170-catalogs.js |
| loadSugData | 13018 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13025 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13053 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13069 | 15 | — | 0170-catalogs.js |
| unitsIn | 13086 | 14 | — | 0170-catalogs.js |
| unitNote | 13100 | 1 | — | 0170-catalogs.js |
| conversionChips | 13139 | 13 | — | 0170-catalogs.js |
| nameChips | 13154 | 40 | — | 0170-catalogs.js |
| unitCategory | 13195 | 4 | — | 0170-catalogs.js |
| showSuggest | 13199 | 11 | — | 0170-catalogs.js |
| applySuggest | 13211 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13238 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13280 | 62 | — | 0170-catalogs.js |
| argContext | 13348 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13366 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13403 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13435 | 1 | — | 0180-plot.js |
| topParts | 13437 | 12 | — | 0180-plot.js |
| topEquals | 13450 | 9 | — | 0180-plot.js |
| polarText | 13460 | 1 | — | 0180-plot.js |
| lineItems | 13462 | 28 | — | 0180-plot.js |
| equal2dKey | 13494 | 1 | — | 0180-plot.js |
| equal2dFor | 13495 | 9 | — | 0180-plot.js |
| plotItems | 13504 | 7 | — | 0180-plot.js |
| itemDefines | 13514 | 1 | — | 0180-plot.js |
| boxKind | 13529 | 1 | — | 0180-plot.js |
| tRange | 13531 | 1 | — | 0180-plot.js |
| sampleCurve | 13533 | 28 | — | 0180-plot.js |
| marchCells | 13563 | 48 | — | 0180-plot.js |
| gridAxis | 13611 | 1 | — | 0180-plot.js |
| computeImplicit | 13613 | 50 | — | 0180-plot.js |
| implicitWindow | 13664 | 8 | — | 0180-plot.js |
| shownExpr | 13675 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13687 | 1 | — | 0190-sliders.js |
| fkLetters | 13690 | 4 | — | 0190-sliders.js |
| sliderLetters | 13694 | 10 | — | 0190-sliders.js |
| withSliders | 13705 | 4 | — | 0190-sliders.js |
| sliderOf | 13712 | 9 | — | 0190-sliders.js |
| sliderSet | 13721 | 5 | — | 0190-sliders.js |
| sliderValues | 13726 | 5 | — | 0190-sliders.js |
| sliderShown | 13731 | 1 | — | 0190-sliders.js |
| sliderBox | 13734 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13862 | 22 | — | 0190-sliders.js |
| sliderGif | 13886 | 39 | — | 0190-sliders.js |
| frameWithBand | 13926 | 12 | — | 0190-sliders.js |
| closedCurve | 13940 | 6 | — | 0190-sliders.js |
| selfCrossings | 13952 | 35 | — | 0190-sliders.js |
| crossesItself | 13987 | 38 | — | 0190-sliders.js |
| polarCover | 14034 | 40 | — | 0190-sliders.js |
| overlapShare | 14074 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14114 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14145 | 1 | — | 0190-sliders.js |
| curveValue | 14146 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14164 | 23 | — | 0190-sliders.js |
| computeCurves | 14187 | 12 | — | 0190-sliders.js |
| curvesBox | 14200 | 8 | — | 0190-sliders.js |
| drawCurves | 14208 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14228 | 10 | — | 0190-sliders.js |
| openPlot | 14238 | 212 | — | 0190-sliders.js |
| openPlotWith | 14458 | 30 | — | 0190-sliders.js |
| askEngine | 14493 | 4 | — | 0190-sliders.js |
| askNumber | 14502 | 4 | — | 0190-sliders.js |
| askText | 14508 | 1 | — | 0190-sliders.js |
| withoutC | 14512 | 8 | — | 0190-sliders.js |
| applyPending | 14521 | 45 | — | 0190-sliders.js |
| compute | 14566 | 98 | — | 0190-sliders.js |
| autoView | 14664 | 50 | — | 0190-sliders.js |
| ctlRoom | 14715 | 4 | — | 0190-sliders.js |
| withoutRoom | 14720 | 5 | — | 0190-sliders.js |
| gifRoom | 14726 | 5 | — | 0190-sliders.js |
| niceStep | 14731 | 6 | — | 0190-sliders.js |
| fmt | 14738 | 7 | — | 0190-sliders.js |
| gridValues | 14747 | 8 | — | 0190-sliders.js |
| viewOk | 14756 | 4 | — | 0190-sliders.js |
| draw | 14760 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14871 | 27 | — | 0190-sliders.js |
| shortValue | 14900 | 10 | — | 0190-sliders.js |
| zoom | 14910 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14941 | 134 | — | 0190-sliders.js |
| showPoint | 15075 | 22 | — | 0190-sliders.js |
| setItems | 15098 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15130 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15178 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15179 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15184 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15200 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15204 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15205 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15220 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15249 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15259 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15280 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15332 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15336 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15337 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15339 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15343 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15354 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15365 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15375 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15401 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15417 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15438 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15445 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15452 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15471 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15489 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15491 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15504 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15531 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15533 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15538 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15551 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15559 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15561 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15581 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15604 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15610 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15617 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15636 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15667 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15679 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15692 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15694 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15699 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15705 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15706 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15708 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15709 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15716 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15727 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15755 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15823 | 62 | — | 0230-area.js |
| syncAreaBox | 15886 | 8 | — | 0230-area.js |
| setAreaOpen | 15896 | 11 | — | 0230-area.js |
| revToggled | 15909 | 11 | — | 0230-area.js |
| revFailed | 15928 | 6 | — | 0230-area.js |
| revLit | 15934 | 1 | — | 0230-area.js |
| revTo3d | 15935 | 25 | — | 0230-area.js |
| revHint | 15962 | 13 | — | 0230-area.js |
| revReady | 15977 | 7 | — | 0230-area.js |
| buildShapes | 15988 | 27 | — | 0230-area.js |
| buildShapes2d | 16015 | 1 | — | 0230-area.js |
| drawShape2d | 16018 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16030 | 23 | — | 0230-area.js |
| areaG | 16053 | 1 | — | 0230-area.js |
| areaTyped | 16057 | 1 | — | 0230-area.js |
| areaPairChanged | 16058 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16130 | 16 | — | 0230-area.js |
| findCrossings | 16150 | 35 | — | 0230-area.js |
| crossingsOver | 16188 | 12 | — | 0230-area.js |
| niceNumber | 16202 | 14 | — | 0230-area.js |
| short | 16216 | 1 | — | 0230-area.js |
| splitRoots | 16218 | 8 | — | 0230-area.js |
| computeArea | 16229 | 11 | — | 0230-area.js |
| areaNotDrawn | 16241 | 10 | — | 0230-area.js |
| areaKey | 16252 | 4 | — | 0230-area.js |
| showAreaMode | 16256 | 7 | — | 0230-area.js |
| setAreaMode | 16263 | 11 | — | 0230-area.js |
| revealArea | 16275 | 9 | — | 0230-area.js |
| computeAreaOnly | 16285 | 75 | — | 0230-area.js |
| seriesY | 16362 | 11 | — | 0230-area.js |
| drawArea | 16373 | 88 | — | 0230-area.js |
| fmtK | 16462 | 5 | — | 0230-area.js |
| revState | 16468 | 4 | — | 0230-area.js |
| revUndoable | 16472 | 12 | — | 0230-area.js |
| revRestore | 16484 | 7 | — | 0230-area.js |
| revOpen | 16492 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16511 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16512 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16514 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16519 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16531 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16534 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16549 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16583 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16590 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16598 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16619 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16629 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16633 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16688 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16690 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16828 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16855 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16938 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17084 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17116 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17129 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17145 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17146 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17148 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17160 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17173 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17180 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17184 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17195 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17401 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17418 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17583 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17601 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17604 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17628 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17648 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17655 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17680 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17693 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17759 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17872 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17907 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17920 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17950 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17972 | 1 | — | 0260-volume.js |
| shapeTo3d | 17974 | 7 | — | 0260-volume.js |
| buildVolume3d | 17981 | 143 | — | 0260-volume.js |
| volumeAuto | 18126 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18138 | 6 | — | 0260-volume.js |
| drawSphere | 18146 | 26 | — | 0260-volume.js |
| clearVolume | 18173 | 8 | — | 0260-volume.js |
| setVolumeShade | 18183 | 15 | — | 0260-volume.js |
| solidNow | 18206 | 7 | — | 0260-volume.js |
| showSolidValues | 18213 | 17 | — | 0260-volume.js |
| solidRefresh | 18231 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18236 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18243 | 30 | — | 0260-volume.js |
| volumeSetup | 18274 | 10 | — | 0260-volume.js |
| realRegion | 18294 | 10 | — | 0260-volume.js |
| findRealRegion | 18304 | 58 | — | 0260-volume.js |
| signChanges | 18363 | 9 | — | 0260-volume.js |
| polar | 18372 | 1 | — | 0260-volume.js |
| regionExpr | 18375 | 6 | — | 0260-volume.js |
| regionNumeric | 18383 | 10 | — | 0260-volume.js |
| regionDigits | 18394 | 1 | — | 0260-volume.js |
| regionExact | 18400 | 1 | — | 0260-volume.js |
| regionIntegral | 18403 | 9 | — | 0260-volume.js |
| aboutValue | 18413 | 1 | — | 0260-volume.js |
| computeVolume | 18416 | 32 | — | 0260-volume.js |
| encOffer | 18451 | 9 | — | 0260-volume.js |
| computeSurface | 18462 | 64 | — | 0260-volume.js |
| encD | 18549 | 1 | — | 0260-volume.js |
| encGrid | 18551 | 5 | — | 0260-volume.js |
| encParts | 18557 | 22 | — | 0260-volume.js |
| encEdge | 18581 | 14 | — | 0260-volume.js |
| nearSimples | 18596 | 12 | — | 0260-volume.js |
| nearSimple | 18608 | 1 | — | 0260-volume.js |
| shiftSq | 18610 | 1 | — | 0260-volume.js |
| encValues | 18612 | 1 | — | 0260-volume.js |
| encRound | 18614 | 39 | — | 0260-volume.js |
| encRect | 18655 | 33 | — | 0260-volume.js |
| encSum | 18690 | 28 | — | 0260-volume.js |
| encNumeric | 18720 | 6 | — | 0260-volume.js |
| encText | 18727 | 12 | — | 0260-volume.js |
| encExpr | 18741 | 13 | — | 0260-volume.js |
| encIntegral | 18756 | 20 | — | 0260-volume.js |
| encRegion | 18779 | 34 | — | 0260-volume.js |
| computeEnclosed | 18814 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18904 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18905 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18918 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18930 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18951 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18953 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19053 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19126 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19143 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19143 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19145 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19152 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19167 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19175 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19181 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19215 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19225 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19237 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19321 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19327 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19336 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19415 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19417 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19426 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19451 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19482 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19548 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19568 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19581 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19592 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19593 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19599 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19657 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19658 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19658 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19659 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19660 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19661 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19662 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19699 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19713 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19714 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19720 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19744 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19753 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19788 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19795 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19798 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19805 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19823 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19829 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19855 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19862 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19867 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19868 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20056 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20069 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20119 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20127 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20143 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20177 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20195 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20196 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20203 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20209 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20221 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20226 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20241 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20260 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20281 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20331 | 10 | — | 0290-3d-plot-1.js |
| labText | 20342 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20345 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20346 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20357 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20372 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20377 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20396 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20411 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20440 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20442 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20444 | 1 | — | 0290-3d-plot-1.js |
| digits | 20446 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20456 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20460 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20467 | 29 | — | 0290-3d-plot-1.js |
| digText | 20497 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20506 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20508 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20510 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20514 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20526 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20606 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20615 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20631 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20638 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20811 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20838 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20867 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20888 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20900 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20913 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20926 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20984 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20987 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21016 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21094 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21125 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21166 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21211 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21218 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21224 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21233 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21238 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21244 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21245 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21246 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21250 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21251 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21252 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21260 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21312 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21336 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21393 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21423 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21456 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21480 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21487 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21546 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21553 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21764 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21783 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21826 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21829 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21830 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21832 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21836 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21842 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21957 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22006 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22026 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22161 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22174 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22231 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22352 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22517 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22560 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22761 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22782 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22784 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22795 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22814 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22845 | 1 | — | 0310-3d-plot-3.js |
| pp | 22847 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22850 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22857 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22867 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22874 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22912 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22952 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22960 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22967 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22997 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22999 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23006 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23023 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23037 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23112 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23227 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23297 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23326 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23379 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23404 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23463 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23475 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23727 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23731 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24518 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24531 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24552 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24583 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24803 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24804 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24806 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24815 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24816 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24818 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24821 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24822 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24828 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24839 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24840 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24853 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24886 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24900 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24920 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24943 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24967 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 24987 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25004 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25009 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25015 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25029 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25030 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25047 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25073 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25084 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25108 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25121 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25147 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25687 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25693 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25695 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25714 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25772 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25776 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25782 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25790 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25802 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26004 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26066 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26069 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26072 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26073 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26074 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26100 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26107 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26119 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26128 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26148 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26171 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26177 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26181 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26200 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26238 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26282 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26316 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26318 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26319 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26325 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26327 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26339 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26352 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26364 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26375 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26394 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26407 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26429 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26436 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26448 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26453 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26498 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26526 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26541 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26589 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26809 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26834 | 14 | — | 0380-user-definitions.js |
| noteNames | 26849 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26868 | 8 | — | 0380-user-definitions.js |
| noArgument | 26877 | 1 | — | 0380-user-definitions.js |
| savedForm | 26879 | 5 | — | 0380-user-definitions.js |
| defineAgain | 26884 | 30 | — | 0380-user-definitions.js |
| renameDef | 26918 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26929 | 5 | — | 0380-user-definitions.js |
| defsNow | 26935 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26941 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26957 | 1 | — | 0380-user-definitions.js |
| openDefs | 26958 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27113 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27121 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27140 | 9 | — | 0390-exchange-rates.js |
| openRates | 27149 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27184 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27194 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27195 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27204 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27215 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27225 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27269 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27290 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27302 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27315 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27328 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27329 | 28 | — | 0400-history-search-selection.js |
| selKey | 27362 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27363 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27387 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27412 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27420 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27449 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27457 | 12 | — | 0400-history-search-selection.js |
| selMore | 27469 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27542 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27547 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27559 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27560 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27576 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27585 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27611 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27637 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27651 | 7 | — | 0410-memory-keys.js |
| showMemory | 27658 | 10 | — | 0410-memory-keys.js |
| memOp | 27674 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27692 | 3 | — | 0410-memory-keys.js |
| memAdd | 27697 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27766 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 27783 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27788 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27805 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27815 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27821 | 5 | — | 0420-what-is-new.js |
| closeNews | 27828 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27829 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27885 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27908 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27909 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27912 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27923 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27925 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27954 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27964 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27969 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27978 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28028 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28030 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28046 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28055 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28064 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28082 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28104 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28122 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28131 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28148 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28151 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28157 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28166 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28176 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28187 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28212 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28216 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28223 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28244 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28245 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28259 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28265 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28271 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28286 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28390 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28397 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28425 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28431 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28440 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28447 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28454 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28456 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28462 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28467 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28472 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28473 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28474 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28483 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28488 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28499 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28506 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28530 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28533 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28550 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28581 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28588 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28591 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28594 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28598 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28609 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28628 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28847 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28865 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28867 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28875 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28878 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28887 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28894 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28901 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28929 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28930 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28934 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28946 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28960 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29022 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29055 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29143 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29156 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29193 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29195 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29197 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29200 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29207 | 1 | — | 0440-everyday-calculations.js |
| grown | 29210 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29212 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29291 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29293 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29332 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29339 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29341 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29342 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29344 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29344 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29346 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29348 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29351 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29355 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29355 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29357 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29358 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29359 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29361 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29363 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29376 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29380 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29381 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29385 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29444 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29454 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29464 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29562 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29636 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29685 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29762 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29802 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29808 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29866 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29873 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29875 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29895 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29896 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29897 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29899 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29902 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29903 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29949 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29964 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29968 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29974 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29980 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 30026 | 1 | — | 0450-conversion.js |
| fuelFrom | 30027 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30030 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30049 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30051 | 5 | — | 0460-statistics-1.js |
| statNum | 30057 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30072 | 5 | — | 0460-statistics-1.js |
| statVal | 30081 | 4 | — | 0460-statistics-1.js |
| statPlain | 30093 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30104 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30116 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30128 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30141 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30148 | 4 | — | 0460-statistics-1.js |
| statMedian | 30158 | 1 | — | 0460-statistics-1.js |
| statSum | 30162 | 5 | — | 0460-statistics-1.js |
| statOne | 30168 | 17 | — | 0460-statistics-1.js |
| allSame | 30188 | 1 | — | 0460-statistics-1.js |
| statLine | 30191 | 17 | — | 0460-statistics-1.js |
| statR2 | 30210 | 10 | — | 0460-statistics-1.js |
| statModels | 30221 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30338 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30351 | 21 | — | 0460-statistics-1.js |
| slipKey | 30400 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30402 | 155 | — | 0460-statistics-1.js |
| importDecode | 30572 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30589 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30610 | 7 | — | 0460-statistics-1.js |
| importParse | 30618 | 33 | — | 0460-statistics-1.js |
| importFailText | 30651 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30662 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30677 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30752 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30776 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30782 | 2 | — | 0460-statistics-1.js |
| noteWord | 30786 | 1 | — | 0460-statistics-1.js |
| noteUses | 30788 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30802 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31476 | 9 | — | 0460-statistics-1.js |
| DISTS | 31486 | 7 | — | 0460-statistics-1.js |
| distCheck | 31495 | 7 | — | 0460-statistics-1.js |
| distPdf | 31503 | 14 | — | 0460-statistics-1.js |
| distMoments | 31538 | 7 | — | 0470-statistics-2.js |
| distRange | 31545 | 8 | — | 0470-statistics-2.js |
| distExpr | 31559 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31576 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31619 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31647 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31663 | 8 | — | 0470-statistics-2.js |
| tickNum | 31671 | 1 | — | 0470-statistics-2.js |
| binStep | 31675 | 10 | — | 0470-statistics-2.js |
| statPoly | 31686 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31707 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31709 | 1 | — | 0470-statistics-2.js |
| statsNow | 31715 | 1 | — | 0470-statistics-2.js |
| statsWith | 31722 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31734 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31757 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31771 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32513 | 5 | — | 0470-statistics-2.js |
| convertPane | 32520 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32527 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32951 | 1 | — | 0480-tools-1.js |
| toolMatches | 32952 | 6 | — | 0480-tools-1.js |
| toolTexts | 32963 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32976 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32985 | 4 | — | 0480-tools-1.js |
| toolMoment | 32994 | 1 | — | 0480-tools-1.js |
| toolCopy | 32995 | 1 | — | 0480-tools-1.js |
| toolKeep | 32996 | 1 | — | 0480-tools-1.js |
| toolMemo | 32998 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32999 | 1 | — | 0480-tools-1.js |
| itApi | 33000 | 8 | — | 0480-tools-1.js |
| loadCAD | 33009 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33015 | 4 | — | 0480-tools-1.js |
| cadApi | 33019 | 12 | — | 0480-tools-1.js |
| openCAD | 33031 | 4 | — | 0480-tools-1.js |
| pickCad | 33037 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33062 | 8 | — | 0480-tools-1.js |
| cadArrived | 33070 | 26 | — | 0480-tools-1.js |
| loadAR | 33097 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33100 | 4 | — | 0480-tools-1.js |
| arApi | 33106 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33113 | 3 | — | 0480-tools-1.js |
| loadTech | 33119 | 4 | — | 0480-tools-1.js |
| jsonOf | 33123 | 1 | — | 0480-tools-1.js |
| techApi | 33124 | 23 | — | 0480-tools-1.js |
| openTech | 33147 | 3 | — | 0480-tools-1.js |
| openToolLine | 33151 | 1 | — | 0480-tools-1.js |
| itKindOf | 33156 | 15 | — | 0480-tools-1.js |
| itWork | 33171 | 4 | — | 0480-tools-1.js |
| itPreview | 33176 | 8 | — | 0480-tools-1.js |
| itCommit | 33185 | 11 | — | 0480-tools-1.js |
| updateItBand | 33199 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33215 | 3 | — | 0480-tools-1.js |
| useTool | 33218 | 11 | — | 0480-tools-1.js |
| toolRow | 33229 | 5 | — | 0480-tools-1.js |
| openTools | 33234 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33300 | 2 | — | 0480-tools-1.js |
| PV | 33303 | 23 | — | 0480-tools-1.js |
| PHYS | 33328 | 144 | — | 0480-tools-1.js |
| sigDigits | 33473 | 8 | — | 0480-tools-1.js |
| sigRound | 33483 | 13 | — | 0480-tools-1.js |
| unitShow | 33497 | 1 | — | 0480-tools-1.js |
| supNum | 33498 | 1 | — | 0480-tools-1.js |
| unitDim | 33501 | 8 | — | 0480-tools-1.js |
| closedExpr | 33512 | 1 | — | 0480-tools-1.js |
| physValue | 33513 | 16 | — | 0480-tools-1.js |
| physParse | 33530 | 6 | — | 0480-tools-1.js |
| physSolve | 33537 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33579 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33774 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33775 | 1 | — | 0480-tools-1.js |
| prRng | 33778 | 5 | — | 0480-tools-1.js |
| prGcd | 33783 | 1 | — | 0480-tools-1.js |
| prQ | 33784 | 1 | — | 0480-tools-1.js |
| prQtext | 33785 | 1 | — | 0480-tools-1.js |
| prPoly | 33788 | 9 | — | 0480-tools-1.js |
| prMake | 33798 | 75 | — | 0480-tools-1.js |
| prSteps | 33874 | 1 | — | 0480-tools-1.js |
| prAsk | 33875 | 6 | — | 0480-tools-1.js |
| prAnswer | 33882 | 8 | — | 0480-tools-1.js |
| prParts | 33891 | 7 | — | 0480-tools-1.js |
| prJudge | 33899 | 23 | — | 0480-tools-1.js |
| prHint | 33923 | 11 | — | 0480-tools-1.js |
| prRedo | 33934 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33935 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33936 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33940 | 2 | — | 0480-tools-1.js |
| prIsIT | 33942 | 1 | — | 0480-tools-1.js |
| prSub | 33943 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33944 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33945 | 76 | — | 0480-tools-1.js |
| prAskIT | 34021 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34047 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34059 | 18 | — | 0480-tools-1.js |
| prHintIT | 34078 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34106 | 32 | — | 0480-tools-1.js |
| itGoName | 34254 | 6 | — | 0490-tools-2.js |
| itGo | 34260 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34265 | 23 | — | 0490-tools-2.js |
| openITIndex | 34288 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34302 | 13 | — | 0490-tools-2.js |
| prPrint | 34315 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34325 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34435 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34519 | 1 | — | 0490-tools-2.js |
| cardOf | 34528 | 1 | — | 0490-tools-2.js |
| levelName | 34529 | 1 | — | 0490-tools-2.js |
| openLearn | 34530 | 30 | — | 0490-tools-2.js |
| cardGraph | 34561 | 37 | — | 0490-tools-2.js |
| cardExample | 34602 | 18 | — | 0490-tools-2.js |
| cardSection | 34620 | 1 | — | 0490-tools-2.js |
| symLearned | 34637 | 1 | — | 0490-tools-2.js |
| symDictInto | 34638 | 25 | — | 0490-tools-2.js |
| symExample | 34667 | 7 | — | 0490-tools-2.js |
| symSlider | 34675 | 28 | — | 0490-tools-2.js |
| openSymCard | 34704 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34731 | 33 | — | 0490-tools-2.js |
| openCard | 34765 | 34 | — | 0490-tools-2.js |
| autoArgs | 34800 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34801 | 27 | — | 0490-tools-2.js |
| keyWhere | 34832 | 8 | — | 0490-tools-2.js |
| howShown | 34840 | 1 | — | 0490-tools-2.js |
| howGo | 34841 | 1 | — | 0490-tools-2.js |
| howRow | 34842 | 9 | — | 0490-tools-2.js |
| cardForLine | 34852 | 24 | — | 0490-tools-2.js |
| cardKeys | 34877 | 1 | — | 0490-tools-2.js |
| cardHow | 34882 | 7 | — | 0490-tools-2.js |
| lsE | 34890 | 1 | — | 0490-tools-2.js |
| lsS | 34891 | 1 | — | 0490-tools-2.js |
| ownText | 34893 | 1 | — | 0490-tools-2.js |
| lessonFill | 34904 | 10 | — | 0490-tools-2.js |
| prHow | 34916 | 1 | — | 0490-tools-2.js |
| unitSheet | 34919 | 10 | — | 0490-tools-2.js |
| newestLine | 34932 | 1 | — | 0490-tools-2.js |
| openToolId | 34933 | 1 | — | 0490-tools-2.js |
| open3dTry | 34934 | 7 | — | 0490-tools-2.js |
| needLine | 34941 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34942 | 36 | — | 0490-tools-2.js |
| openAppCard | 34978 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34997 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35002 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35010 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35022 | 8 | — | 0500-lists.js |
| openLists | 35030 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35054 | 2 | — | 0510-result-actions.js |
| copyActs | 35056 | 1 | — | 0510-result-actions.js |
| valueSheet | 35057 | 6 | — | 0510-result-actions.js |
| resultSheet | 35071 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35084 | 7 | — | 0510-result-actions.js |
| keepResult | 35098 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35272 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35480 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35522 | 1 | — | 0520-settings.js |
| updateChips | 35523 | 12 | — | 0520-settings.js |
| fitBar | 35543 | 6 | — | 0520-settings.js |
| fitEntry | 35568 | 25 | — | 0520-settings.js |
| fieldInSight | 35595 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35605 | 10 | — | 0520-settings.js |
| precisionOther | 35616 | 6 | — | 0520-settings.js |
| cycle | 35622 | 7 | — | 0520-settings.js |
| quickNow | 35633 | 1 | — | 0520-settings.js |
| quickSheet | 35634 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35656 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35678 | 5 | — | 0530-about.js |
| shareApp | 35684 | 6 | — | 0530-about.js |
| sendFeedback | 35692 | 9 | — | 0530-about.js |
| openAbout | 35701 | 51 | — | 0530-about.js |
| loadLicenses | 35753 | 10 | — | 0530-about.js |
| openLicenses | 35763 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35792 | 1 | — | 0540-pro.js |
| proPrompt | 35798 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35835 | 5 | — | 0540-pro.js |
| openTerms | 35843 | 1 | — | 0540-pro.js |
| cautionLine | 35849 | 4 | — | 0540-pro.js |
| joinSentences | 35854 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35859 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35871 | 1 | — | 0540-pro.js |
| PRO_LINE | 35873 | 24 | — | 0540-pro.js |
| PRO_INFO | 35898 | 32 | — | 0540-pro.js |
| proFeatures | 35934 | 7 | — | 0540-pro.js |
| proIco | 35964 | 6 | — | 0540-pro.js |
| freeFeatures | 35971 | 6 | — | 0540-pro.js |
| openPro | 35977 | 7 | — | 0540-pro.js |
| proStrip | 35988 | 18 | — | 0540-pro.js |
| fillPro | 36006 | 78 | — | 0540-pro.js |
| buyPro | 36084 | 4 | — | 0540-pro.js |
| restorePro | 36088 | 5 | — | 0540-pro.js |
| proChanged | 36094 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36110 | 30 | — | 0550-export.js |
| plainNumber | 36145 | 4 | — | 0550-export.js |
| clearHistImport | 36157 | 4 | histImport | 0550-export.js |
| importHistory | 36161 | 6 | histImport | 0550-export.js |
| csvContext | 36182 | 6 | — | 0550-export.js |
| readContext | 36188 | 13 | — | 0550-export.js |
| mapSnapshot | 36201 | 1 | — | 0550-export.js |
| fitFormOk | 36206 | 1 | — | 0550-export.js |
| histArith | 36207 | 1 | — | 0550-export.js |
| histValueOk | 36208 | 1 | — | 0550-export.js |
| saysExact | 36211 | 1 | — | 0550-export.js |
| keptValueOk | 36212 | 1 | — | 0550-export.js |
| histDec | 36220 | 1 | — | 0550-export.js |
| histKindCell | 36228 | 1 | — | 0550-export.js |
| histValueCell | 36236 | 1 | — | 0550-export.js |
| histSolFits | 36239 | 9 | — | 0550-export.js |
| histValueFits | 36251 | 21 | — | 0550-export.js |
| histToolFromFile | 36276 | 15 | — | 0550-export.js |
| exprForm | 36295 | 1 | — | 0550-export.js |
| histKeyExpr | 36296 | 1 | — | 0550-export.js |
| histFromComma | 36298 | 7 | — | 0550-export.js |
| histFromFile | 36309 | 6 | — | 0550-export.js |
| histExprFromFile | 36318 | 4 | — | 0550-export.js |
| histMinute | 36324 | 1 | — | 0550-export.js |
| histFileSame | 36337 | 23 | — | 0550-export.js |
| histAnswerKey | 36363 | 6 | — | 0550-export.js |
| histSameLine | 36372 | 2 | — | 0550-export.js |
| renumberRead | 36378 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36393 | 6 | — | 0550-export.js |
| parseHistoryFile | 36400 | 94 | — | 0550-export.js |
| histCsvKey | 36519 | 1 | — | 0550-export.js |
| readHistoryFile | 36528 | 85 | histPinned | 0550-export.js |
| historyFileText | 36617 | 1 | — | 0550-export.js |
| exportHistory | 36620 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36651 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36656 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36664 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36674 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36680 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36689 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36707 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36737 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36760 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36767 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36804 | 7 | — | 0570-back-pause.js |
| resetKeys | 36815 | 5 | — | 0570-back-pause.js |
| resetSheet | 36820 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36845 | 12 | — | 0570-back-pause.js |
| undoReady | 36859 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36863 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36865 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36868 | 7 | — | 0570-back-pause.js |
| resetAll | 36875 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36905 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36914 | 23 | — | 0570-back-pause.js |
| defsOf | 36937 | 1 | — | 0570-back-pause.js |
| namesGone | 36939 | 10 | — | 0570-back-pause.js |
| putBackLater | 36952 | 7 | — | 0570-back-pause.js |
| lostSheet | 36961 | 10 | — | 0570-back-pause.js |
| resetUndo | 36971 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37032 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37041 | 4 | — | 0570-back-pause.js |
| plainObj | 37045 | 1 | — | 0570-back-pause.js |
| keptInner | 37047 | 1 | — | 0570-back-pause.js |
| nameOk | 37049 | 1 | — | 0570-back-pause.js |
| textOk | 37050 | 1 | — | 0570-back-pause.js |
| defVarOk | 37051 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37052 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37055 | 2 | — | 0570-back-pause.js |
| backupValue | 37058 | 57 | — | 0570-back-pause.js |
| backupCheck | 37118 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37167 | 4 | — | 0570-back-pause.js |
| utf8Size | 37192 | 10 | — | 0570-back-pause.js |
| megabytes | 37202 | 1 | — | 0570-back-pause.js |
| groupedInt | 37203 | 1 | — | 0570-back-pause.js |
| backupOver | 37205 | 35 | — | 0570-back-pause.js |
| backupData | 37241 | 24 | — | 0570-back-pause.js |
| backupExport | 37265 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37302 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37316 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37334 | 13 | — | 0570-back-pause.js |
| backupArrived | 37348 | 7 | — | 0570-back-pause.js |
| backupSheet | 37356 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37386 | 1 | — | 0570-back-pause.js |
| defineEach | 37388 | 13 | — | 0570-back-pause.js |
| backupApply | 37401 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37452 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37453 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37486 | 3 | — | 0580-boot.js |
| activeSkin | 37489 | 1 | — | 0580-boot.js |
| skinFace | 37491 | 6 | — | 0580-boot.js |
| openSettingAt | 37498 | 8 | — | 0580-boot.js |
| openThemes | 37507 | 5 | — | 0580-boot.js |
| closeSkinTip | 37517 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37518 | 21 | skinTip | 0580-boot.js |
| tellBars | 37542 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37552 | 7 | — | 0580-boot.js |
| addKeyHint | 37560 | 4 | — | 0580-boot.js |
| syncKeyHints | 37564 | 6 | — | 0580-boot.js |
| fitKeyHints | 37572 | 13 | — | 0580-boot.js |
| applyTheme | 37586 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37617 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37641 | 19 | — | 0580-boot.js |
| chooseLanguage | 37663 | 5 | — | 0580-boot.js |
| langAutoLabel | 37669 | 5 | — | 0580-boot.js |
| langAutoNote | 37674 | 1 | — | 0580-boot.js |
| setLanguage | 37675 | 25 | — | 0580-boot.js |
| boot | 37724 | 29 | — | 0580-boot.js |
| startupMark | 37758 | 8 | — | 0580-boot.js |
| startEngine | 37766 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
