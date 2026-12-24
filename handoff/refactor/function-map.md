# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,813、ページの関数の一番上の関数 1,698、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23721 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31761 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30792 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25137 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5475 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23465 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26579 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32517 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28618 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14228 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35262 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17185 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25792 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22550 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9352 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19858 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33569 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21543 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20628 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17408 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22342 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11762 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30392 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26948 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33318 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16928 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17971 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4931 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16680 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14931 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11930 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1818 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28852 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11093 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1825 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27129 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8469 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27258 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30665 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1822 | 53 | 2 | keepLine, releaseKept |
| histSel | 1800 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1827 | 8 | 2 | liveCell, liveCellOff |
| page | 2109 | 7 | 2 | setPage, settingsChanged |
| sugData | 12977 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1802 | 5 | 2 | memAdd, memOp |
| backupTip | 37441 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1800 | 4 | 2 | closeNews, showNews |
| fromBand | 1828 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5424 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5424 | 3 | 2 | commit, commitWork |
| skinTip | 37506 | 3 | 2 | closeSkinTip, maybeSkinTip |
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
| histImport | 36144 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28044 | 4 | 1 | digitsMark |
| histReveal | 1831 | 3 | 1 | revealHistLine |
| pinch | 1958 | 3 | 1 | bindPinch |
| engineName | 35658 | 3 | 1 | startEngine |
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
| openRates | 27139 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27174 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27184 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27185 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27194 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27205 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27215 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27259 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27280 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27292 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27305 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27318 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27319 | 28 | — | 0400-history-search-selection.js |
| selKey | 27352 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27353 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27377 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27402 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27410 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27439 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27447 | 12 | — | 0400-history-search-selection.js |
| selMore | 27459 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27532 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27537 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27549 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27550 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27566 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27575 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27601 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27627 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27641 | 7 | — | 0410-memory-keys.js |
| showMemory | 27648 | 10 | — | 0410-memory-keys.js |
| memOp | 27664 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27682 | 3 | — | 0410-memory-keys.js |
| memAdd | 27687 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27756 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 27773 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27778 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27795 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27805 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27811 | 5 | — | 0420-what-is-new.js |
| closeNews | 27818 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27819 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27875 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27898 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27899 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27902 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27913 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27915 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27944 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27954 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27959 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27968 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28018 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28020 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28036 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28045 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28054 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28072 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28094 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28112 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28121 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28138 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28141 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28147 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28156 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28166 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28177 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28202 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28206 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28213 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28234 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28235 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28249 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28255 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28261 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28276 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28380 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28387 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28415 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28421 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28430 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28437 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28444 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28446 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28452 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28457 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28462 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28463 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28464 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28473 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28478 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28489 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28496 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28520 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28523 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28540 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28571 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28578 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28581 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28584 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28588 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28599 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28618 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28837 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28855 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28857 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28865 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28868 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28877 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28884 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28891 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28919 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28920 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28924 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28936 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28950 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29012 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29045 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29133 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29146 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29183 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29185 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29187 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29190 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29197 | 1 | — | 0440-everyday-calculations.js |
| grown | 29200 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29202 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29281 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29283 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29322 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29329 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29331 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29332 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29334 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29334 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29336 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29338 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29341 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29345 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29345 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29347 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29348 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29349 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29351 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29353 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29366 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29370 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29371 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29375 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29434 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29444 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29454 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29552 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29626 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29675 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29752 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29792 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29798 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29856 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29863 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29865 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29885 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29886 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29887 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29889 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29892 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29893 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29939 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29954 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29958 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29964 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29970 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 30016 | 1 | — | 0450-conversion.js |
| fuelFrom | 30017 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30020 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30039 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30041 | 5 | — | 0460-statistics-1.js |
| statNum | 30047 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30062 | 5 | — | 0460-statistics-1.js |
| statVal | 30071 | 4 | — | 0460-statistics-1.js |
| statPlain | 30083 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30094 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30106 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30118 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30131 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30138 | 4 | — | 0460-statistics-1.js |
| statMedian | 30148 | 1 | — | 0460-statistics-1.js |
| statSum | 30152 | 5 | — | 0460-statistics-1.js |
| statOne | 30158 | 17 | — | 0460-statistics-1.js |
| allSame | 30178 | 1 | — | 0460-statistics-1.js |
| statLine | 30181 | 17 | — | 0460-statistics-1.js |
| statR2 | 30200 | 10 | — | 0460-statistics-1.js |
| statModels | 30211 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30328 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30341 | 21 | — | 0460-statistics-1.js |
| slipKey | 30390 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30392 | 155 | — | 0460-statistics-1.js |
| importDecode | 30562 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30579 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30600 | 7 | — | 0460-statistics-1.js |
| importParse | 30608 | 33 | — | 0460-statistics-1.js |
| importFailText | 30641 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30652 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30667 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30742 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30766 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30772 | 2 | — | 0460-statistics-1.js |
| noteWord | 30776 | 1 | — | 0460-statistics-1.js |
| noteUses | 30778 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30792 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31466 | 9 | — | 0460-statistics-1.js |
| DISTS | 31476 | 7 | — | 0460-statistics-1.js |
| distCheck | 31485 | 7 | — | 0460-statistics-1.js |
| distPdf | 31493 | 14 | — | 0460-statistics-1.js |
| distMoments | 31528 | 7 | — | 0470-statistics-2.js |
| distRange | 31535 | 8 | — | 0470-statistics-2.js |
| distExpr | 31549 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31566 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31609 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31637 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31653 | 8 | — | 0470-statistics-2.js |
| tickNum | 31661 | 1 | — | 0470-statistics-2.js |
| binStep | 31665 | 10 | — | 0470-statistics-2.js |
| statPoly | 31676 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31697 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31699 | 1 | — | 0470-statistics-2.js |
| statsNow | 31705 | 1 | — | 0470-statistics-2.js |
| statsWith | 31712 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31724 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31747 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31761 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32503 | 5 | — | 0470-statistics-2.js |
| convertPane | 32510 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32517 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32941 | 1 | — | 0480-tools-1.js |
| toolMatches | 32942 | 6 | — | 0480-tools-1.js |
| toolTexts | 32953 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32966 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32975 | 4 | — | 0480-tools-1.js |
| toolMoment | 32984 | 1 | — | 0480-tools-1.js |
| toolCopy | 32985 | 1 | — | 0480-tools-1.js |
| toolKeep | 32986 | 1 | — | 0480-tools-1.js |
| toolMemo | 32988 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32989 | 1 | — | 0480-tools-1.js |
| itApi | 32990 | 8 | — | 0480-tools-1.js |
| loadCAD | 32999 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33005 | 4 | — | 0480-tools-1.js |
| cadApi | 33009 | 12 | — | 0480-tools-1.js |
| openCAD | 33021 | 4 | — | 0480-tools-1.js |
| pickCad | 33027 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33052 | 8 | — | 0480-tools-1.js |
| cadArrived | 33060 | 26 | — | 0480-tools-1.js |
| loadAR | 33087 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33090 | 4 | — | 0480-tools-1.js |
| arApi | 33096 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33103 | 3 | — | 0480-tools-1.js |
| loadTech | 33109 | 4 | — | 0480-tools-1.js |
| jsonOf | 33113 | 1 | — | 0480-tools-1.js |
| techApi | 33114 | 23 | — | 0480-tools-1.js |
| openTech | 33137 | 3 | — | 0480-tools-1.js |
| openToolLine | 33141 | 1 | — | 0480-tools-1.js |
| itKindOf | 33146 | 15 | — | 0480-tools-1.js |
| itWork | 33161 | 4 | — | 0480-tools-1.js |
| itPreview | 33166 | 8 | — | 0480-tools-1.js |
| itCommit | 33175 | 11 | — | 0480-tools-1.js |
| updateItBand | 33189 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33205 | 3 | — | 0480-tools-1.js |
| useTool | 33208 | 11 | — | 0480-tools-1.js |
| toolRow | 33219 | 5 | — | 0480-tools-1.js |
| openTools | 33224 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33290 | 2 | — | 0480-tools-1.js |
| PV | 33293 | 23 | — | 0480-tools-1.js |
| PHYS | 33318 | 144 | — | 0480-tools-1.js |
| sigDigits | 33463 | 8 | — | 0480-tools-1.js |
| sigRound | 33473 | 13 | — | 0480-tools-1.js |
| unitShow | 33487 | 1 | — | 0480-tools-1.js |
| supNum | 33488 | 1 | — | 0480-tools-1.js |
| unitDim | 33491 | 8 | — | 0480-tools-1.js |
| closedExpr | 33502 | 1 | — | 0480-tools-1.js |
| physValue | 33503 | 16 | — | 0480-tools-1.js |
| physParse | 33520 | 6 | — | 0480-tools-1.js |
| physSolve | 33527 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33569 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33764 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33765 | 1 | — | 0480-tools-1.js |
| prRng | 33768 | 5 | — | 0480-tools-1.js |
| prGcd | 33773 | 1 | — | 0480-tools-1.js |
| prQ | 33774 | 1 | — | 0480-tools-1.js |
| prQtext | 33775 | 1 | — | 0480-tools-1.js |
| prPoly | 33778 | 9 | — | 0480-tools-1.js |
| prMake | 33788 | 75 | — | 0480-tools-1.js |
| prSteps | 33864 | 1 | — | 0480-tools-1.js |
| prAsk | 33865 | 6 | — | 0480-tools-1.js |
| prAnswer | 33872 | 8 | — | 0480-tools-1.js |
| prParts | 33881 | 7 | — | 0480-tools-1.js |
| prJudge | 33889 | 23 | — | 0480-tools-1.js |
| prHint | 33913 | 11 | — | 0480-tools-1.js |
| prRedo | 33924 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33925 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33926 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33930 | 2 | — | 0480-tools-1.js |
| prIsIT | 33932 | 1 | — | 0480-tools-1.js |
| prSub | 33933 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33934 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33935 | 76 | — | 0480-tools-1.js |
| prAskIT | 34011 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34037 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34049 | 18 | — | 0480-tools-1.js |
| prHintIT | 34068 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34096 | 32 | — | 0480-tools-1.js |
| itGoName | 34244 | 6 | — | 0490-tools-2.js |
| itGo | 34250 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34255 | 23 | — | 0490-tools-2.js |
| openITIndex | 34278 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34292 | 13 | — | 0490-tools-2.js |
| prPrint | 34305 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34315 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34425 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34509 | 1 | — | 0490-tools-2.js |
| cardOf | 34518 | 1 | — | 0490-tools-2.js |
| levelName | 34519 | 1 | — | 0490-tools-2.js |
| openLearn | 34520 | 30 | — | 0490-tools-2.js |
| cardGraph | 34551 | 37 | — | 0490-tools-2.js |
| cardExample | 34592 | 18 | — | 0490-tools-2.js |
| cardSection | 34610 | 1 | — | 0490-tools-2.js |
| symLearned | 34627 | 1 | — | 0490-tools-2.js |
| symDictInto | 34628 | 25 | — | 0490-tools-2.js |
| symExample | 34657 | 7 | — | 0490-tools-2.js |
| symSlider | 34665 | 28 | — | 0490-tools-2.js |
| openSymCard | 34694 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34721 | 33 | — | 0490-tools-2.js |
| openCard | 34755 | 34 | — | 0490-tools-2.js |
| autoArgs | 34790 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34791 | 27 | — | 0490-tools-2.js |
| keyWhere | 34822 | 8 | — | 0490-tools-2.js |
| howShown | 34830 | 1 | — | 0490-tools-2.js |
| howGo | 34831 | 1 | — | 0490-tools-2.js |
| howRow | 34832 | 9 | — | 0490-tools-2.js |
| cardForLine | 34842 | 24 | — | 0490-tools-2.js |
| cardKeys | 34867 | 1 | — | 0490-tools-2.js |
| cardHow | 34872 | 7 | — | 0490-tools-2.js |
| lsE | 34880 | 1 | — | 0490-tools-2.js |
| lsS | 34881 | 1 | — | 0490-tools-2.js |
| ownText | 34883 | 1 | — | 0490-tools-2.js |
| lessonFill | 34894 | 10 | — | 0490-tools-2.js |
| prHow | 34906 | 1 | — | 0490-tools-2.js |
| unitSheet | 34909 | 10 | — | 0490-tools-2.js |
| newestLine | 34922 | 1 | — | 0490-tools-2.js |
| openToolId | 34923 | 1 | — | 0490-tools-2.js |
| open3dTry | 34924 | 7 | — | 0490-tools-2.js |
| needLine | 34931 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34932 | 36 | — | 0490-tools-2.js |
| openAppCard | 34968 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34987 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34992 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35000 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35012 | 8 | — | 0500-lists.js |
| openLists | 35020 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35044 | 2 | — | 0510-result-actions.js |
| copyActs | 35046 | 1 | — | 0510-result-actions.js |
| valueSheet | 35047 | 6 | — | 0510-result-actions.js |
| resultSheet | 35061 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35074 | 7 | — | 0510-result-actions.js |
| keepResult | 35088 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35262 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35470 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35512 | 1 | — | 0520-settings.js |
| updateChips | 35513 | 12 | — | 0520-settings.js |
| fitBar | 35533 | 6 | — | 0520-settings.js |
| fitEntry | 35558 | 25 | — | 0520-settings.js |
| fieldInSight | 35585 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35595 | 10 | — | 0520-settings.js |
| precisionOther | 35606 | 6 | — | 0520-settings.js |
| cycle | 35612 | 7 | — | 0520-settings.js |
| quickNow | 35623 | 1 | — | 0520-settings.js |
| quickSheet | 35624 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35646 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35668 | 5 | — | 0530-about.js |
| shareApp | 35674 | 6 | — | 0530-about.js |
| sendFeedback | 35682 | 9 | — | 0530-about.js |
| openAbout | 35691 | 51 | — | 0530-about.js |
| loadLicenses | 35743 | 10 | — | 0530-about.js |
| openLicenses | 35753 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35782 | 1 | — | 0540-pro.js |
| proPrompt | 35788 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35825 | 5 | — | 0540-pro.js |
| openTerms | 35833 | 1 | — | 0540-pro.js |
| cautionLine | 35839 | 4 | — | 0540-pro.js |
| joinSentences | 35844 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35849 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35861 | 1 | — | 0540-pro.js |
| PRO_LINE | 35863 | 24 | — | 0540-pro.js |
| PRO_INFO | 35888 | 32 | — | 0540-pro.js |
| proFeatures | 35924 | 7 | — | 0540-pro.js |
| proIco | 35954 | 6 | — | 0540-pro.js |
| freeFeatures | 35961 | 6 | — | 0540-pro.js |
| openPro | 35967 | 7 | — | 0540-pro.js |
| proStrip | 35978 | 18 | — | 0540-pro.js |
| fillPro | 35996 | 78 | — | 0540-pro.js |
| buyPro | 36074 | 4 | — | 0540-pro.js |
| restorePro | 36078 | 5 | — | 0540-pro.js |
| proChanged | 36084 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36100 | 30 | — | 0550-export.js |
| plainNumber | 36135 | 4 | — | 0550-export.js |
| clearHistImport | 36147 | 4 | histImport | 0550-export.js |
| importHistory | 36151 | 6 | histImport | 0550-export.js |
| csvContext | 36172 | 6 | — | 0550-export.js |
| readContext | 36178 | 13 | — | 0550-export.js |
| mapSnapshot | 36191 | 1 | — | 0550-export.js |
| fitFormOk | 36196 | 1 | — | 0550-export.js |
| histArith | 36197 | 1 | — | 0550-export.js |
| histValueOk | 36198 | 1 | — | 0550-export.js |
| saysExact | 36201 | 1 | — | 0550-export.js |
| keptValueOk | 36202 | 1 | — | 0550-export.js |
| histDec | 36210 | 1 | — | 0550-export.js |
| histKindCell | 36218 | 1 | — | 0550-export.js |
| histValueCell | 36226 | 1 | — | 0550-export.js |
| histSolFits | 36229 | 9 | — | 0550-export.js |
| histValueFits | 36241 | 21 | — | 0550-export.js |
| histToolFromFile | 36266 | 15 | — | 0550-export.js |
| exprForm | 36285 | 1 | — | 0550-export.js |
| histKeyExpr | 36286 | 1 | — | 0550-export.js |
| histFromComma | 36288 | 7 | — | 0550-export.js |
| histFromFile | 36299 | 6 | — | 0550-export.js |
| histExprFromFile | 36308 | 4 | — | 0550-export.js |
| histMinute | 36314 | 1 | — | 0550-export.js |
| histFileSame | 36327 | 23 | — | 0550-export.js |
| histAnswerKey | 36353 | 6 | — | 0550-export.js |
| histSameLine | 36362 | 2 | — | 0550-export.js |
| renumberRead | 36368 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36383 | 6 | — | 0550-export.js |
| parseHistoryFile | 36390 | 94 | — | 0550-export.js |
| histCsvKey | 36509 | 1 | — | 0550-export.js |
| readHistoryFile | 36518 | 85 | histPinned | 0550-export.js |
| historyFileText | 36607 | 1 | — | 0550-export.js |
| exportHistory | 36610 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36641 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36646 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36654 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36664 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36670 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36679 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36697 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36727 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36750 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36757 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36794 | 7 | — | 0570-back-pause.js |
| resetKeys | 36805 | 5 | — | 0570-back-pause.js |
| resetSheet | 36810 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36835 | 12 | — | 0570-back-pause.js |
| undoReady | 36849 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36853 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36855 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36858 | 7 | — | 0570-back-pause.js |
| resetAll | 36865 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36895 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36904 | 23 | — | 0570-back-pause.js |
| defsOf | 36927 | 1 | — | 0570-back-pause.js |
| namesGone | 36929 | 10 | — | 0570-back-pause.js |
| putBackLater | 36942 | 7 | — | 0570-back-pause.js |
| lostSheet | 36951 | 10 | — | 0570-back-pause.js |
| resetUndo | 36961 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37022 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37031 | 4 | — | 0570-back-pause.js |
| plainObj | 37035 | 1 | — | 0570-back-pause.js |
| keptInner | 37037 | 1 | — | 0570-back-pause.js |
| nameOk | 37039 | 1 | — | 0570-back-pause.js |
| textOk | 37040 | 1 | — | 0570-back-pause.js |
| defVarOk | 37041 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37042 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37045 | 2 | — | 0570-back-pause.js |
| backupValue | 37048 | 57 | — | 0570-back-pause.js |
| backupCheck | 37108 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37157 | 4 | — | 0570-back-pause.js |
| utf8Size | 37182 | 10 | — | 0570-back-pause.js |
| megabytes | 37192 | 1 | — | 0570-back-pause.js |
| groupedInt | 37193 | 1 | — | 0570-back-pause.js |
| backupOver | 37195 | 35 | — | 0570-back-pause.js |
| backupData | 37231 | 24 | — | 0570-back-pause.js |
| backupExport | 37255 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37292 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37306 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37324 | 13 | — | 0570-back-pause.js |
| backupArrived | 37338 | 7 | — | 0570-back-pause.js |
| backupSheet | 37346 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37376 | 1 | — | 0570-back-pause.js |
| defineEach | 37378 | 13 | — | 0570-back-pause.js |
| backupApply | 37391 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37442 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37443 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37476 | 3 | — | 0580-boot.js |
| activeSkin | 37479 | 1 | — | 0580-boot.js |
| skinFace | 37481 | 6 | — | 0580-boot.js |
| openSettingAt | 37488 | 8 | — | 0580-boot.js |
| openThemes | 37497 | 5 | — | 0580-boot.js |
| closeSkinTip | 37507 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37508 | 21 | skinTip | 0580-boot.js |
| tellBars | 37532 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37542 | 7 | — | 0580-boot.js |
| addKeyHint | 37550 | 4 | — | 0580-boot.js |
| syncKeyHints | 37554 | 6 | — | 0580-boot.js |
| fitKeyHints | 37562 | 13 | — | 0580-boot.js |
| applyTheme | 37576 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37607 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37631 | 19 | — | 0580-boot.js |
| chooseLanguage | 37653 | 5 | — | 0580-boot.js |
| langAutoLabel | 37659 | 5 | — | 0580-boot.js |
| langAutoNote | 37664 | 1 | — | 0580-boot.js |
| setLanguage | 37665 | 25 | — | 0580-boot.js |
| boot | 37714 | 29 | — | 0580-boot.js |
| startupMark | 37748 | 8 | — | 0580-boot.js |
| startEngine | 37756 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
